All `11/11` server gates passed locally while direct IPv4 connectivity is blocked (SSH reachable: `{{ssh_reachable}}`).

You can restore connectivity over CDN WebSocket:
1. Enable Cloudflare orange-cloud proxy on your domain record and set `SSL/TLS` mode to **`Full (strict)`**.
2. Ensure your client uses `ws + tls` on port `443` and retry after DNS propagation.

Details: https://v2ray.now/en/v2ray-troubleshooting/

***
*Automated reply, reviewed by maintainers*
