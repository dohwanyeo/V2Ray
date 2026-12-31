诊断在门禁 `{{gate_id}}` 检测到域名 A 记录仍指向注册商默认停靠地址或未对齐当前 VPS 公网 IPv4（DNS 轨道：`{{dns_track}}`）。

请按以下步骤修正：
1. 登录 DNS 控制台，删除域名下残留的默认停靠 `A` 或 `AAAA` 记录，仅保留指向当前 VPS 公网 IPv4 的 `A` 记录。
2. 签发阶段请先关闭 CDN 代理开关（保持仅 DNS 直连），待 `dig +short` 返回真实服务器 IP 后重跑安装或续签。

域名解析指南：https://v2ray.now/v2ray-troubleshooting/

***
*自动回复，由维护者复核*
