#!/usr/bin/env python3
"""Install only portfolio analytics; preserve existing live portfolio content."""
import argparse
from datetime import datetime
from pathlib import Path
import re
import shutil

HEAD = "<link rel=\"stylesheet\" href=\"/portfolio-analytics.css?v=1\"><script defer src=\"/portfolio-analytics.js?v=1\"></script>"
FOOTER = "<div class=\"portfolio-privacy\"><button type=\"button\" id=\"portfolio-cookie-preferences\" hidden>Cookie preferences</button><details><summary>Analytics privacy</summary><p>Optional Google Analytics measures visits, résumé download clicks, project link clicks and contact-link clicks. Analytics is loaded only after you accept. We do not send email addresses, phone numbers, URL query strings or résumé contents as event parameters. Google may use cookies and browser information. Change your choice using Cookie preferences. <a href=\"https://policies.google.com/privacy\">Google privacy policy</a>.</p></details></div>"
ASSETS = ("portfolio-analytics.js", "portfolio-analytics.css")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("root", type=Path)
    args = parser.parse_args()
    root = args.root.resolve()
    source = Path(__file__).resolve().parent
    page = root / "index.html"
    if not page.is_file() or page.is_symlink():
        raise SystemExit("Portfolio index.html not found or is a symlink")
    original = page.read_text(encoding="utf-8")
    if not re.search(r'<link\b[^>]*rel=["\']canonical["\'][^>]*href=["\']https://jasonpauledwards\.com/?["\']', original, re.I):
        raise SystemExit("Portfolio canonical URL not found; no files changed")
    if "googletagmanager.com" in original or "google-analytics.com" in original:
        raise SystemExit("Existing inline Google tag found; no files changed")
    updated = original
    for fragment, marker, closing in ((HEAD, "portfolio-analytics.js", "</head>"), (FOOTER, "portfolio-cookie-preferences", "</footer>")):
        if fragment in updated:
            continue
        if marker in updated or updated.lower().count(closing) != 1:
            raise SystemExit("Unexpected markup; no files changed: " + marker)
        updated = re.sub(re.escape(closing), lambda m: fragment + m.group(0), updated, count=1, flags=re.I)
    for name in ASSETS:
        if not (source / name).is_file() or (root / name).is_symlink():
            raise SystemExit("Missing asset or unsafe target: " + name)
        if (root / name).exists() and (root / name).read_bytes() != (source / name).read_bytes():
            raise SystemExit("Different existing asset; no files changed: " + name)
    backup = Path.home() / "portfolio-backups" / ("analytics-" + datetime.now().strftime("%Y%m%d-%H%M%S-%f"))
    backup.mkdir(parents=True)
    shutil.copy2(page, backup / "index.html")
    for name in ASSETS:
        if not (root / name).exists():
            temp = root / (name + ".tmp")
            shutil.copyfile(source / name, temp)
            temp.replace(root / name)
    tmp = root / "index.html.analytics-tmp"
    tmp.write_text(updated, encoding="utf-8")
    shutil.copymode(page, tmp)
    tmp.replace(page)
    print("Portfolio analytics installed:", page)
    print("Original index backed up:", backup)

if __name__ == "__main__":
    main()
