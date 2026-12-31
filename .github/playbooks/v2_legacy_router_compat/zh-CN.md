你使用的路由器客户端环境（`{{client_kind}}`）对分享链接参数或 JSON 配置格式有特定要求。

请按以下步骤导入：
1. 在服务器运行 `v2ray-ctl info` 获取 `v1.5.1+` 新增的标准路由器出站 JSON 片段或兼容链接。
2. 若使用 OpenWrt 或路由器插件，请确认核心版本支持标准 `ws + tls` 字段并核对 `Host` 与 `path` 一致。

路由器客户端接入说明：https://v2ray.now/v2ray-openwrt/

***
*自动回复，由维护者复核*
