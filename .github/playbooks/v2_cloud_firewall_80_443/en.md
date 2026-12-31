Local diagnostic gates passed on the host, while external connections timed out. This usually indicates your cloud security group (`{{cloud_provider}}`) blocks inbound TCP `{{port}}` (and `80/443`).

Please verify:
1. Open inbound TCP `80` and `443` (`0.0.0.0/0`) in your cloud console security group or VCN ingress list.
2. Check `sudo iptables -S INPUT` on the host to ensure OS firewall rules allow `80` and `443`.

Troubleshooting guide: https://v2ray.now/en/v2ray-troubleshooting/

***
*Automated reply, reviewed by maintainers*
