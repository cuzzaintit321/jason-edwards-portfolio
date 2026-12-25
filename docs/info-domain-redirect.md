# Safe `.info` to `.com` Redirect Configuration

`https://jasonpauledwards.com/` is the primary canonical domain.
Currently `jasonpauledwards.info` and `www.jasonpauledwards.info` serve HTTP 200 with a canonical link tag rather than a permanent 301 redirect.

To consolidate search equity without modifying `.com` or duplicating content:

## Caddy Reverse Proxy (for self-hosted `.info` / `www.jasonpauledwards.info`)

```caddyfile
jasonpauledwards.info, www.jasonpauledwards.info {
    redir https://jasonpauledwards.com{uri} permanent
}
```

## Azure Static Web Apps

If `jasonpauledwards.info` or `www.jasonpauledwards.info` is attached as a custom domain on the Azure Static Web Apps resource, set `jasonpauledwards.com` as the **Default / Primary custom domain** in Azure Static Web Apps (or route `.info` through Caddy with the `redir ... permanent` block above).

## Verification

After applying in production (with owner approval):

```bash
curl -I https://jasonpauledwards.info/
curl -I https://www.jasonpauledwards.info/
```

Both should return `HTTP/2 301` (or `308`) with `location: https://jasonpauledwards.com/`.
