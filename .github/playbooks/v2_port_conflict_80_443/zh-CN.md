检测到服务器 TCP `{{conflict_port}}` 端口已被既有进程（`{{occupying_proc}}`）占用，导致网关监听绑定失败。

请按以下步骤排查：
1. 在终端运行 `sudo ss -tulpn | grep -E ':80|:443'` 核实当前占用端口的服务。
2. 停止或迁移冲突的 Web 容器/服务后，重新执行 `v2ray-ctl doctor` 验证监听恢复正常。

端口冲突处理见：https://v2ray.now/v2ray-troubleshooting/

***
*自动回复，由维护者复核*
