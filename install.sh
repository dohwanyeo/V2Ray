#!/usr/bin/env bash
# V2Ray Mode 4 One-Click Installer (VMess + WebSocket + TLS 1.3 + Real Website Camouflage + BBR + AI Auto-Repair)
# Supported OS: Ubuntu 20.04 / 22.04 / 24.04+, Debian 11 / 12 / 13+ (x86_64 & arm64)

set -euo pipefail

REPO_SLUG="${V2RAY_REPO_SLUG:-dohwanyeo/V2Ray}"
RAW_BASE="https://raw.githubusercontent.com/${REPO_SLUG}/main"

STATE_DIR="/etc/v2ray-mode4"
LIB_DIR="/usr/local/lib/v2ray-mode4"
CERT_DIR="${STATE_DIR}/certs"
CTL_BIN="/usr/local/bin/v2ray-ctl"
ACME_WEBROOT="/var/www/acme-challenge"

GREEN="\033[32m"
YELLOW="\033[33m"
RED="\033[31m"
CYAN="\033[36m"
PLAIN="\033[0m"

info()  { echo -e "${CYAN}[信息]${PLAIN} $*"; }
ok()    { echo -e "${GREEN}[完成]${PLAIN} $*"; }
warn()  { echo -e "${YELLOW}[提示]${PLAIN} $*"; }
fatal() { echo -e "${RED}[错误]${PLAIN} $*" >&2; exit 1; }

require_root_and_os() {
    if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
        fatal "请使用 root 权限运行本脚本 (先执行 sudo -i 再运行)。"
    fi
    if [[ ! -f /etc/os-release ]]; then
        fatal "无法识别当前 Linux 发行版，建议使用 Ubuntu 22.04/24.04 或 Debian 12。"
    fi
    # shellcheck disable=SC1091
    source /etc/os-release
    case "${ID:-}" in
        ubuntu|debian) ;;
        *) fatal "当前系统 (${ID:-unknown}) 不在官方支持列表中，请使用 Ubuntu 20.04+ 或 Debian 11+。" ;;
    esac
    ARCH="$(uname -m)"
    case "${ARCH}" in
        x86_64|amd64|aarch64|arm64) ;;
        *) fatal "不支持的 CPU 架构: ${ARCH} (仅支持 x86_64 与 arm64)。" ;;
    esac
}

enable_ntp_and_bbr() {
    info "正在校准系统 UTC 时钟并开启 BBR 内核加速..."
    timedatectl set-ntp true >/dev/null 2>&1 || true
    systemctl restart systemd-timesyncd >/dev/null 2>&1 || true

    cat >/etc/sysctl.d/99-v2ray-bbr.conf <<'EOF'
net.core.default_qdisc=fq
net.ipv4.tcp_congestion_control=bbr
EOF
    sysctl --system >/dev/null 2>&1 || true
}

install_base_packages() {
    info "正在安装基础依赖 (nginx / python3 / curl / openssl / qrencode / socat / cron)..."
    export DEBIAN_FRONTEND=noninteractive
    apt-get update -y -qq
    apt-get install -y -qq curl ca-certificates openssl nginx python3 qrencode socat cron xz-utils unzip
    systemctl enable cron >/dev/null 2>&1 || true
    systemctl start cron >/dev/null 2>&1 || true
}

