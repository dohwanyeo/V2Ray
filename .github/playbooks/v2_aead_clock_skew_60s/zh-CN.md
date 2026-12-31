诊断显示系统 UTC 时钟偏差超过 AEAD 握手容忍阈值（偏差侧：`{{drift_side}}`，客户端系统：`{{client_os}}`）。当两端时间差超过 60 秒时，TLS 或协议层会直接拒绝握手。

请执行以下校准步骤：
1. 在 VPS 运行 `sudo timedatectl set-ntp true && timedatectl status` 确认系统时钟已同步。
2. 在 `{{client_os}}` 设备系统设置中开启“自动设置时间与时区”并点击立即同步后重试。

时钟校准说明：https://v2ray.now/v2ray-troubleshooting/

***
*自动回复，由维护者复核*
