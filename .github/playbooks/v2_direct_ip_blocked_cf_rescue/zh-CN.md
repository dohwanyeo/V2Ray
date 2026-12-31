服务端本机 `11/11` 门禁全绿但客户端直连服务器 IPv4 受阻（当前本地 SSH 可达状态：`{{ssh_reachable}}`）。

可通过 CDN WebSocket 模式恢复连通：
1. 将域名接入 Cloudflare DNS，开启对应记录的橙云代理，并将 `SSL/TLS` 加密模式设为 **`Full (strict)`**。
2. 在客户端确认传输协议为 `ws + tls`、端口 `443`，等待 DNS 缓存刷新后重连。

操作详情见：https://v2ray.now/v2ray-troubleshooting/

***
*自动回复，由维护者复核*
