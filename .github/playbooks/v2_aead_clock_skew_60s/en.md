Diagnostics indicate a UTC clock skew exceeding the 60-second AEAD handshake window (drift side: `{{drift_side}}`, client OS: `{{client_os}}`).

Please synchronize system clocks:
1. On the server, run `sudo timedatectl set-ntp true && timedatectl status`.
2. On your `{{client_os}}` device, enable automatic network time synchronization and retry.

Reference: https://v2ray.now/en/v2ray-troubleshooting/

***
*Automated reply, reviewed by maintainers*
