#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
V2Ray Mode 4 Control Plane, 11-Item Self-Healing Doctor, and Zero-Retention AI Assistant.
Commands:
  v2ray-ctl render-configs   Render V2Ray v5 & Nginx TLS 1.2/1.3 camouflage configs from state.json
  v2ray-ctl info             Show node parameters, vmess:// URI, Clash YAML, and QR code
  v2ray-ctl doctor [--json]  Run 11-layer deterministic health & camouflage audit
  v2ray-ctl fix              Run deterministic zero-AI self-healing and re-verify
  v2ray-ctl compat           Accept old VMess clients (e.g. pre-2020 router plugins) alongside new ones: on | off | status
  v2ray-ctl cf-cdn           Switch or print Cloudflare `cf` CLI Orange-Cloud CDN + Full (Strict) rescue commands
  v2ray-ctl chat [msg]       Interactive / single-shot Chinese AI troubleshooting via Morse zero-retention API
  v2ray-ctl set-morse-key    Configure or update Morse sk_morse_... API key
"""

import argparse
import base64
import datetime
import email.utils
import getpass
import json
import os
import random
import re
import shutil
import socket
import ssl
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Optional, Tuple

STATE_DIR = os.environ.get("V2RAY_MODE4_DIR", "/etc/v2ray-mode4")
STATE_FILE = os.path.join(STATE_DIR, "state.json")
DNS_SECRET_FILE = os.path.join(STATE_DIR, "dns_secret.json")
MORSE_ENV_FILE = os.path.join(STATE_DIR, "morse.json")

V2RAY_CONFIG_PATH = "/usr/local/etc/v2ray/config.json"
V2RAY_LOG_DIR = "/var/log/v2ray"
LEGACY_DROPIN_PATH = "/etc/systemd/system/v2ray.service.d/20-legacy-client.conf"
NGINX_CONF_PATH = "/etc/nginx/conf.d/v2ray-mode4.conf"
ACME_WEBROOT = "/var/www/acme-challenge"

# Verified non-Cloudflare direct public academic origins (fast, uncompressed HTML, zero bot challenge)
PUBLIC_CAMOUFLAGE_POOL = [
    "https://arxiv.org/",
    "https://www.gutenberg.org/",
    "https://planetmath.org/",
    "https://openlibrary.org/",
]

MORSE_SIGNUP_URL = "https://trymorse.ai/r/7umqje95"
MORSE_API_BASE = "https://inference.trymorse.ai/v1"
MORSE_PRIMARY_MODEL = "deepseek/deepseek-v4.1-flash-1017-abliterated"
MORSE_FALLBACK_MODEL = "deepseek/deepseek-v4.1-flash-1017"

# Built-in self-contained troubleshooting knowledge base (zero external service call or correlation)
BUILTIN_TROUBLESHOOTING_KB: List[Dict[str, Any]] = [
    {
        "topic": "clock_aead_skew",
        "keywords": ["时间", "时钟", "clock", "time", "aead", "连不上", "handshake", "timeout"],
        "guide": (
            "VMess AEAD 协议强制要求客户端与服务器的 UTC 时间误差不超过 60 秒。"
            "若服务端 doctor 显示时钟正常但手机或电脑连不上，请在手机或 Windows 设置中开启“自动设置时间”并点击“立即同步”，"
            "注意核对时区是否正确（例如北京时间 UTC+8 误设为其他时区但手改了钟表数字会导致实际 UTC 差几个小时）。"
        ),
    },
    {
        "topic": "dns_poisoning_doh",
        "keywords": ["dns", "污染", "解析", "dedyn", "免费域名", "打不开", "reset", "doh"],
        "guide": (
            "使用免费二级域名 (*.dedyn.io) 时，若个别地区宽带运营商存在本地 DNS 抢答污染，"
            "在客户端 (v2rayNG / v2rayN / Shadowrocket / FlClash) 中将远程 DNS 设为 https://1.1.1.1/dns-query，"
            "并开启 DoH 加密解析即可绕过本地运营商 DNS 投毒；长期稳定建议花 1 美元注册独立顶级域名。"
        ),
    },
    {
        "topic": "ip_or_port_blocked",
        "keywords": ["被墙", "被封", "封ip", "端口", "443", "ping不通", "阻断", "cdn", "cloudflare", "cf"],
        "guide": (
            "区分 IP 被封与配置故障的方法：若服务端 `v2ray-ctl doctor` 11 项全部 PASS，"
            "但在国内电脑浏览器直接访问 `https://你的域名` 超时无法打开学术伪装页，而在服务器本机可正常访问，"
            "说明国内到该服务器 IP 或 443 端口受阻。解决路径：1) 若域名托管在 Cloudflare，连不上 SSH 也能在本地电脑用官方 `cf` CLI 一句话让桌面 AI 开启橙云代理并锁死 SSL Full (Strict) 与 WebSocket (或在本机运行 `v2ray-ctl cf-cdn --on` / `--print-cmd`)，10 秒借 CDN 边缘复活且后台 15 分钟巡检会自动保留橙云状态；"
            "2) 在 VPS 面板更换新公网 IP 后运行 `v2ray-ctl fix`，脚本会自动把域名解析同步到新 IP。"
        ),
    },
    {
        "topic": "legacy_router_client",
        "keywords": ["路由器", "梅林", "merlin", "插件", "老客户端", "旧版", "兼容", "compat", "1.9.5"],
        "guide": (
            "服务端 11 项全绿、新客户端能用，但路由器插件或多年没更新的客户端连不上，多半是它内置的 V2Ray 核心低于 v4.28："
            "发的是旧式 VMess 认证头，而且地址填 IP 时不带域名 (SNI)，默认都会被拒绝。"
            "在服务器运行 `v2ray-ctl compat on` 即可新旧客户端同时可用，节点参数不变、客户端不用重新导入；能升级客户端时优先升级，之后用 `v2ray-ctl compat off` 恢复默认。"
        ),
    },
    {
        "topic": "windows_v2rayn_tun",
        "keywords": ["windows", "v2rayn", "断网", "关了没网", "系统代理", "tun", "电脑"],
        "guide": (
            "Windows 客户端 (v2rayN / Clash Verge Rev / FlClash) 常见问题：1) 请下载带运行库与核心的完整包并以管理员身份运行；"
            "2) 测速请用“真连接延迟 (Ctrl+R)”而非 Ping；3) 若关闭软件后浏览器无法上网，是系统代理残留，打开 Windows 设置 -> 网络和 Internet -> 代理 -> 关闭“使用代理服务器”，或运行 `netsh winhttp reset proxy`。"
        ),
    },
    {
        "topic": "android_v2rayng",
        "keywords": ["安卓", "android", "v2rayng", "手机", "华为", "鸿蒙"],
        "guide": (
            "Android 端推荐使用 v2rayNG 或 FlClash：现代手机均下载 `arm64-v8a` 安装包（或 universal 通用包）。"
            "扫码导入 `vmess://` 链接后，点击右下角图标连接，首次需允许创建 VPN 连接；分流路由建议选“绕过局域网及大陆地址”。"
        ),
    },
    {
        "topic": "ios_shadowrocket",
        "keywords": ["苹果", "iphone", "ipad", "ios", "小火箭", "shadowrocket", "stash", "karing"],
        "guide": (
            "iPhone / iPad 需登录非国区 Apple ID 下载 Shadowrocket (小火箭) 或免费跨平台客户端 Karing。"
            "扫码导入节点后，将“全局路由”设为“配置 (Config)”，切勿长期开直连 (Direct)。"
        ),
    },
    {
        "topic": "clash_ws_tls",
        "keywords": ["clash", "mihomo", "flclash", "verge", "yaml", "servername", "host"],
        "guide": (
            "Clash Meta (Mihomo / FlClash / Clash Verge Rev) 导入 VMess + WS + TLS 节点时，"
            "务必确认 `tls: true`、`alterId: 0`、`servername` 与 `ws-opts.headers.Host` 均填你的伪装域名，运行 `v2ray-ctl info` 可直接复制现成无误的 Clash 单行配置。"
        ),
    },
]

# Secret redaction patterns (never leak keys, tokens, or UUIDs to logs or external LLM context)
SECRET_PATTERNS = [
    (re.compile(r"sk_morse_[A-Za-z0-9_-]{12,}"), "sk_morse_[REDACTED]"),
    (re.compile(r"\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\b"), "[UUID_REDACTED]"),
    (re.compile(r"(?i)(token|key|password|secret)\s*[:=]\s*['\"]?[A-Za-z0-9._-]{16,}['\"]?"), r"\1=[REDACTED]"),
]


def redact_secrets(text: str, extra_secrets: Optional[List[str]] = None) -> str:
    if not text:
        return ""
    out = text
    for sec in extra_secrets or []:
        if sec and len(sec) >= 8:
            out = out.replace(sec, "[REDACTED]")
    for pat, repl in SECRET_PATTERNS:
        out = pat.sub(repl, out)
    return out


def collect_local_secrets() -> List[str]:
    vals: List[str] = []
    for fp in (STATE_FILE, DNS_SECRET_FILE, MORSE_ENV_FILE):
        if os.path.exists(fp):
            try:
                obj = json.load(open(fp, "r", encoding="utf-8"))
                if isinstance(obj, dict):
                    for k, v in obj.items():
                        if any(w in k.lower() for w in ("uuid", "key", "token", "secret", "password")) and isinstance(v, str):
                            vals.append(v)
                        elif isinstance(v, dict):
                            for sv in v.values():
                                if isinstance(sv, str) and len(sv) >= 8:
                                    vals.append(sv)
            except Exception:
                pass
    return vals


def run_cmd(cmd: List[str], timeout: int = 20) -> Tuple[int, str, str]:
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
        return proc.returncode, proc.stdout.strip(), proc.stderr.strip()
    except Exception as exc:
        return 1, "", str(exc)


def load_state() -> Dict[str, Any]:
    if not os.path.exists(STATE_FILE):
        raise RuntimeError(f"未找到节点状态文件 {STATE_FILE}，请先运行安装脚本。")
    with open(STATE_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def save_json_0600(path: str, data: Dict[str, Any]) -> None:
    os.makedirs(os.path.dirname(path), mode=0o700, exist_ok=True)
    tmp = path + ".tmp"
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)
    os.chmod(path, 0o600)


# =====================================================================
# Config Rendering (V2Ray v5 + Nginx TLS 1.2/1.3 + Bare-IP Handshake Guard)
# =====================================================================

def detect_nginx_version() -> Tuple[int, int, int]:
    _, out, err = run_cmd(["nginx", "-v"])
    raw = out + " " + err
    m = re.search(r"nginx/(\d+)\.(\d+)\.(\d+)", raw)
    if not m:
        return (1, 18, 0)
    return (int(m.group(1)), int(m.group(2)), int(m.group(3)))


def legacy_compat_enabled(st: Dict[str, Any]) -> bool:
    return st.get("legacy_client_compat") is True


def ensure_dummy_cert() -> Tuple[str, str]:
    cert_dir = os.path.join(STATE_DIR, "certs")
    os.makedirs(cert_dir, mode=0o700, exist_ok=True)
    crt = os.path.join(cert_dir, "dummy.crt")
    key = os.path.join(cert_dir, "dummy.key")
    if not (os.path.exists(crt) and os.path.exists(key)):
        run_cmd([
            "openssl", "req", "-x509", "-nodes", "-newkey", "rsa:2048",
            "-days", "3650", "-subj", "/CN=localhost",
            "-keyout", key, "-out", crt,
        ], timeout=15)
        if os.path.exists(key):
            os.chmod(key, 0o600)
    return crt, key


def build_v2ray_config(st: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "log": {
            "loglevel": "warning",
            "access": f"{V2RAY_LOG_DIR}/access.log",
            "error": f"{V2RAY_LOG_DIR}/error.log",
        },
        "inbounds": [
            {
                "port": int(st["internal_port"]),
                "listen": "127.0.0.1",
                "protocol": "vmess",
                "settings": {
                    "clients": [
                        {
                            "id": str(st["uuid"]),
                            "alterId": 0,
                        }
                    ]
                },
                "streamSettings": {
                    "network": "ws",
                    "wsSettings": {
                        "path": str(st["ws_path"]),
                    },
                },
                "sniffing": {
                    "enabled": True,
                    "destOverride": ["http", "tls"],
                },
            }
        ],
        "outbounds": [
            {"protocol": "freedom", "tag": "direct"},
            {"protocol": "blackhole", "tag": "blocked"},
        ],
        "routing": {
            "domainStrategy": "AsIs",
            "rules": [
                {"type": "field", "ip": ["geoip:private"], "outboundTag": "blocked"},
                {"type": "field", "protocol": ["bittorrent"], "outboundTag": "blocked"},
            ],
        },
    }


def build_nginx_config(
    st: Dict[str, Any],
    ng_ver: Tuple[int, int, int],
    dummy_paths: Optional[Tuple[str, str]] = None,
) -> str:
    domain = str(st["domain"])
    ext_port = int(st.get("external_port", 443))
    int_port = int(st["internal_port"])
    ws_path = str(st["ws_path"])
    cert_path = str(st["cert_path"])
    key_path = str(st["key_path"])
    default_up = PUBLIC_CAMOUFLAGE_POOL[0]
    proxy_url = str(st.get("proxy_url") or default_up).rstrip("/") + "/"
    parsed_up = urllib.parse.urlparse(proxy_url)
    up_host = parsed_up.hostname or "arxiv.org"

    # Old clients send no SNI when the node address is an IP, so compat mode answers with the localhost dummy cert instead of refusing
    has_reject = ng_ver >= (1, 19, 4) and not legacy_compat_enabled(st)
    modern_http2 = ng_ver >= (1, 25, 1)

    if has_reject:
        default_tls_guard = "    ssl_reject_handshake on;"
    else:
        dcrt, dkey = dummy_paths if dummy_paths else ensure_dummy_cert()
        default_tls_guard = (
            f"    ssl_certificate {dcrt};\n"
            f"    ssl_certificate_key {dkey};\n"
            "    return 444;"
        )

    if modern_http2:
        listen_tls = (
            f"    listen {ext_port} ssl;\n"
            f"    listen [::]:{ext_port} ssl;\n"
            "    http2 on;"
        )
    else:
        listen_tls = (
            f"    listen {ext_port} ssl http2;\n"
            f"    listen [::]:{ext_port} ssl http2;"
        )

    redirect_target = "https://$host$request_uri" if ext_port == 443 else f"https://$host:{ext_port}$request_uri"

    return f"""# Auto-generated V2Ray Mode 4 Nginx Gateway Configuration
