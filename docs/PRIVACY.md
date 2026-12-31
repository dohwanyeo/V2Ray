# 隐私与可选故障上报说明 / Privacy & Opt-In Failure Reporting

## 1. 默认零遥测原则 / Zero Background Telemetry by Default

本项目在正常运行、安装成功、`curl ... | bash` 管道执行、`cron` 定时任务及 `systemd` 后台巡检期间**零遥测、零外联上报**。

仅当您在**交互式终端**（`stdin` 与 `stdout` 均为 TTY 且 `/dev/tty` 可读写）执行安装或 `v2ray-ctl doctor` / `v2ray-ctl fix` 遇到故障时，终端才会先完整打印脱敏后的 8 字段 JSON 原文，并以**默认关闭（`[y/N]`，回车不发送）**方式询问是否匿名上报错误码。

During normal operation, successful installs, `curl ... | bash` pipelines, `cron` jobs, and `systemd` timers, this project sends **zero telemetry**. Only when a command fails inside an interactive TTY (`/dev/tty` openable) does the CLI print the sanitized 8-field JSON payload in full and ask `Report anonymous 8-field error code? [y/N]` (default **`N`**; pressing Enter sends nothing).

## 2. 固定八字段清单（上限 4 KB）/ Exact 8-Field Payload Schema (4 KB Max)

| 字段名 / Field | 说明 / Description | 示例 / Example |
| :--- | :--- | :--- |
| `schema_version` | 固定协议版本 / Fixed schema version | `"1.0"` |
| `project` | 固定项目标识 / Project identifier | `"v2ray"` |
| `version` | 脚本版本号 / Release version | `"1.5.1"` |
| `platform_or_distro` | 发行版代号 / OS distribution ID | `"ubuntu-24.04"` |
| `arch` | CPU 架构 / CPU architecture | `"x86_64"` / `"arm64"` |
| `step_code` | 故障步骤枚举码 / Deterministic step code | `"EXT_TLS_443_TIMEOUT"` |
| `error_class` | 错误类别枚举 / Error category code | `"GATE_CHECK_FAIL"` |
| `error_line_normalized` | 本地正则剥离全部 IP、域名、URL、UUID、分享串与密钥后的归一化摘要 / Locally sanitized error token | `"ERR_GATE_06_NGINX_BIND"` |

客户端与服务端均内置二次脱敏校验；任何包含 IPv4、IPv6、域名、URL、UUID、`vmess://` / `vless://` / `ss://` / `trojan://` 链接或 `Bearer` 凭据的数据包均会被整包拒收。设备端排障提示完全由本地脚本内置静态表按 `step_code` 查询，绝不打印或执行服务端返回的任何文本。

## 3. 网段去重哈希与 90 天留存期 / No Raw IP Storage & 90-Day Retention

服务端**不存储客户端 IP 地址**。为防止单点重复刷屏，仅使用每日轮换的随机盐对 IPv4 `/24` 或 IPv6 `/48` 网段计算单向 HMAC-SHA256 截断哈希前缀用于 7 天去重计数；聚合指纹统计行在 **90 天**后自动过期清理。

The endpoint **never stores raw IP addresses**. Only a daily-salted HMAC-SHA256 prefix of the IPv4 `/24` or IPv6 `/48` subnet is retained for 7-day deduplication, and aggregated fingerprint counters expire automatically after **90 days**.

## 4. 永久关闭方法 / Permanent Opt-Out

- 单次关闭 / Per-command flag: `--no-report`
- 环境变量永久关闭 / Environment variable: `export V2RAY_NO_REPORT=1`
