#!/usr/bin/env python3
import base64
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://jasonpauledwards.com"


class PortfolioParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []
        self.scripts = []
        self.current_script = None

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag in {"a", "link", "script", "img"}:
            for name in ("href", "src"):
                if attributes.get(name):
                    self.references.append(attributes[name])
        if tag == "script":
            self.current_script = [attributes, ""]

    def handle_data(self, data):
        if self.current_script is not None:
            self.current_script[1] += data

    def handle_endtag(self, tag):
        if tag == "script" and self.current_script is not None:
            self.scripts.append(self.current_script)
            self.current_script = None


def local_file(reference):
    target = urljoin(f"{ORIGIN}/", reference)
    parsed = urlsplit(target)
    if parsed.scheme not in {"http", "https"} or parsed.netloc != "jasonpauledwards.com":
        return None
    candidate = (ROOT / unquote(parsed.path).lstrip("/")).resolve()
    if not candidate.is_relative_to(ROOT):
        raise AssertionError(f"Local URL escapes the site root: {reference}")
    if candidate.is_dir():
        candidate /= "index.html"
    return candidate


def validate():
    config = json.loads((ROOT / "staticwebapp.config.json").read_text(encoding="utf-8"))
    global_headers = config["globalHeaders"]
    for name in ("X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy"):
        assert name in global_headers, f"Missing global security header: {name}"

    routes = {route["route"]: route["headers"] for route in config["routes"]}
    for route in ("/", "/index.html"):
        headers = routes[route]
        policy = headers["Content-Security-Policy"]
        assert headers["X-Frame-Options"] == "DENY"
        assert "default-src 'self'" in policy
        assert "object-src 'none'" in policy
        assert "frame-ancestors 'none'" in policy
        script_policy = policy.split("script-src ", 1)[1].split(";", 1)[0]
        assert "'unsafe-inline'" not in script_policy and "'unsafe-eval'" not in script_policy

    page = ROOT / "index.html"
    parser = PortfolioParser()
    parser.feed(page.read_text(encoding="utf-8"))
    headers = routes["/"]["Content-Security-Policy"]
    for attrs, body in parser.scripts:
        if attrs.get("src") or not body.strip():
            continue
        digest = base64.b64encode(hashlib.sha256(body.encode()).digest()).decode()
        assert f"'sha256-{digest}'" in headers, "Inline script is not authorized by the CSP hash"

    for reference in parser.references:
        target = local_file(reference)
        if target is not None:
            assert target.is_file(), f"Missing local asset or page: {reference}"


if __name__ == "__main__":
    validate()
    print("Validated root portfolio CSP, inline-script hashes, and local references")
