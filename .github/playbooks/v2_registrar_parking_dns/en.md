Gate `{{gate_id}}` detected that your domain A record still resolves to a registrar parking IP or does not match the server public IPv4 (DNS track: `{{dns_track}}`).

Steps to resolve:
1. Remove default registrar parking `A`/`AAAA` records and point a single `A` record to your VPS public IPv4.
2. Keep CDN proxying disabled (DNS-only) during ACME HTTP-01 issuance, then re-run `v2ray-ctl doctor`.

Guide: https://v2ray.now/en/v2ray-troubleshooting/

***
*Automated reply, reviewed by maintainers*