deploy_helper_scripts() {
    mkdir -p "${LIB_DIR}" "${STATE_DIR}" "${CERT_DIR}" "${ACME_WEBROOT}"
    chmod 700 "${STATE_DIR}" "${CERT_DIR}"

    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd || echo "")"
    if [[ -n "${SCRIPT_DIR}" && -f "${SCRIPT_DIR}/scripts/domain_wizard.py" && -f "${SCRIPT_DIR}/scripts/v2ray_ctl.py" ]]; then
        cp -f "${SCRIPT_DIR}/scripts/domain_wizard.py" "${LIB_DIR}/domain_wizard.py"
        cp -f "${SCRIPT_DIR}/scripts/v2ray_ctl.py" "${LIB_DIR}/v2ray_ctl.py"
    else
        info "正在下载域名向导与自愈控制面组件..."
        curl -fsSL "${RAW_BASE}/scripts/domain_wizard.py" -o "${LIB_DIR}/domain_wizard.py"
        curl -fsSL "${RAW_BASE}/scripts/v2ray_ctl.py" -o "${LIB_DIR}/v2ray_ctl.py"
    fi
    chmod 755 "${LIB_DIR}/domain_wizard.py" "${LIB_DIR}/v2ray_ctl.py"

    cat >"${CTL_BIN}" <<'EOF'
#!/usr/bin/env bash
exec python3 /usr/local/lib/v2ray-mode4/v2ray_ctl.py "$@"
EOF
    chmod 755 "${CTL_BIN}"
}

install_v2ray_core() {
    if [[ -x /usr/local/bin/v2ray ]]; then
        info "检测到已安装 V2Ray 核心: $(/usr/local/bin/v2ray version | head -n 1)"
        return 0
    fi
    info "正在通过 v2fly 官方安装器部署最新 V2Ray v5 核心..."
    bash <(curl -fsSL https://raw.githubusercontent.com/v2fly/fhs-install-v2ray/master/install-release.sh)
    systemctl enable v2ray >/dev/null 2>&1 || true
}

install_acme_sh() {
    if [[ ! -x "${HOME}/.acme.sh/acme.sh" ]]; then
        info "正在安装 acme.sh 自动证书签发引擎..."
        curl -fsSL https://get.acme.sh | sh >/dev/null
    fi
    # Let's Encrypt rejects contact emails without a public suffix, so drop the ".local" placeholder saved by earlier releases
    if [[ -f "${HOME}/.acme.sh/account.conf" ]]; then
        sed -i "/^ACCOUNT_EMAIL='admin@.*\.local'\$/d" "${HOME}/.acme.sh/account.conf"
    fi
    "${HOME}/.acme.sh/acme.sh" --upgrade --auto-upgrade >/dev/null 2>&1 || true
    "${HOME}/.acme.sh/acme.sh" --set-default-ca --server letsencrypt >/dev/null 2>&1
}

issue_tls_certificate() {
    local domain="$1"
    local acme_mode="$2"
    local dns_plugin="$3"
    local acme_bin="${HOME}/.acme.sh/acme.sh"

    info "正在为域名 ${domain} 申请 Let's Encrypt ECC 真证书..."

    # Prepare minimal port-80 challenge block so webroot HTTP-01 works cleanly when port 80 is reachable
    rm -f /etc/nginx/sites-enabled/default /etc/nginx/conf.d/default.conf
    cat >/etc/nginx/conf.d/v2ray-acme-bootstrap.conf <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${domain};
    location ^~ /.well-known/acme-challenge/ {
        root ${ACME_WEBROOT};
    }
}
EOF
    systemctl restart nginx >/dev/null 2>&1 || true

    local issued=0
    if [[ "${acme_mode}" == "dns_desec" || "${acme_mode}" == "dns_cf" ]]; then
        if "${acme_bin}" --issue --dns "${dns_plugin}" -d "${domain}" --keylength ec-256 --force; then
            issued=1
        fi
    elif [[ "${acme_mode}" == "http_or_namesilo" ]]; then
        if "${acme_bin}" --issue -d "${domain}" --webroot "${ACME_WEBROOT}" --keylength ec-256 --force; then
            issued=1
        else
            warn "80 端口 HTTP 验证未通过，自动切换 NameSilo DNS 接口验证 (约需等待 10 分钟 DNS 刷新)..."
            if "${acme_bin}" --issue --dns dns_namesilo --dnssleep 600 -d "${domain}" --keylength ec-256 --force; then
                issued=1
            fi
        fi
    elif [[ "${acme_mode}" == "dns_namesilo" ]]; then
        info "正在通过 NameSilo DNS 接口验证签发证书 (等待权威 DNS 推送约 10 分钟)..."
        if "${acme_bin}" --issue --dns dns_namesilo --dnssleep 600 -d "${domain}" --keylength ec-256 --force; then
            issued=1
        fi
    else
        if "${acme_bin}" --issue -d "${domain}" --webroot "${ACME_WEBROOT}" --keylength ec-256 --force; then
            issued=1
        fi
    fi

    rm -f /etc/nginx/conf.d/v2ray-acme-bootstrap.conf
    if [[ "${issued}" -ne 1 ]]; then
        fatal "TLS 证书签发失败！请检查域名解析是否已生效，或 80 端口是否被云厂商安全组拦截。"
    fi

    "${acme_bin}" --install-cert -d "${domain}" --ecc \
        --fullchain-file "${CERT_DIR}/fullchain.pem" \
        --key-file "${CERT_DIR}/privkey.pem" \
        --reloadcmd "systemctl reload nginx >/dev/null 2>&1 || true"
    chmod 600 "${CERT_DIR}/privkey.pem"
    ok "TLS 真证书签发并部署完成 (已配置到期自动续签)。"
}

