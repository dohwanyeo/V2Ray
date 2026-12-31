TCP port `{{conflict_port}}` is currently bound by an existing process (`{{occupying_proc}}`), preventing listener startup.

Steps to resolve:
1. Run `sudo ss -tulpn | grep -E ':80|:443'` on the host to confirm the conflicting listener.
2. Stop or relocate the conflicting service, then re-run `v2ray-ctl doctor`.

Reference: https://v2ray.now/en/v2ray-troubleshooting/

***
*Automated reply, reviewed by maintainers*
