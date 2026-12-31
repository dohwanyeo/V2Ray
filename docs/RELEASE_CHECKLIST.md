# 发版前检查清单 / Pre-Release Tagging Checklist

在推送新正式标签（`v*`，例如 `v1.5.2`）之前，必须逐项完成以下同步与门禁核对：

1. **同步终端故障上报钩子版本常量（`S-7` 必做项）**：
   - 更新根目录 `install.sh` 中的 `V2RAY_RELEASE_VER="<新版本号>"`。
   - 更新 `scripts/v2ray_ctl.py` 中的 `V2RAY_RELEASE_VERSION = "<新版本号>"`（及脚本内版本横幅常量）。
   - 确保钩子发往 `/api/report` 的 `version` 字段与即将打标的发行版本严格一致。
2. **更新变更日志与文档版本号**：
   - 在 `CHANGELOG.md` 写入新版本变更条目与 ISO 日期。
3. **跑通全套静态与单测门禁**：
   - 执行 `bash -n install.sh && shellcheck install.sh`。
   - 执行 `python3 tests/test_suite.py`（确认无 TTY 零外联、20 秒读取超时按 `N` 零外联、`V2RAY_DOMAIN` / `--domain` 非交互跳过、以及脱敏零泄漏全部通过）。