write_initial_state() {
    local domain="$1"
    local ext_port="$2"
    local custom_proxy="$3"
    local legacy_client="$4"

    python3 - "${domain}" "${ext_port}" "${custom_proxy}" "${legacy_client}" <<'PY'
import json, os, random, secrets, sys, uuid

domain = sys.argv[1]
ext_port = int(sys.argv[2])
custom_proxy = sys.argv[3].strip()
legacy_arg = sys.argv[4].strip().lower()

pool = [
    "https://arxiv.org/",
    "https://www.gutenberg.org/",
    "https://planetmath.org/",
    "https://openlibrary.org/",
]
path_prefixes = ["/papers/sync-", "/archive/stream-", "/catalog/feed-", "/notes/channel-"]

state_file = "/etc/v2ray-mode4/state.json"
existing = {}
if os.path.exists(state_file):
    try:
        existing = json.load(open(state_file, "r", encoding="utf-8"))
    except Exception:
        existing = {}

node_uuid = existing.get("uuid") or str(uuid.uuid4())
int_port = existing.get("internal_port") or random.randint(16000, 52000)
ws_path = existing.get("ws_path") or (random.choice(path_prefixes) + secrets.token_hex(5))
proxy_url = custom_proxy or existing.get("proxy_url") or random.choice(pool)
if legacy_arg:
    legacy_client = legacy_arg in ("1", "y", "yes", "on", "true")
else:
    legacy_client = existing.get("legacy_client_compat") is True

st = {
    "domain": domain,
    "external_port": ext_port,
    "internal_port": int(int_port),
    "uuid": node_uuid,
    "ws_path": ws_path,
    "proxy_url": proxy_url,
    "legacy_client_compat": legacy_client,
    "cert_path": "/etc/v2ray-mode4/certs/fullchain.pem",
    "key_path": "/etc/v2ray-mode4/certs/privkey.pem",
}
os.makedirs("/etc/v2ray-mode4", mode=0o700, exist_ok=True)
fd = os.open(state_file, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
with os.fdopen(fd, "w", encoding="utf-8") as f:
    json.dump(st, f, indent=2)
PY
}

setup_autoheal_timer() {
    cat >/etc/systemd/system/v2ray-autoheal.service <<'EOF'
[Unit]
Description=V2Ray Mode 4 Deterministic Self-Healing & Dynamic DNS Sync
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/local/bin/v2ray-ctl fix --quiet-if-healthy
EOF

    cat >/etc/systemd/system/v2ray-autoheal.timer <<'EOF'
[Unit]
Description=Run V2Ray Mode 4 Self-Healing Check Every 15 Minutes

[Timer]
OnBootSec=2min
OnUnitActiveSec=15min
Persistent=true

[Install]
WantedBy=timers.target
EOF

    systemctl daemon-reload
    systemctl enable --now v2ray-autoheal.timer >/dev/null 2>&1
}

open_firewall_ports() {
    local ext_port="$1"
    if command -v ufw >/dev/null 2>&1; then
        if ufw status 2>/dev/null | grep -q "Status: active"; then
            ufw allow 80/tcp >/dev/null 2>&1 || true
            ufw allow "${ext_port}/tcp" >/dev/null 2>&1 || true
        fi
    fi
}

run_full_install() {
    local ext_port="${V2RAY_PORT:-443}"
    local custom_proxy="${V2RAY_PROXY_URL:-}"
    local pre_domain="${V2RAY_DOMAIN:-}"
    local use_cf_cli="${V2RAY_CF_CLI:-0}"
    local legacy_client="${V2RAY_LEGACY_CLIENT:-}"

    require_root_and_os
    enable_ntp_and_bbr
    install_base_packages
    deploy_helper_scripts
    install_v2ray_core
    install_acme_sh

    if [[ -z "${pre_domain}" && -e /dev/tty ]]; then
        echo ""
        read -r -p "请输入对外 HTTPS 端口 [直接回车默认 443，如需非标端口可填如 8443/55555]: " input_port </dev/tty || true
        if [[ -n "${input_port:-}" ]]; then
            ext_port="${input_port}"
        fi
        if [[ -z "${legacy_client}" ]]; then
            read -r -p "要给老路由器插件或多年没更新的客户端用吗？(例如梅林老版科学上网，新旧客户端可同时用) [y/N]: " legacy_client </dev/tty || true
        fi
    fi

    local wiz_env="${STATE_DIR}/wizard.env"
    if [[ -n "${pre_domain}" ]]; then
        local cf_args=()
        if [[ "${use_cf_cli}" == "1" ]]; then
            cf_args+=(--cf-cli)
        fi
        if [[ -n "${CF_API_TOKEN:-}" ]]; then
            cf_args+=(--cf-token "${CF_API_TOKEN}")
        fi
        python3 "${LIB_DIR}/domain_wizard.py" wizard --domain "${pre_domain}" "${cf_args[@]}" --out-env "${wiz_env}"
    elif [[ -e /dev/tty ]]; then
        python3 "${LIB_DIR}/domain_wizard.py" wizard --out-env "${wiz_env}" </dev/tty
    else
        python3 "${LIB_DIR}/domain_wizard.py" wizard --out-env "${wiz_env}"
    fi

    local DOMAIN=""
    local ACME_MODE=""
    local ACME_DNS_PLUGIN=""
    # shellcheck disable=SC1090
    source "${wiz_env}"
    rm -f "${wiz_env}"
    [[ -n "${DOMAIN}" ]] || fatal "域名向导未返回有效域名，安装已中止。"

    open_firewall_ports "${ext_port}"
    issue_tls_certificate "${DOMAIN}" "${ACME_MODE}" "${ACME_DNS_PLUGIN}"
    write_initial_state "${DOMAIN}" "${ext_port}" "${custom_proxy}" "${legacy_client:-}"

    "${CTL_BIN}" render-configs
    systemctl restart v2ray
    nginx -t
    systemctl enable --now nginx >/dev/null 2>&1
    systemctl restart nginx
    setup_autoheal_timer

    ok "V2Ray 模式 4 部署完成！正在运行首次 11 项全链路验收..."
    "${CTL_BIN}" doctor || true
    "${CTL_BIN}" info

    if [[ -n "${MORSE_API_KEY:-}" ]]; then
        python3 - "${MORSE_API_KEY}" <<'PY'
import json, os, sys
k = sys.argv[1].strip()
if k.startswith("sk_morse_"):
    p = "/etc/v2ray-mode4/morse.json"
    fd = os.open(p, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump({"api_key": k}, f)
PY
    elif [[ -z "${pre_domain}" && -e /dev/tty ]]; then
        read -r -p "是否现在配置 Morse 美国零留存无审计 AI 排障密钥 (回车跳过，后续随时跑 v2ray-ctl chat 配置)？[y/N]: " cfg_ai </dev/tty || true
        if [[ "${cfg_ai:-}" =~ ^[Yy]$ ]]; then
            "${CTL_BIN}" set-morse-key </dev/tty || true
        fi
    fi
}

run_uninstall() {
    require_root_and_os
    if [[ -e /dev/tty ]]; then
        read -r -p "确认卸载 V2Ray 模式 4 配置与定时自愈组件？[y/N]: " confirm </dev/tty || true
        [[ "${confirm:-}" =~ ^[Yy]$ ]] || { info "已取消卸载。"; exit 0; }
    fi
    systemctl disable --now v2ray-autoheal.timer >/dev/null 2>&1 || true
    systemctl stop v2ray >/dev/null 2>&1 || true
    rm -f /etc/systemd/system/v2ray-autoheal.service /etc/systemd/system/v2ray-autoheal.timer
    rm -f /etc/nginx/conf.d/v2ray-mode4.conf /etc/systemd/system/v2ray.service.d/20-legacy-client.conf "${CTL_BIN}"
    rm -rf "${LIB_DIR}" "${STATE_DIR}"
    systemctl daemon-reload >/dev/null 2>&1 || true
    systemctl reload nginx >/dev/null 2>&1 || true
    ok "已卸载 V2Ray 模式 4 配置与自愈服务。"
}

show_menu() {
    echo ""
    echo "============================================================"
    echo "  V2Ray 模式 4 一键部署与自愈管理 (VMess + WS + TLS 1.3 + 真站伪装)"
    echo "============================================================"
    echo "  1) 全新安装 / 重新配置域名与伪装节点"
    echo "  2) 运行 11 项全链路体检 (v2ray-ctl doctor)"
    echo "  3) 免 AI 一键自动修复异常 (v2ray-ctl fix)"
    echo "  4) 启动美国零留存无审计 AI 中文排障助手 (v2ray-ctl chat)"
    echo "  5) 查看节点 vmess 链接、Clash 配置与二维码 (v2ray-ctl info)"
    echo "  6) 卸载节点与配置"
    echo "  0) 退出"
    echo "============================================================"
    read -r -p "请输入序号 [0-6，默认 1]: " num </dev/tty || num="1"
    case "${num:-1}" in
        1) run_full_install ;;
        2) "${CTL_BIN}" doctor ;;
        3) "${CTL_BIN}" fix ;;
        4) "${CTL_BIN}" chat </dev/tty ;;
        5) "${CTL_BIN}" info ;;
        6) run_uninstall ;;
        0) exit 0 ;;
        *) fatal "无效序号: ${num}" ;;
    esac
}

main() {
    case "${1:-}" in
        --install)   run_full_install ;;
        --domain)
            [[ -n "${2:-}" ]] || fatal "--domain 参数后需填写域名 (例如 --domain docs.example.com)。"
            export V2RAY_DOMAIN="${2}"
            run_full_install
            ;;
        --doctor)    exec "${CTL_BIN}" doctor ;;
        --fix)       exec "${CTL_BIN}" fix ;;
        --cf-cdn)    shift; exec "${CTL_BIN}" cf-cdn "$@" ;;
        --chat)      shift; exec "${CTL_BIN}" chat "$@" ;;
        --info)      exec "${CTL_BIN}" info ;;
        --uninstall) run_uninstall ;;
        "")
            if [[ -z "${V2RAY_DOMAIN:-}" && -f "${STATE_DIR}/state.json" && -x "${CTL_BIN}" && -e /dev/tty ]]; then
                show_menu
            else
                run_full_install
            fi
            ;;
        *)
            echo "用法: $0 [--install | --domain <fqdn> | --doctor | --fix | --cf-cdn [--on|--off|--status|--print-cmd] | --chat | --info | --uninstall]"
            exit 1
            ;;
    esac
}

main "$@"