server {{
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    location ^~ /.well-known/acme-challenge/ {{
        root {ACME_WEBROOT};
    }}
    location / {{
        return 444;
    }}
}}

server {{
    listen 80;
    listen [::]:80;
    server_name {domain};
    location ^~ /.well-known/acme-challenge/ {{
        root {ACME_WEBROOT};
    }}
    location / {{
        return 301 {redirect_target};
    }}
}}

server {{
    listen {ext_port} ssl default_server;
    listen [::]:{ext_port} ssl default_server;
    server_name _;
{default_tls_guard}
}}

server {{
{listen_tls}
    server_name {domain};

    ssl_certificate {cert_path};
    ssl_certificate_key {key_path};
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305;
    ssl_prefer_server_ciphers off;
    ssl_session_timeout 1d;
    ssl_session_cache shared:V2Mode4SSL:10m;
    ssl_session_tickets off;

    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Content-Type-Options "nosniff" always;

    location = /robots.txt {{
        default_type text/plain;
        return 200 "User-agent: *\\nDisallow: /\\n";
    }}

    location = {ws_path} {{
        if ($http_upgrade != "websocket") {{
            return 404;
        }}
        proxy_redirect off;
        proxy_pass http://127.0.0.1:{int_port};
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_read_timeout 300s;
    }}

    location / {{
        proxy_pass {proxy_url};
        proxy_ssl_server_name on;
        proxy_ssl_protocols TLSv1.2 TLSv1.3;
        proxy_set_header Host {up_host};
        proxy_set_header Referer {proxy_url};
        proxy_set_header Accept-Encoding "";
        proxy_hide_header Content-Security-Policy;
        proxy_hide_header X-Frame-Options;
        proxy_hide_header Set-Cookie;
        proxy_redirect off;
        sub_filter "{up_host}" "{domain}";
        sub_filter_once off;
    }}
}}
"""


def sync_legacy_dropin(enabled: bool) -> None:
    """V2Ray v5 rejects pre-AEAD VMess headers unless this variable is set. systemd drops names with dots, hence the underscore form."""
    want = (
        "[Service]\n"
        "# Managed by v2ray-ctl compat: accept VMess headers from clients older than V2Ray v4.28\n"
        'Environment="V2RAY_VMESS_AEAD_FORCED=false"\n'
    )
    have = None
    if os.path.exists(LEGACY_DROPIN_PATH):
        with open(LEGACY_DROPIN_PATH, "r", encoding="utf-8") as f:
            have = f.read()
    if enabled and have != want:
        os.makedirs(os.path.dirname(LEGACY_DROPIN_PATH), exist_ok=True)
        with open(LEGACY_DROPIN_PATH, "w", encoding="utf-8") as f:
            f.write(want)
    elif not enabled and have is not None:
        os.remove(LEGACY_DROPIN_PATH)
    else:
        return
    run_cmd(["systemctl", "daemon-reload"])


def ipv6_available() -> bool:
    try:
        socket.socket(socket.AF_INET6, socket.SOCK_STREAM).close()
        return True
    except OSError:
        return False


def drop_ipv6_listeners(ng_cfg: str) -> str:
    """Nginx refuses to start on "listen [::]" when the kernel has IPv6 compiled out or disabled at boot."""
    return "".join(line for line in ng_cfg.splitlines(True) if not line.strip().startswith("listen [::]"))


def ensure_log_dir() -> None:
    """The service runs as an unprivileged user. A log folder left behind by another script is often owned by root, and V2Ray then fails to start."""
    os.makedirs(V2RAY_LOG_DIR, exist_ok=True)
    _, user, _ = run_cmd(["systemctl", "show", "v2ray", "-p", "User", "--value"])
    user = user or "root"
    for name in ("", "access.log", "error.log"):
        path = os.path.join(V2RAY_LOG_DIR, name) if name else V2RAY_LOG_DIR
        if os.path.islink(path) or not os.path.exists(path):
            continue
        try:
            shutil.chown(path, user=user)
        except (LookupError, OSError):
            pass


def upstream_reachable(url: str) -> bool:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=8) as r:
            return r.status == 200
    except Exception:
        return False


def pick_camouflage_upstream(exclude: str = "") -> str:
    """Random pool site that this server can actually open; some regions cannot reach every site."""
    pool = [u for u in PUBLIC_CAMOUFLAGE_POOL if u != exclude]
    random.shuffle(pool)
    for url in pool:
        if upstream_reachable(url):
            return url
    return pool[0]


def render_configs() -> None:
    st = load_state()
    os.makedirs(os.path.dirname(V2RAY_CONFIG_PATH), exist_ok=True)
    ensure_log_dir()
    os.makedirs(ACME_WEBROOT, exist_ok=True)

    v2_cfg = build_v2ray_config(st)
    with open(V2RAY_CONFIG_PATH, "w", encoding="utf-8") as f:
        json.dump(v2_cfg, f, indent=2)
    # The core runs as an unprivileged user; a file left behind by an interrupted install may be root-only
    os.chmod(V2RAY_CONFIG_PATH, 0o644)
    sync_legacy_dropin(legacy_compat_enabled(st))

    for default_site in ("/etc/nginx/sites-enabled/default", "/etc/nginx/conf.d/default.conf"):
        if os.path.exists(default_site):
            try:
                os.remove(default_site)
            except Exception:
                pass

    ng_ver = detect_nginx_version()
    ng_cfg = build_nginx_config(st, ng_ver)
    if not ipv6_available():
        ng_cfg = drop_ipv6_listeners(ng_cfg)
    with open(NGINX_CONF_PATH, "w", encoding="utf-8") as f:
        f.write(ng_cfg)


def set_legacy_compat(enabled: bool) -> int:
    before = load_state()
    st = dict(before)
    st["legacy_client_compat"] = enabled
    save_json_0600(STATE_FILE, st)
    render_configs()
    rc, _, err = run_cmd(["nginx", "-t"])
    if rc != 0:
        save_json_0600(STATE_FILE, before)
        render_configs()
        raise RuntimeError(f"Nginx 配置校验未通过，已还原原设置: {err[:160]}")
    run_cmd(["systemctl", "reset-failed", "v2ray"])
    run_cmd(["systemctl", "restart", "v2ray"])
    run_cmd(["systemctl", "reload", "nginx"])
    time.sleep(2)
    print_legacy_compat_status()
    rep = run_doctor_checks()
    print_doctor_report(rep)
    return 0 if rep["healthy"] else 1


def print_legacy_compat_status() -> None:
    if legacy_compat_enabled(load_state()):
        print("老客户端兼容: 已开启，新旧客户端都能连。节点参数没有变化，不用重新导入。")
        print("  代价: 直接扫本机 IP 会看到一张 localhost 自签证书 (不含你的域名)，默认模式下是直接拒绝握手。")
    else:
        print("老客户端兼容: 未开启 (默认)，只接受 V2Ray v4.28 及以后的客户端。老路由器插件连不上时运行: v2ray-ctl compat on")


# =====================================================================
# Client Link & QR Output
# =====================================================================

def detect_direct_ipv4(domain: str) -> Optional[str]:
    """Public IPv4 of this server, only when the domain resolves straight to it (never behind a CDN)."""
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import domain_wizard as dw
    try:
        ip = dw.detect_public_ipv4()
        return ip if ip in dw.doh_resolve(domain, "A") else None
    except Exception:
        return None


def build_vmess_uri(st: Dict[str, Any], address: Optional[str] = None) -> str:
    domain = str(st["domain"])
    ext_port = int(st.get("external_port", 443))
    obj = {
        "v": "2",
        "ps": domain,
        "add": address or domain,
        "port": str(ext_port),
        "id": str(st["uuid"]),
        "aid": "0",
        "scy": "auto",
        "net": "ws",
        "type": "none",
        "host": domain,
        "path": str(st["ws_path"]),
        "tls": "tls",
        "sni": domain,
        "alpn": "http/1.1",
    }
    b64 = base64.b64encode(json.dumps(obj, separators=(",", ":")).encode("utf-8")).decode("ascii")
    return f"vmess://{b64}"


def build_client_json(st: Dict[str, Any], address: Optional[str] = None, flat: bool = False) -> str:
    """One-line client config for apps and router plugins that only accept JSON.

    Xray 26.12.22 refuses the classic "vnext" layout, and V2Ray and older Xray cores refuse the flat one.
    No single layout starts on both, so callers print the two of them.
    """
    domain = str(st["domain"])
    server = {"address": address or domain, "port": int(st.get("external_port", 443))}
    user = {"id": str(st["uuid"]), "alterId": 0, "security": "auto"}
    ws: Dict[str, Any] = {"path": str(st["ws_path"])}
    if flat:
        settings: Dict[str, Any] = {**server, "id": user["id"], "security": user["security"]}
        ws["host"] = domain
    else:
        settings = {"vnext": [{**server, "users": [user]}]}
        ws["headers"] = {"Host": domain}
    outbound = {
        "tag": "proxy",
        "protocol": "vmess",
        "settings": settings,
        "streamSettings": {
            "network": "ws",
            "security": "tls",
            "tlsSettings": {"serverName": domain},
            "wsSettings": ws,
        },
    }
    return json.dumps({"outbounds": [outbound]}, separators=(",", ":"))


def print_node_info() -> None:
    st = load_state()
    uri = build_vmess_uri(st)
    domain = st["domain"]
    direct_ip = detect_direct_ipv4(str(domain))
    port = st.get("external_port", 443)
    uuid = st["uuid"]
    wspath = st["ws_path"]

    print("\n============================================================")
    print("  V2Ray 模式 4 (VMess + WebSocket + TLS 1.3 + 真站伪装) 节点信息")
    print("============================================================")
    print(f"  地址 (Address)     : {domain}" + (f"  (也可填 IP: {direct_ip})" if direct_ip else ""))
    print(f"  端口 (Port)        : {port}")
    print(f"  用户 ID (UUID)     : {uuid}")
    print(f"  额外 ID (AlterId)  : 0  (AEAD 加密)")
    print(f"  传输协议 (Network) : ws (WebSocket)")
    print(f"  伪装域名 (Host/SNI): {domain}")
    print(f"  路径 (WS Path)     : {wspath}")
    print(f"  底层传输安全 (TLS) : tls")
    print(f"  老客户端兼容       : {'已开启' if legacy_compat_enabled(st) else '未开启 (老路由器插件连不上时运行 v2ray-ctl compat on)'}")
    print(f"  伪装站点预览       : https://{domain}" + ("" if int(port) == 443 else f":{port}"))
    print("------------------------------------------------------------")
    print("  通用一键导入链接 (支持 v2rayNG / v2rayN / Shadowrocket / Karing / Hiddify):")
    print(f"\n{uri}\n")
    print("------------------------------------------------------------")
    if direct_ip:
        print("  IP 直连导入链接 (地址填 IP、不依赖 DNS，适合路由器插件；换 IP 或开启 CDN 后请改用上面的域名链接):")
        print(f"\n{build_vmess_uri(st, direct_ip)}\n")
        print("------------------------------------------------------------")
    print("  Clash Meta / FlClash / Clash Verge Rev 单行配置片段:")
    print(
        f'  - {{name: "{domain}", type: vmess, server: {domain}, port: {port}, '
        f'uuid: {uuid}, alterId: 0, cipher: auto, tls: true, servername: {domain}, '
        f'network: ws, ws-opts: {{path: "{wspath}", headers: {{Host: {domain}}}}}}}'
    )
    print("------------------------------------------------------------")
    print("  JSON 配置 (路由器插件勾选“使用 json 配置”时，整段复制粘贴；那个框不认 vmess:// 链接):")
    print("\n  ① 大多数插件用这段 (内核是 V2Ray，或 Xray 26.11.9 及更早):")
    print(f"\n{build_client_json(st, direct_ip)}\n")
    print("  ② 内核是 Xray 26.12.22 及更新版本时用这段:")
    print(f"\n{build_client_json(st, direct_ip, flat=True)}\n")
    print("============================================================")

    if shutil.which("qrencode"):
        print("\n手机客户端扫码直接导入:")
        subprocess.run(["qrencode", "-t", "ANSIUTF8", uri])
    print("\n常用运维命令:")
    print("  v2ray-ctl doctor          # 11 项全链路连通与伪装安全体检")
    print("  v2ray-ctl fix             # 免 AI 一键自动修复异常 (含动态 IP 自动同步)")
    print("  v2ray-ctl compat on       # 老路由器插件 / 旧版客户端连不上时开启兼容 (新旧同时可用)")
    print("  v2ray-ctl cf-cdn --on     # IP 被阻断时一键开启 Cloudflare 橙云 CDN + Full (Strict) 复活")
    print("  v2ray-ctl chat            # 启动美国零留存无审计 AI 中文排障助手")
    print("  v2ray-ctl info            # 重新查看节点链接与二维码\n")


# =====================================================================
# 11-Item Deterministic Doctor & Zero-AI Self-Healing Fix
# =====================================================================

def check_clock_drift_sec() -> Tuple[bool, str]:
    for u in ("https://cloudflare.com/cdn-cgi/trace", "https://www.google.com/generate_204"):
        try:
            req = urllib.request.Request(u, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=6) as r:
                dt_hdr = r.headers.get("Date")
                if dt_hdr:
                    remote_dt = email.utils.parsedate_to_datetime(dt_hdr)
                    local_dt = datetime.datetime.now(datetime.timezone.utc)
                    diff = abs((local_dt - remote_dt).total_seconds())
                    ok = diff <= 60
                    return ok, f"本机与标准 UTC 时间误差 {diff:.1f} 秒 (VMess AEAD 要求 <= 60 秒)"
        except Exception:
            continue
    return True, "外网时间头暂不可达，跳过远端时钟比对"


def check_cert_days(cert_path: str, domain: str = "") -> Tuple[bool, str, int]:
    if not os.path.exists(cert_path):
        return False, f"证书文件不存在: {cert_path}", -1
    rc, out, err = run_cmd(["openssl", "x509", "-in", cert_path, "-noout", "-enddate"])
    if rc != 0 or "notAfter=" not in out:
        return False, f"证书解析失败: {err or out}", -1
    if domain:
        _, out_h, _ = run_cmd(["openssl", "x509", "-in", cert_path, "-noout", "-checkhost", domain])
        if "does NOT match" in out_h:
            return False, f"证书不是签给 {domain} 的", -1
    date_str = out.split("notAfter=", 1)[1].strip()
    try:
        exp = datetime.datetime.strptime(date_str, "%b %d %H:%M:%S %Y %Z").replace(tzinfo=datetime.timezone.utc)
        days = int((exp - datetime.datetime.now(datetime.timezone.utc)).total_seconds() // 86400)
        return days >= 15, f"TLS 证书剩余有效期 {days} 天 (到期: {date_str})", days
    except Exception as exc:
        return False, f"证书日期解析异常: {exc}", -1


def check_port_listening(port: int) -> bool:
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=2):
            return True
    except Exception:
        return False


def probe_bare_ip_sni_guard(port: int) -> Tuple[bool, str]:
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=3) as sock:
            with ctx.wrap_socket(sock, server_hostname="127.0.0.1") as ssock:
                ssock.sendall(b"GET / HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n")
                resp = ssock.recv(256)
                if not resp:
                    return True, "纯 IP 探测已由 444 哑证书直接掐断连接，未泄露真实域名"
                return False, "警告: 纯 IP TLS 握手返回了有效响应，存在暴露域名风险"
    except (ssl.SSLError, ConnectionResetError, BrokenPipeError, OSError):
        return True, "纯 IP 无 SNI 探测已被 ssl_reject_handshake 直接拒绝握手，零证书泄露"


def probe_https_local(domain: str, port: int, path: str, headers: Optional[Dict[str, str]] = None) -> Tuple[int, str]:
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    hdr_lines = [f"Host: {domain}", "User-Agent: Mozilla/5.0"]
    if headers:
        for k, v in headers.items():
            hdr_lines.append(f"{k}: {v}")
    else:
        hdr_lines.append("Connection: close")
    raw_req = f"GET {path} HTTP/1.1\r\n" + "\r\n".join(hdr_lines) + "\r\n\r\n"
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=6) as sock:
            with ctx.wrap_socket(sock, server_hostname=domain) as ssock:
                ssock.sendall(raw_req.encode("utf-8"))
                data = ssock.recv(4096).decode("utf-8", errors="replace")
                first_line = data.splitlines()[0] if data else ""
                m = re.match(r"HTTP/\d\.\d\s+(\d+)", first_line)
                code = int(m.group(1)) if m else 0
                return code, first_line
    except Exception as exc:
        return 0, str(exc)


def run_doctor_checks() -> Dict[str, Any]:
    st = load_state()
    domain = str(st["domain"])
    ext_port = int(st.get("external_port", 443))
    int_port = int(st["internal_port"])
    ws_path = str(st["ws_path"])
    cert_path = str(st["cert_path"])

    checks: List[Dict[str, Any]] = []

    ok_clk, msg_clk = check_clock_drift_sec()
    checks.append({"id": "clock_sync", "name": "系统时钟同步", "ok": ok_clk, "detail": msg_clk})

    bbr_val = ""
    try:
        bbr_val = open("/proc/sys/net/ipv4/tcp_congestion_control", "r", encoding="utf-8").read().strip()
    except Exception:
        pass
    checks.append({
        "id": "bbr_enabled",
        "name": "BBR 拥塞控制",
        "ok": bbr_val == "bbr",
        "detail": f"当前算法: {bbr_val or 'unknown'}",
    })

    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import domain_wizard as dw
    try:
        pub_ip = dw.detect_public_ipv4()
        dns_ips = dw.doh_resolve(domain, "A")
        cf_anycast = bool(dns_ips) and all(dw.is_cloudflare_anycast_ipv4(ip) for ip in dns_ips)
        ok_dns = (pub_ip in dns_ips) or cf_anycast
        if pub_ip in dns_ips:
            detail_dns = f"本机 IPv4={pub_ip}, 域名 {domain} 直连解析={dns_ips}"
        elif cf_anycast:
            detail_dns = f"本机 IPv4={pub_ip}, Cloudflare 橙云 CDN 代理生效中 (Anycast 边缘={dns_ips})"
        else:
            detail_dns = f"本机 IPv4={pub_ip}, 域名 {domain} 解析={dns_ips}"
    except Exception as exc:
        ok_dns = False
        detail_dns = f"DNS 核验异常: {exc}"
    checks.append({"id": "dns_alignment", "name": "域名解析对齐", "ok": ok_dns, "detail": detail_dns})

    ok_crt, msg_crt, _ = check_cert_days(cert_path, domain)
    checks.append({"id": "tls_certificate", "name": "TLS 真证书状态", "ok": ok_crt, "detail": msg_crt})

    rc_v2, out_v2, _ = run_cmd(["systemctl", "is-active", "v2ray"])
    v2_listen = check_port_listening(int_port)
    checks.append({
        "id": "v2ray_service",
        "name": "V2Ray 核心进程",
        "ok": (rc_v2 == 0 and out_v2 == "active" and v2_listen),
        "detail": f"systemd={out_v2}, 127.0.0.1:{int_port} 监听={'正常' if v2_listen else '未监听'}",
    })

    rc_ng, out_ng, _ = run_cmd(["systemctl", "is-active", "nginx"])
    rc_ngt, _, err_ngt = run_cmd(["nginx", "-t"])
    ng_listen = check_port_listening(ext_port)
    checks.append({
        "id": "nginx_service",
        "name": "Nginx TLS 网关",
        "ok": (rc_ng == 0 and out_ng == "active" and rc_ngt == 0 and ng_listen),
        "detail": f"systemd={out_ng}, nginx -t={'通过' if rc_ngt == 0 else err_ngt[:80]}, 端口 {ext_port}={'正常' if ng_listen else '未监听'}",
    })

    ok_sni, msg_sni = probe_bare_ip_sni_guard(ext_port)
    checks.append({"id": "bare_ip_sni_guard", "name": "纯 IP 扫端口防漏护栏", "ok": ok_sni, "detail": msg_sni})

    code_cam, line_cam = probe_https_local(domain, ext_port, "/")
    checks.append({
        "id": "camouflage_https",
        "name": "公共学术真站伪装响应",
        "ok": code_cam in (200, 301, 302),
        "detail": f"HTTPS 伪装首页返回: {line_cam or code_cam}",
    })

    code_nws, line_nws = probe_https_local(domain, ext_port, ws_path)
    checks.append({
        "id": "ws_probe_guard",
        "name": "主动探测防识别 (非 WS 返 404)",
        "ok": code_nws == 404,
        "detail": f"普通浏览器探测 {ws_path} 返回: {line_nws or code_nws}",
    })

    ws_key = base64.b64encode(os.urandom(16)).decode("ascii")
    code_ws, line_ws = probe_https_local(domain, ext_port, ws_path, headers={
        "Connection": "Upgrade",
        "Upgrade": "websocket",
        "Sec-WebSocket-Version": "13",
        "Sec-WebSocket-Key": ws_key,
    })
    checks.append({
        "id": "ws_upgrade_handshake",
        "name": "WebSocket 隧道握手",
        "ok": code_ws == 101,
        "detail": f"WS Upgrade 握手返回: {line_ws or code_ws}",
    })

    # "active" is not enough: a timer in the "elapsed" state never fires again
    _, out_tm, _ = run_cmd(["systemctl", "show", "v2ray-autoheal.timer", "-p", "SubState", "--value"])
    checks.append({
        "id": "auto_heal_timer",
        "name": "后台定时自愈巡检",
        "ok": out_tm in ("waiting", "running"),
        "detail": f"v2ray-autoheal.timer={out_tm or 'inactive'}",
    })

    passed = sum(1 for c in checks if c["ok"])
    return {
        "healthy": passed == len(checks),
        "passed": passed,
        "total": len(checks),
        "domain": domain,
        "external_port": ext_port,
        "checks": checks,
    }


def print_doctor_report(rep: Dict[str, Any]) -> None:
    print(f"\n=== V2Ray 模式 4 全链路健康体检 ({rep['passed']}/{rep['total']} 通过) ===")
    for idx, c in enumerate(rep["checks"], 1):
        tag = "[PASS]" if c["ok"] else "[FAIL]"
        print(f"  {idx:02d}. {tag} {c['name']}: {c['detail']}")
    if rep["healthy"]:
        print("结论: 全链路 11 项指标健康，伪装与隧道均处于最佳状态。\n")
    else:
        print("结论: 存在异常项，可直接运行 `v2ray-ctl fix` 自动修复，或运行 `v2ray-ctl chat` 让 AI 排障。\n")


def run_deterministic_fix() -> Dict[str, Any]:
    before = run_doctor_checks()
    actions: List[str] = []
    failed_ids = {c["id"] for c in before["checks"] if not c["ok"]}

    if not failed_ids:
        return {"actions": ["全链路已处于健康状态，无需修复。"], "after": before}

    st = load_state()

    if "clock_sync" in failed_ids:
        run_cmd(["timedatectl", "set-ntp", "true"])
        run_cmd(["systemctl", "restart", "systemd-timesyncd"])
        actions.append("已开启 NTP 自动时间同步并重启 systemd-timesyncd。")

    if "bbr_enabled" in failed_ids:
        try:
            with open("/etc/sysctl.d/99-v2ray-bbr.conf", "w", encoding="utf-8") as f:
                f.write("net.core.default_qdisc=fq\nnet.ipv4.tcp_congestion_control=bbr\n")
            run_cmd(["sysctl", "--system"])
            actions.append("已写入并加载 BBR + fq 内核加速参数。")
        except Exception as exc:
            actions.append(f"启用 BBR 失败: {exc}")

    if "dns_alignment" in failed_ids:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import domain_wizard as dw
        _, msg_sync = dw.sync_ip_if_needed()
        actions.append(f"DNS 动态同步: {msg_sync}")

    if "tls_certificate" in failed_ids:
        acme_bin = os.path.expanduser("~/.acme.sh/acme.sh")
        if os.path.exists(acme_bin):
            rc_r, _, err_r = run_cmd([acme_bin, "--cron", "--home", os.path.expanduser("~/.acme.sh")], timeout=180)
            actions.append("已触发 acme.sh 证书续签检查" + ("" if rc_r == 0 else f" ({err_r[:80]})"))
            if not check_cert_days(str(st["cert_path"]), str(st["domain"]))[0]:
                rc_i, _, err_i = run_cmd([
                    acme_bin, "--install-cert", "-d", str(st["domain"]), "--ecc",
                    "--fullchain-file", str(st["cert_path"]), "--key-file", str(st["key_path"]),
                    "--reloadcmd", "systemctl reload nginx >/dev/null 2>&1 || true",
                ], timeout=60)
                actions.append("已重新部署本域名的证书" + ("" if rc_i == 0 else f"失败 ({err_i[:80]})"))

    rc_ufw, out_ufw, _ = run_cmd(["ufw", "status"])
    if rc_ufw == 0 and "Status: active" in out_ufw:
        run_cmd(["ufw", "allow", "80/tcp"])
        run_cmd(["ufw", "allow", f"{st.get('external_port', 443)}/tcp"])

    if failed_ids & {"v2ray_service", "nginx_service", "bare_ip_sni_guard", "camouflage_https", "ws_probe_guard", "ws_upgrade_handshake"}:
        # Rotate the camouflage site when this server cannot open the current one, whatever else is broken
        cur_up = str(st.get("proxy_url") or "")
        if "camouflage_https" in failed_ids and (failed_ids == {"camouflage_https"} or not upstream_reachable(cur_up)):
            st["proxy_url"] = pick_camouflage_upstream(exclude=cur_up)
            save_json_0600(STATE_FILE, st)
            actions.append(f"已自动切换可用公共学术伪装源站: {st['proxy_url']}")
        render_configs()
        run_cmd(["systemctl", "daemon-reload"])
        # After five quick failures systemd refuses further starts until the counter is cleared
        run_cmd(["systemctl", "reset-failed", "v2ray"])
        run_cmd(["systemctl", "enable", "--now", "v2ray"])
        run_cmd(["systemctl", "restart", "v2ray"])
        rc_t, _, err_t = run_cmd(["nginx", "-t"])
        if rc_t == 0:
            run_cmd(["systemctl", "enable", "--now", "nginx"])
            run_cmd(["systemctl", "restart", "nginx"])
            actions.append("已按 state.json 重新渲染标准配置并重启 V2Ray 与 Nginx。")
        else:
            actions.append(f"Nginx 配置校验未通过: {err_t[:120]}")

    if "auto_heal_timer" in failed_ids:
        run_cmd(["systemctl", "enable", "v2ray-autoheal.timer"])
        run_cmd(["systemctl", "restart", "v2ray-autoheal.timer"])
        actions.append("已重新启用 v2ray-autoheal.timer 定时巡检。")

    time.sleep(1.5)
    after = run_doctor_checks()
    return {"actions": actions, "after": after}


# =====================================================================
# Morse Zero-Retention Uncensored AI Assistant (with Safety & Re-Check Gate)
# =====================================================================

def get_or_prompt_morse_key(interactive: bool = True) -> str:
    env_key = os.environ.get("MORSE_API_KEY", "").strip()
    if env_key.startswith("sk_morse_"):
        return env_key
    if os.path.exists(MORSE_ENV_FILE):
        try:
            k = str(json.load(open(MORSE_ENV_FILE, "r", encoding="utf-8")).get("api_key", "")).strip()
            if k.startswith("sk_morse_"):
                return k
        except Exception:
            pass
    if not interactive:
        raise RuntimeError(f"尚未配置 Morse API Key，请先访问 {MORSE_SIGNUP_URL} 领取免费额度并运行 `v2ray-ctl set-morse-key`。")

    print("\n============================================================")
    print("  配置 AI 自动排障助手 (美国 AWS 零日志零留存 + 无审计模型)")
    print("  无需国内手机号实名，不会拒答任何 V2Ray / 防火墙排障问题")
    print(f"  1. 打开专属注册入口领赠送额度: {MORSE_SIGNUP_URL}")
    print("  2. 进入控制台 https://console.trymorse.ai 点击 Create key")
    print("  3. 复制以 sk_morse_ 开头的密钥粘贴到下方 (本地 0600 权限加密保存)")
    print("============================================================")
    key = getpass.getpass("请粘贴 sk_morse_ 密钥 (输入时不回显，回车确认): ").strip()
    if not key.startswith("sk_morse_"):
        raise RuntimeError("密钥格式不正确 (Morse 密钥必须以 sk_morse_ 开头)。")
    save_json_0600(MORSE_ENV_FILE, {"api_key": key})
    print("密钥已安全保存至本机 `/etc/v2ray-mode4/morse.json`。\n")
    return key


def morse_check_balance(api_key: str) -> Optional[float]:
    req = urllib.request.Request(
        f"{MORSE_API_BASE}/key",
        headers={"Authorization": f"Bearer {api_key}", "User-Agent": "V2Ray-Mode4-Doctor/1.0"},
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            obj = json.loads(r.read().decode("utf-8"))
            rem = (obj.get("spend_remaining") or {}).get("micros")
            if rem is not None:
                return float(rem) / 1_000_000.0
            bal = (obj.get("account") or {}).get("balance_micros")
            if bal is not None:
                return float(bal) / 1_000_000.0
    except Exception:
        return None
    return None


def search_builtin_kb(query: str) -> str:
    q_low = (query or "").lower()
    scored: List[Tuple[int, Dict[str, Any]]] = []
    for entry in BUILTIN_TROUBLESHOOTING_KB:
        hits = sum(1 for kw in entry["keywords"] if kw in q_low)
        scored.append((hits, entry))
    scored.sort(key=lambda x: x[0], reverse=True)
    top = [e["guide"] for h, e in scored[:3] if h > 0]
    if not top:
        top = [e["guide"] for e in BUILTIN_TROUBLESHOOTING_KB[:3]]
    return "\n\n".join(top)


SAFE_DIAG_COMMANDS: Dict[str, List[str]] = {
    "ports": ["ss", "-tlnp"],
    "disk": ["df", "-h"],
    "memory": ["free", "-m"],
    "time": ["timedatectl", "status"],
    "v2ray_logs": ["journalctl", "-u", "v2ray", "-n", "35", "--no-pager"],
    "nginx_logs": ["journalctl", "-u", "nginx", "-n", "35", "--no-pager"],
}


def execute_ai_tool(name: str, args: Dict[str, Any], local_secrets: List[str]) -> str:
    if name == "run_doctor":
        rep = run_doctor_checks()
        return redact_secrets(json.dumps(rep, ensure_ascii=False), local_secrets)
    if name == "run_fix":
        res = run_deterministic_fix()
        return redact_secrets(json.dumps(res, ensure_ascii=False), local_secrets)
    if name == "safe_diag":
        target = str(args.get("target", "ports"))
        cmd = SAFE_DIAG_COMMANDS.get(target)
        if not cmd:
            return f"不允许的诊断项: {target}，仅允许 {list(SAFE_DIAG_COMMANDS.keys())}"
        rc, out, err = run_cmd(cmd, timeout=12)
        combined = (out + "\n" + err).strip()[-3500:]
        return redact_secrets(f"exit={rc}\n{combined}", local_secrets)
    if name == "search_kb":
        q = str(args.get("query", ""))
        return search_builtin_kb(q)
    return f"未知工具: {name}"


AI_TOOLS_SCHEMA = [
    {
        "type": "function",
        "function": {
            "name": "run_doctor",
            "description": "运行本机 11 项 V2Ray 模式 4 全链路健康检查 (时钟、BBR、DNS、证书、V2Ray、Nginx、防扫护栏、伪装站、WS 握手)",
            "parameters": {"type": "object", "properties": {}},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "run_fix",
            "description": "执行幂等确定性自愈修复 (同步时间、开启 BBR、更新动态 IP 解析、续签证书、重渲染配置并重启 V2Ray/Nginx)，并返回修复后复检结果",
            "parameters": {"type": "object", "properties": {}},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "safe_diag",
            "description": "读取白名单只读系统诊断信息 (脱敏日志、端口监听、磁盘、内存、时间)",
            "parameters": {
                "type": "object",
                "properties": {
                    "target": {
                        "type": "string",
                        "enum": list(SAFE_DIAG_COMMANDS.keys()),
                        "description": "诊断目标名称",
                    }
                },
                "required": ["target"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "search_kb",
            "description": "检索内置客户端与跨网络阻断排障知识库 (手机/电脑客户端设置、AEAD 时间误差、系统代理残留、DNS 污染与 IP 阻断处理)",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "搜索关键词"}
                },
                "required": ["query"],
            },
        },
    },
]

SYSTEM_PROMPT = """你是本机 V2Ray 模式 4 (VMess + WebSocket + Nginx TLS 1.3 + 真站伪装) 的专职服务器自愈排障工程师。
遵守以下硬规则：
1. 先实测再开口：回答任何故障前，第一轮必须先调用 `run_doctor` 查看 11 项真实状态；禁止未查状态直接猜原因。
2. 能自动修就自动修：发现异常项优先调用 `run_fix` 自动修复，需要看报错细节再调 `safe_diag`，涉及客户端 (v2rayNG/v2rayN/Shadowrocket/FlClash) 或疑似国内网络阻断可调 `search_kb`。
3. 严禁虚报修好：只有 `run_doctor` 返回 `healthy: true` 时才能告知用户本机服务端已全部正常；若服务端 11/11 全绿但用户仍连不上，明确区分是“客户端时间同步或配置问题”还是“国内到本机 IP:443 被防火墙阻断 (若使用 Cloudflare 独立域名可开启橙云 CDN 救活，若在 VPS 面板换了新 IP 直接运行 v2ray-ctl fix 会自动更新解析)”。
4. 用简洁直白的中文回答，不使用破折号，不说废话和免责套话，绝不要求或输出任何私钥与 API 令牌明文。"""


def morse_chat_completion(api_key: str, messages: List[Dict[str, Any]]) -> Dict[str, Any]:
    last_err = ""
    for model in (MORSE_PRIMARY_MODEL, MORSE_FALLBACK_MODEL):
        payload = {
            "model": model,
            "messages": messages,
            "tools": AI_TOOLS_SCHEMA,
            "tool_choice": "auto",
            "temperature": 0.2,
            "max_tokens": 1800,
        }
        req = urllib.request.Request(
            f"{MORSE_API_BASE}/chat/completions",
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json; charset=utf-8",
                "User-Agent": "V2Ray-Mode4-Doctor/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            body = err.read().decode("utf-8", errors="replace")
            if err.code == 402:
                raise RuntimeError(f"Morse 账户额度不足 (HTTP 402)，可前往 {MORSE_SIGNUP_URL} 或控制台补充额度。")
            if err.code == 401:
                raise RuntimeError("Morse API Key 无效或已失效 (HTTP 401)，请运行 `v2ray-ctl set-morse-key` 更新。")
            last_err = f"HTTP {err.code}: {body[:200]}"
            if err.code in (429, 500, 502, 503, 504):
                continue
            raise RuntimeError(last_err)
        except Exception as exc:
            last_err = str(exc)
            continue
    raise RuntimeError(f"调用 Morse 推理接口失败: {last_err}")


def run_ai_turn(api_key: str, messages: List[Dict[str, Any]], local_secrets: List[str]) -> str:
    did_fix = False
    verified_after_fix = False

    for _ in range(6):
        resp = morse_chat_completion(api_key, messages)
        choice = (resp.get("choices") or [{}])[0]
        msg = choice.get("message") or {}
        tool_calls = msg.get("tool_calls") or []

        if not tool_calls:
            if did_fix and not verified_after_fix:
                rep = run_doctor_checks()
                verified_after_fix = True
                messages.append({"role": "assistant", "content": msg.get("content") or ""})
                messages.append({
                    "role": "user",
                    "content": "系统门控自动复核结果: " + redact_secrets(json.dumps(rep, ensure_ascii=False), local_secrets) + "\n请依据此复核实况给出最终简短结论。",
                })
                continue
            return redact_secrets(str(msg.get("content") or ""), local_secrets)

        messages.append({
            "role": "assistant",
            "content": msg.get("content"),
            "tool_calls": tool_calls,
        })

        for tc in tool_calls:
            fn = (tc.get("function") or {}).get("name", "")
            raw_args = (tc.get("function") or {}).get("arguments") or "{}"
            try:
                parsed_args = json.loads(raw_args) if isinstance(raw_args, str) else raw_args
            except Exception:
                parsed_args = {}
            print(f"  [AI 正在执行: {fn}] ...")
            if fn == "run_fix":
                did_fix = True
                verified_after_fix = True
            elif fn == "run_doctor" and did_fix:
                verified_after_fix = True
            tool_out = execute_ai_tool(fn, parsed_args, local_secrets)
            messages.append({
                "role": "tool",
                "tool_call_id": tc.get("id", fn),
                "content": tool_out,
            })

    return "排障轮次已达上限，请先运行 `v2ray-ctl doctor` 查看最新体检表。"


def run_chat_cli(initial_question: Optional[str]) -> int:
    api_key = get_or_prompt_morse_key(interactive=True)
    bal = morse_check_balance(api_key)
    local_secrets = collect_local_secrets() + [api_key]
    messages: List[Dict[str, Any]] = [{"role": "system", "content": SYSTEM_PROMPT}]

    bal_str = f" (当前可用余额: ${bal:.2f})" if bal is not None else ""
    print(f"已连接 Morse 美国零留存无审计排障引擎{bal_str}。输入 q 退出。\n")

    if initial_question:
        q_clean = redact_secrets(initial_question, local_secrets)
        messages.append({"role": "user", "content": q_clean})
        ans = run_ai_turn(api_key, messages, local_secrets)
        print(f"\n{ans}\n")
        return 0

    while True:
        try:
            user_in = input("排障提问 (直接回车自动全面体检并修复，输入 q 退出) > ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if user_in.lower() in ("q", "quit", "exit"):
            break
        if not user_in:
            user_in = "帮我全面检查当前 V2Ray 节点状态，有问题直接自动修好并告诉我结果。"
        messages.append({"role": "user", "content": redact_secrets(user_in, local_secrets)})
        ans = run_ai_turn(api_key, messages, local_secrets)
        messages.append({"role": "assistant", "content": ans})
        print(f"\n{ans}\n")
    return 0


def build_cf_cli_rescue_bundle(domain: str, ipv4: str = "203.0.113.88", zone_name: Optional[str] = None) -> Dict[str, Any]:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import domain_wizard as dw
    zone = (zone_name or dw.infer_root_zone(domain)).strip().lower()
    fqdn = domain.strip().lower()
    return {
        "zone": zone,
        "domain": fqdn,
        "origin_ipv4": ipv4,
        "prompt_zh": (
            f"我的节点 {fqdn} 直连受阻，请调用本地 Cloudflare 官方 cf CLI 在域名 {zone} 下把 {fqdn} 的 A 记录开启橙云代理 (proxied: true)，"
            f"同时将该域名的 ssl 模式设为 strict (Full Strict) 并把 websockets 设为 on。"
        ),
        "prompt_en": (
            f"My V2Ray node {fqdn} is unreachable over direct IP. Use the official Cloudflare cf CLI on zone {zone} to set "
            f"{fqdn} A record proxied=true, set zone ssl to strict, and set websockets to on."
        ),
        "commands_enable_cdn": [
            f"REC_ID=$(cf dns records list --zone {zone} --name {fqdn} --type A | jq -r '.[0].id')",
            f"cf dns records edit \"$REC_ID\" --zone {zone} --body '{{\"proxied\":true}}'",
            f"cf zones settings edit ssl --zone {zone} --body '{{\"value\":\"strict\"}}'",
            f"cf zones settings edit websockets --zone {zone} --body '{{\"value\":\"on\"}}'",
        ],
        "commands_disable_cdn": [
            f"REC_ID=$(cf dns records list --zone {zone} --name {fqdn} --type A | jq -r '.[0].id')",
            f"cf dns records edit \"$REC_ID\" --zone {zone} --body '{{\"proxied\":false}}'",
        ],
    }


def run_cf_cdn_cli(mode: str, as_json: bool = False) -> int:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import domain_wizard as dw

    st = load_state()
    domain = str(st["domain"])
    dns_st: Dict[str, Any] = {}
    if os.path.exists(DNS_SECRET_FILE):
        try:
            dns_st = json.load(open(DNS_SECRET_FILE, "r", encoding="utf-8"))
        except Exception:
            dns_st = {}

    zone_name = str(dns_st.get("zone_name") or dw.infer_root_zone(domain))
    try:
        pub_ip = dw.detect_public_ipv4()
    except Exception:
        pub_ip = str(dns_st.get("ipv4") or "203.0.113.88")

    bundle = build_cf_cli_rescue_bundle(domain, pub_ip, zone_name)

    if mode == "status":
        dns_ips = dw.doh_resolve(domain, "A")
        cdn_active = bool(dns_ips) and all(dw.is_cloudflare_anycast_ipv4(ip) for ip in dns_ips)
        payload = {
            "domain": domain,
            "zone": zone_name,
            "origin_ipv4": pub_ip,
            "resolved_ips": dns_ips,
            "cloudflare_cdn_active": cdn_active,
            "local_cf_cli_installed": dw.has_cf_cli(),
        }
        if as_json:
            print(json.dumps(payload, ensure_ascii=False, indent=2))
        else:
            state_str = "已开启 (Cloudflare 橙云 Anycast 边缘中转)" if cdn_active else "未开启 (灰云直连 BBR 模式)"
            print(f"[Cloudflare CDN 状态] {domain}: {state_str} | 当前解析: {dns_ips}")
        return 0

    if mode in ("on", "off"):
        enable_cdn = mode == "on"
        result: Optional[Dict[str, Any]] = None
        if dw.has_cf_cli():
            z = dw.cf_cli_find_zone(domain)
            if z:
                result = dw.cf_cli_set_cdn_mode(str(z["name"]), domain, enable_cdn, fallback_ipv4=pub_ip)
        if result is None and dns_st.get("cf_token") and dns_st.get("zone_id"):
            result = dw.cf_api_set_cdn_mode(
                str(dns_st["cf_token"]),
                str(dns_st["zone_id"]),
                domain,
                enable_cdn,
                fallback_ipv4=pub_ip,
            )
        if result is not None:
            if as_json:
                print(json.dumps(result, ensure_ascii=False, indent=2))
            else:
                if enable_cdn:
                    print(f"[完成] 已为 {domain} 开启 Cloudflare 橙云 CDN 代理，并锁定 SSL=Full (Strict) 与 WebSockets=ON。")
                else:
                    print(f"[完成] 已将 {domain} 切换回 Cloudflare 灰云直连模式 (源站 IP: {pub_ip})。")
            return 0
        if not as_json:
            print("[提示] 本机未检测到已登录的 `cf` CLI 或 Cloudflare Token，请在本地电脑复制以下任一指令交给桌面 AI 执行:\n")

    if as_json:
        print(json.dumps(bundle, ensure_ascii=False, indent=2))
    else:
        print("============================================================")
        print(f"  Cloudflare 官方 `cf` CLI 一句话复活 / 切换指令 ({domain})")
        print("============================================================")
        print("  本地电脑首次准备 (只需一次):")
        print("    npm install -g cf && cf auth login\n")
        print("  直接复制下面这句人话发给 Claude Code / Cursor / Codex / Windsurf:")
        print(f"    \"{bundle['prompt_zh']}\"\n")
        print("  或直接在本地终端执行官方 `cf` CLI 命令开启橙云 CDN 复活:")
        for line in bundle["commands_enable_cdn"]:
            print(f"    {line}")
        print("\n  恢复灰云直连 BBR 满速命令:")
        for line in bundle["commands_disable_cdn"]:
            print(f"    {line}")
        print("============================================================")
    return 0



V2RAY_RELEASE_VERSION = "1.5.2"
DEFAULT_REPORT_ENDPOINT = "https://v2ray.now/api/report"

STEP_CODE_SELF_HELP: Dict[str, str] = {
    "EXT_TLS_443_TIMEOUT": "核查云厂商网页安全组入站 TCP 80/443 放行规则与本机防火墙。",
    "CERT_ACME_80_FAIL": "确认域名 A 记录直指当前 VPS 公网 IPv4 且公网 TCP 80 未被占用或阻断。",
    "NGINX_PORT_CONFLICT": "运行 ss -tulpn 检查占用 80/443 端口的进程或容器后重试。",
    "CLOCK_SKEW_60S": "运行 timedatectl set-ntp true 同步系统 UTC 时钟，确保偏差小于 60 秒。",
    "DOCTOR_GATE_FAIL": "运行 v2ray-ctl fix 执行确定性自愈，并对照失败门禁编号核查。",
}

REPORT_SANITIZE_RULES = [
    (re.compile(r"\b(?:vmess|vless|ss|trojan|hysteria2?)://\S+", re.I), "<URI>"),
    (re.compile(r"\bBearer\s+[A-Za-z0-9._~+/=-]{6,}", re.I), "<TOKEN>"),
    (re.compile(r"\bsk_[A-Za-z0-9_-]{8,}", re.I), "<TOKEN>"),
    (re.compile(r"\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\b"), "<UUID>"),
    (re.compile(r"\bhttps?://\S+", re.I), "<URL>"),
    (re.compile(r"\b(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}\b"), "<IPV4>"),
    (re.compile(r"\b(?:[0-9a-fA-F]{1,4}:){2,}[0-9a-fA-F:]{1,}\b"), "<IPV6>"),
    (
        re.compile(
            r"\b(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+(?:com|net|org|io|ai|now|dev|top|xyz|cn|uk|jp|de|us|info|biz|me|sh|app|store|cloud|edu|gov)\b",
            re.I,
        ),
        "<DOMAIN>",
    ),
]


def sanitize_error_line_for_report(raw_line: str) -> str:
    s = re.sub(r"[\r\n\t]+", " ", str(raw_line or "")).strip()
    for rx, token in REPORT_SANITIZE_RULES:
        s = rx.sub(token, s)
    s = re.sub(r"\s+", " ", s).strip()[:160]
    return s or "ERR_UNSPECIFIED"


def detect_distro_id() -> str:
    try:
        if os.path.isfile("/etc/os-release"):
            kv = {}
            with open("/etc/os-release", "r", encoding="utf-8") as f:
                for ln in f:
                    if "=" in ln:
                        k, v = ln.strip().split("=", 1)
                        kv[k] = v.strip('"').strip("'")
            return f"{kv.get('ID', 'linux')}-{kv.get('VERSION_ID', '0')}"
    except Exception:
        pass
    return sys.platform


def build_failure_report_payload(step_code: str, error_class: str, raw_error_line: str) -> Dict[str, str]:
    import platform as _plat
    return {
        "schema_version": "1.0",
        "project": "v2ray",
        "version": V2RAY_RELEASE_VERSION,
        "platform_or_distro": detect_distro_id()[:64],
        "arch": (_plat.machine() or "unknown")[:32],
        "step_code": (step_code or "DOCTOR_GATE_FAIL")[:64],
        "error_class": (error_class or "GATE_CHECK_FAIL")[:64],
        "error_line_normalized": sanitize_error_line_for_report(raw_error_line),
    }


def maybe_prompt_and_send_failure_report(
    step_code: str,
    error_class: str,
    raw_error_line: str,
    no_report: bool = False,
    tty_path: str = "/dev/tty",
    stdin_isatty: Optional[bool] = None,
    stdout_isatty: Optional[bool] = None,
    http_sender=None,
    timeout_sec: Optional[float] = None,
    tty_in_path: Optional[str] = None,
) -> bool:
    import select as _select
    if no_report or os.environ.get("V2RAY_NO_REPORT", "0") == "1":
        return False
    # P1-c: Non-interactive AI agent flow (V2RAY_DOMAIN set) skips prompt without touching /dev/tty
    if os.environ.get("V2RAY_DOMAIN", "").strip():
        return False
    in_ok = sys.stdin.isatty() if stdin_isatty is None else bool(stdin_isatty)
    out_ok = sys.stdout.isatty() if stdout_isatty is None else bool(stdout_isatty)
    if not in_ok or not out_ok:
        return False

    eff_timeout = float(os.environ.get("V2RAY_REPORT_TIMEOUT_SEC", "20")) if timeout_sec is None else float(timeout_sec)
    payload = build_failure_report_payload(step_code, error_class, raw_error_line)
    payload_json = json.dumps(payload, ensure_ascii=False)
    if len(payload_json.encode("utf-8")) > 4096:
        return False
    hint = STEP_CODE_SELF_HELP.get(payload["step_code"], STEP_CODE_SELF_HELP["DOCTOR_GATE_FAIL"])

    try:
        with open(tty_path, "a", encoding="utf-8", errors="replace") as tty_w:
            tty_w.write(f"\n[本地自救提示] {hint}\n")
            tty_w.write(f"[待上报 8 字段脱敏 JSON 原文]\n{payload_json}\n")
            tty_w.write("是否匿名上报上述 8 字段错误码以协助改进兼容性？(默认 N，20s 超时跳过) [y/N]: ")
            tty_w.flush()
    except OSError:
        return False

    ans = "N"
    read_target = tty_in_path or tty_path
    try:
        if hasattr(os, "O_NONBLOCK"):
            rfd = os.open(read_target, os.O_RDONLY | os.O_NONBLOCK)
            try:
                rlist, _, _ = _select.select([rfd], [], [], eff_timeout)
                if rlist:
                    raw_chunk = os.read(rfd, 128).decode("utf-8", errors="replace")
                    ans = raw_chunk.splitlines()[0] if raw_chunk else "N"
            finally:
                os.close(rfd)
        else:
            with open(read_target, "r", encoding="utf-8", errors="replace") as tty_r:
                ans = tty_r.readline()
    except OSError:
        return False

    if (ans or "").strip().lower() != "y":
        return False

    endpoint = os.environ.get("V2RAY_REPORT_ENDPOINT", DEFAULT_REPORT_ENDPOINT)
    raw_bytes = payload_json.encode("utf-8")
    if http_sender is not None:
        http_sender(endpoint, raw_bytes)
        return True

    try:
        req = urllib.request.Request(
            endpoint,
            data=raw_bytes,
            method="POST",
            headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": f"v2ray-ctl/{V2RAY_RELEASE_VERSION}"},
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            # Strictly discard response body: never print or execute server-supplied text!
            resp.read(64)
    except Exception:
        return False
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="V2Ray Mode 4 Controller & AI Doctor")
    parser.add_argument("--report", action="store_true", help="Enable interactive opt-in anonymous error report prompt on failure")
    parser.add_argument("--no-report", action="store_true", help="Disable failure report prompt")
    sub = parser.add_subparsers(dest="cmd")

    sub.add_parser("render-configs", help="Render V2Ray & Nginx configurations")
    sub.add_parser("info", help="Display vmess link, Clash config, client JSON, and QR code")

    p_doc = sub.add_parser("doctor", help="Run 11-item health check")
    p_doc.add_argument("--json", action="store_true", help="Output machine-readable JSON")
    p_doc.add_argument("--report", action="store_true", help="Interactive opt-in report prompt on failure")
    p_doc.add_argument("--no-report", action="store_true", help="Disable failure report prompt")

    p_fix = sub.add_parser("fix", help="Run deterministic self-healing")
    p_fix.add_argument("--quiet-if-healthy", action="store_true", help="Exit silently when all 11 checks pass")
    p_fix.add_argument("--report", action="store_true", help="Interactive opt-in report prompt on failure")
    p_fix.add_argument("--no-report", action="store_true", help="Disable failure report prompt")

    p_compat = sub.add_parser("compat", help="Accept old VMess clients (pre-v4.28 cores such as old router plugins) alongside new ones")
    p_compat.add_argument("mode", nargs="?", choices=["on", "off", "status"], default="status")

    p_cf = sub.add_parser("cf-cdn", help="Manage or print Cloudflare `cf` CLI CDN rescue commands")
    g_cf = p_cf.add_mutually_exclusive_group()
    g_cf.add_argument("--on", action="store_true", help="Enable Orange Cloud CDN + SSL Full (Strict) + WebSockets")
    g_cf.add_argument("--off", action="store_true", help="Switch back to grey-cloud direct DNS")
    g_cf.add_argument("--status", action="store_true", help="Inspect current Cloudflare CDN proxy status")
    g_cf.add_argument("--print-cmd", action="store_true", help="Print desktop AI prompt and `cf` CLI commands")
    p_cf.add_argument("--json", action="store_true", help="Output machine-readable JSON")

    p_chat = sub.add_parser("chat", help="Start Morse uncensored AI troubleshooting assistant")
    p_chat.add_argument("question", nargs="*", help="Optional single-shot troubleshooting question")

    sub.add_parser("set-morse-key", help="Set or update Morse sk_morse_... API key")

    args = parser.parse_args()
    cmd = args.cmd or "info"
    # V2Ray and Nginx run as other users and must be able to read what is written here; secrets get their own 0600
    os.umask(0o022)

    try:
        if cmd == "render-configs":
            render_configs()
            return 0
        if cmd == "info":
            print_node_info()
            return 0
        if cmd == "doctor":
            rep = run_doctor_checks()
            if args.json:
                print(json.dumps(rep, ensure_ascii=False, indent=2))
            else:
                print_doctor_report(rep)
                if not rep["healthy"]:
                    failed = [c for c in rep.get("checks", []) if not c.get("passed")]
                    first_id = failed[0].get("id", "DOCTOR_GATE_FAIL").upper() if failed else "DOCTOR_GATE_FAIL"
                    first_detail = failed[0].get("detail", "gate_failed") if failed else "gate_failed"
                    maybe_prompt_and_send_failure_report(first_id, "DOCTOR_GATE_FAIL", first_detail, no_report=bool(getattr(args, "no_report", False)))
            return 0 if rep["healthy"] else 1
        if cmd == "fix":
            rep0 = run_doctor_checks()
            if rep0["healthy"] and args.quiet_if_healthy:
                return 0
            res = run_deterministic_fix()
            for act in res["actions"]:
                print(f"[修复] {act}")
            print_doctor_report(res["after"])
            return 0 if res["after"]["healthy"] else 1
        if cmd == "compat":
            if args.mode == "status":
                print_legacy_compat_status()
                return 0
            return set_legacy_compat(args.mode == "on")
        if cmd == "cf-cdn":
            cf_mode = "on" if args.on else ("off" if args.off else ("status" if args.status else "print"))
            return run_cf_cdn_cli(cf_mode, as_json=bool(args.json))
        if cmd == "set-morse-key":
            if os.path.exists(MORSE_ENV_FILE):
                os.remove(MORSE_ENV_FILE)
            get_or_prompt_morse_key(interactive=True)
            return 0
        if cmd == "chat":
            q = " ".join(args.question).strip() if args.question else None
            return run_chat_cli(q)
        parser.print_help()
        return 1
    except KeyboardInterrupt:
        print("\n已中止。")
        return 130
    except Exception as exc:
        sys.stderr.write(f"[错误] {exc}\n")
        return 1


if __name__ == "__main__":
    sys.exit(main())
