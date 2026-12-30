export type Lang = "zh" | "en";

export interface SpecCitation {
  anchor: string;
  href: string;
  context: string;
}

export interface SpecSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  code?: { label: string; lang: string; content: string };
  callout?: { tone: "info" | "warn" | "success"; title: string; body: string };
  citations?: SpecCitation[];
}

export interface SpecDoc {
  slug: string; // "" for root index, or "cli-reference" | "sni-probe-defense" | "acme-dns01-spec"
  lang: Lang;
  specId: string;
  groupLabel: string;
  navTitle: string;
  seoTitle: string;
  h1: string;
  description: string;
  updatedAt: string;
  readingTime: string;
  keywords: string[];
  sections: SpecSection[];
}

export const SPEC_ORIGIN = "https://dohwanyeo.github.io";
export const BASE_PATH = "/V2Ray";
export const MAIN_SITE_ORIGIN = "https://v2ray.now";
export const REPO_URL = "https://github.com/dohwanyeo/V2Ray";
export const RELEASE_TAG = "v1.4.0";
export const NAMESILO_URL = "https://www.namesilo.com/?rid=041c026wk";
export const NAMESILO_COUPON = "NSCHINA";
export const MORSE_URL = "https://trymorse.ai/r/7umqje95";
export const INDEXNOW_KEY = "8f4b2e91c7d04a63b5e19204c8a7d3f6";

export const MIGRATED_USER_SLUGS: {
  slug: string;
  zhAnchor: string;
  enAnchor: string;
  zhSummary: string;
  enSummary: string;
}[] = [
  {
    slug: "v2rayn-windows",
    zhAnchor: "v2rayN Windows 客户端下载与分流配置教程",
    enAnchor: "v2rayN Windows Client Download & Split-Tunneling Guide",
    zhSummary: "桌面端扫码导入、TUN 虚拟网卡接管与绕过大陆路由表设置。",
    enSummary: "QR import, TUN virtual adapter routing, and real-delay benchmarking on Windows 10/11.",
  },
  {
    slug: "v2rayng-android",
    zhAnchor: "v2rayNG Android 官方 APK 安装与移动端调优指南",
    enAnchor: "v2rayNG Android APK Setup & Mobile Battery Optimization",
    zhSummary: "架构包选择、相机扫码订阅与分应用代理名单配置。",
    enSummary: "ARM64 APK selection, QR camera onboarding, and per-app VPN split routing.",
  },
  {
    slug: "v2ray-ios-mac",
    zhAnchor: "V2Ray iOS Shadowrocket 小火箭与 macOS 客户端指南",
    enAnchor: "V2Ray iOS Shadowrocket & macOS Apple Silicon Setup",
    zhSummary: "外区 Apple ID 准备、WebSocket TLS 1.3 参数校验与 Mac 原生客户端配置。",
    enSummary: "iPhone/iPad Shadowrocket QR scanning and native Apple Silicon macOS clients.",
  },
  {
    slug: "v2ray-linux-openwrt",
    zhAnchor: "Linux 终端与 OpenWrt 软路由透明网关配置手册",
    enAnchor: "V2Ray Linux CLI & OpenWrt Transparent Router Gateway",
    zhSummary: "systemd 守护进程连接、PassWall / SSR Plus 局域网无感接管与 DNS 防泄漏。",
    enSummary: "Linux desktop systemd client setup and OpenWrt LAN-wide transparent proxy routing.",
  },
  {
    slug: "v2ray-config",
    zhAnchor: "V2Ray VMess+WebSocket+Nginx TLS 1.3 生产配置模板",
    enAnchor: "V2Ray VMess + WebSocket + Nginx TLS 1.3 Production Config",
    zhSummary: "完整服务端 config.json、客户端出站模板与 Nginx 反代块注释。",
    enSummary: "Annotated server config.json, client outbound JSON, and Nginx TLS 1.3 vhost blocks.",
  },
  {
    slug: "free-v2ray-server",
    zhAnchor: "免费域名申请、$1 独立域名与零成本 VPS 自建指南",
    enAnchor: "Free V2Ray Server Setup with $0 deSEC & $1 Independent Domains",
    zhSummary: "Oracle Cloud 永久免费云主机配合德国基金会域名或 $1 顶级域名的完整实操。",
    enSummary: "Combine free-tier cloud instances with $0 deSEC or $1 NameSilo domains and ECC TLS.",
  },
  {
    slug: "v2ray-troubleshooting",
    zhAnchor: "V2Ray 连不上网与 400/502 报错 11 项速查手册",
    enAnchor: "V2Ray Connection Troubleshooting & 11-Gate Repair Guide",
    zhSummary: "覆盖 AEAD 60 秒时钟漂移、云安全组端口未放行与证书续签故障修复。",
    enSummary: "Diagnose AEAD 60s clock skew, cloud firewall blocks, and WebSocket 502 errors.",
  },
];

export const LEGACY_V120_REDIRECTS: { oldSlug: string; newSlug: string }[] = [
  { oldSlug: "vmess-ws-tls-camouflage", newSlug: "v2ray-config" },
  { oldSlug: "domain-and-ssl-setup", newSlug: "free-v2ray-server" },
  { oldSlug: "clients-v2rayng-v2rayn-shadowrocket", newSlug: "v2rayn-windows" },
  { oldSlug: "self-healing-and-ai-doctor", newSlug: "v2ray-troubleshooting" },
];

export function specHref(lang: Lang, slug: string): string {
  const prefix = lang === "zh" ? `${BASE_PATH}` : `${BASE_PATH}/en`;
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export function mainSiteGuideUrl(lang: Lang, slug?: string): string {
  const prefix = lang === "zh" ? MAIN_SITE_ORIGIN : `${MAIN_SITE_ORIGIN}/en`;
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export const SPEC_DOCS: SpecDoc[] = [
  // ==================== 00: ARCHITECTURE WHITEPAPER (ZH) ====================
  {
    slug: "",
    lang: "zh",
    specId: "SPEC-00",
    groupLabel: "架构与工程规范",
    navTitle: "Mode 4 架构总览与不变量",
    seoTitle: "V2Ray Mode 4 开源防探测架构规范与协议白皮书",
    h1: "V2Ray Mode 4 开源防探测架构规范与工程不变量白皮书",
    description:
      "面向系统架构师与 Linux 运维工程师的 V2Ray Mode 4 技术白皮书：定义 Nginx TLS 1.3 前置分流状态机、127.0.0.1 内环隔离契约与 11 项确定性验收不变量。",
    updatedAt: "2026-12-16",
    readingTime: "8 分钟技术规范",
    keywords: [
      "v2ray mode 4 架构规范",
      "vmess aead websocket tls 1.3 协议",
      "v2ray linux 文件系统契约",
      "v2ray 11项确定性门控",
      "nginx 内环反代隔离",
    ],
    sections: [
      {
        id: "scope-and-separation",
        heading: "文档职责边界与生产安装包入口",
        paragraphs: [
          "本站点（dohwanyeo.github.io/V2Ray）是 dohwanyeo/V2Ray 开源仓库的底层协议规范与命令行接口参考门户，专门记录服务端网络拓扑、TLS 握手状态机、ACME 自动签发状态转换及 v2ray-ctl 遥测数据结构。",
          "如果你需要在 Ubuntu 20.04+ 或 Debian 11+ 云服务器上直接执行一键安装脚本，或者查阅 Windows、Android、iOS、macOS 与 OpenWrt 客户端的图文接入步骤，请直接前往生产主站 v2ray.now 获取短链安装源与全平台终端文档。",
        ],
        code: {
          label: "GitHub 源码克隆与审计安装 (Ubuntu / Debian root)",
          lang: "bash",
          content: `git clone https://github.com/dohwanyeo/V2Ray.git && cd V2Ray && sudo bash install.sh`,
        },
        citations: [
          {
            anchor: "V2Ray Mode 4 开源部署与客户端配置文档 (v2ray.now)",
            href: "https://v2ray.now/",
            context: "社区配置文档站：提供端口自定义参数、Cloudflare cf CLI 指南与 5 步部署清单（零二进制托管）。",
          },
          {
            anchor: "VMess + WebSocket + Nginx TLS 1.3 标准配置模板",
            href: "https://v2ray.now/v2ray-config/",
            context: "主站配置页：可直接复制的服务端 config.json 与客户端 JSON 出站示例。",
          },
        ],
      },
      {
        id: "topology-contract",
        heading: "四层物理与逻辑拓扑隔离契约",
        paragraphs: [
          "为什么大量个人运维脚本在上线两周内就会遭遇 TCP 443 端口阻断？当代理核心进程直接绑定公网网卡 0.0.0.0 时，任何无 SNI 的全网端口普查请求都能直接读取到异常 TLS 证书或特定协议握手包。",
          "Mode 4 规范强制执行公网边缘与代理守护进程的完全解耦。公网 TCP 80 与 443 端口由系统级 Nginx 独占监听，V2Ray 进程仅允许绑定 127.0.0.1 随机高端口（区间 20000 至 55000），外部数据包必须先通过 Nginx 的 SNI 主机名校验与 HTTP Upgrade 路径匹配才能抵达内环。",
        ],
        table: {
          headers: ["处理层级", "监听绑定地址", "协议与密码学套件", "未授权流量处置策略"],
          rows: [
            ["L1 内核传输层", "0.0.0.0:80 / 0.0.0.0:443", "TCP BBR + fq 队列调度", "SYN 正常建连，避免主动丢包暴露防火墙特征"],
            ["L2 TLS 握手分类层", "Nginx default_server :443", "ssl_reject_handshake on", "无匹配 SNI 或直连纯 IP 时首包返回 TLS Alert"],
            ["L3 应用层真站伪装", "Nginx server_name 专属域", "TLS 1.3 ECC P-256 + HTTP/2", "根路径及普通路径实时反代海外开放获取学术站点"],
            ["L4 内环隧道转发层", "127.0.0.1:<随机高端口>", "WebSocket 101 + VMess AEAD", "非 Upgrade 请求返回标准 Nginx 404 HTML"],
          ],
        },
      },
      {
        id: "deterministic-invariants",
        heading: "11 项确定性运行不变量定义",
        paragraphs: [
          "任何一次新机初始化、配置变更或后台定时自愈，都必须通过全部 11 项正交门控核验才算收敛。任意单项残差不为零时，控制器会返回非零退出码并定位具体失效层级：",
        ],
        table: {
          headers: ["门控编号", "遥测键名 (JSON Key)", "形式化通过判定条件", "自动修复动作 (v2ray-ctl fix)"],
          rows: [
            ["G01", "utc_clock_sync", "本机 UTC 与权威 HTTP Date 绝对偏差 < 60 秒", "拉起 chrony / systemd-timesyncd 强制步进校时"],
            ["G02", "tcp_bbr_congestion", "net.ipv4.tcp_congestion_control 等于 bbr", "写入 /etc/sysctl.d/99-v2ray-bbr.conf 并即时加载"],
            ["G03", "dns_ipv4_alignment", "权威 DNS A 记录等于本机公网 IPv4 或处于 Cloudflare 橙云 Anycast 代理段", "调用已托管的 NameSilo / deSEC / cf CLI / CF API 覆写源站 IP 并保留橙云代理状态"],
            ["G04", "tls_ecc_certificate", "ECC P-256 证书链完整且剩余有效期 > 15 天", "触发 acme.sh 续签并平滑重载 Nginx"],
            ["G05", "v2ray_loopback_proc", "v2ray systemd 服务 active 且仅监听 127.0.0.1", "修正监听地址并重启 v2ray.service"],
            ["G06", "nginx_config_syntax", "nginx -t 零错误且占用公网 80/443 套接字", "回滚损坏片段并重启 nginx.service"],
            ["G07", "bare_ip_sni_reject", "无 SNI 握手 IP:443 在 ServerHello 前中断", "重建 00-default-reject.conf 握手拒绝块"],
            ["G08", "academic_camouflage", "访问 https://域名/ 返回真实学术站 HTTP 200", "切换健康学术源上游并刷新反代缓存头"],
            ["G09", "ws_path_probe_guard", "普通 GET 请求访问秘密路径返回 HTTP 404", "修复 location 块内 Upgrade 条件拦截指令"],
            ["G10", "websocket_upgrade", "带合法 WebSocket 头握手返回 HTTP 101", "对齐 Nginx proxy_pass 端口与 V2Ray inbound"],
            ["G11", "systemd_autoheal", "v2ray-autoheal.timer 处于 active (waiting)", "重新 enable --now 守护定时器"],
          ],
        },
      },
      {
        id: "filesystem-layout",
        heading: "Linux 主机文件系统与权限隔离布局",
        paragraphs: [
          "为保证审计透明与一键干净卸载，部署栈绝不污染系统全局动态库，所有状态文件与凭据严格限制在 root:root 0600 权限下：",
        ],
        code: {
          label: "标准主机目录与权限契约",
          lang: "text",
          content: `/usr/local/bin/v2ray-ctl                 # 0755 CLI 总控程序 (status/doctor/fix/qr/chat)
/etc/v2ray/config.json                   # 0600 V2Ray 127.0.0.1 内环服务端配置
/etc/v2ray/mode4-state.env               # 0600 域名、随机端口与 DNS API 续签状态 (仅本机保留)
/etc/nginx/conf.d/00-reject-ip.conf      # 0644 纯 IP default_server ssl_reject_handshake
/etc/nginx/conf.d/10-v2ray-mode4.conf    # 0644 专属域名 TLS 1.3 + 学术站反代 + WS 路由
/etc/ssl/v2ray/fullchain.pem             # 0644 Let's Encrypt ECC P-256 公钥证书链
/etc/ssl/v2ray/privkey.pem               # 0600 ECC P-256 私钥
/etc/systemd/system/v2ray-autoheal.timer # 0644 每 15 分钟自愈与动态 IP 对账定时器`,
        },
      },
      {
        id: "ecosystem-directory",
        heading: "全平台终端接入指南索引 (主站 v2ray.now)",
        paragraphs: [
          "服务端跑通 11/11 确定性门控后，各操作系统客户端的分流规则、虚拟网卡模式与故障排查文档统一维护在主站 v2ray.now：",
        ],
        citations: MIGRATED_USER_SLUGS.map((item) => ({
          anchor: item.zhAnchor,
          href: `https://v2ray.now/${item.slug}/`,
          context: item.zhSummary,
        })),
      },
    ],
  },

  // ==================== 01: CLI REFERENCE (ZH) ====================
  {
    slug: "cli-reference",
    lang: "zh",
    specId: "SPEC-01",
    groupLabel: "命令行与遥测接口",
    navTitle: "v2ray-ctl CLI 与 JSON 字典",
    seoTitle: "v2ray-ctl CLI 运维命令参考与 JSON 规范",
    h1: "v2ray-ctl CLI 运维命令参考、退出码与 11 项 JSON 遥测字典",
    description:
      "完整定义 v2ray-ctl 命令行工具的子命令参数、POSIX 退出状态码、doctor --json 结构化遥测字段以及本机正则脱敏后的零留存 AI 诊断协议。",
    updatedAt: "2026-12-16",
    readingTime: "9 分钟接口手册",
    keywords: [
      "v2ray-ctl 命令参考",
      "v2ray doctor json schema",
      "v2ray 自动化巡检脚本",
      "v2ray systemd 自愈命令",
      "v2ray 脱敏日志诊断",
    ],
    sections: [
      {
        id: "subcommand-matrix",
        heading: "子命令语法与 POSIX 退出状态码契约",
        paragraphs: [
          "安装脚本执行完毕后，会在 /usr/local/bin/v2ray-ctl 注册幂等运维入口。所有子命令均设计为既支持人类交互终端彩色输出，也支持 CI/CD 或远程运维脚本通过标准退出码判读状态：",
        ],
        table: {
          headers: ["命令调用语法", "读写属性", "成功退出码", "失败退出码与语义"],
          rows: [
            ["v2ray-ctl status", "只读探活", "0 (核心服务在线)", "3 (Nginx 或 V2Ray systemd 单元停止)"],
            ["v2ray-ctl doctor", "只读全检", "0 (11/11 全部通过)", "10 (至少 1 项门控未通过，终端列出修复项)"],
            ["v2ray-ctl doctor --json", "只读机器输出", "0 (status=healthy)", "10 (status=degraded，stdout 输出标准 JSON)"],
            ["v2ray-ctl fix", "幂等写修复", "0 (修复后复测 11/11)", "20 (外部物理阻断，如云厂商安全组未放行 443)"],
            ["v2ray-ctl compat on|off", "新旧客户端兼容开关", "0 (已切换且 11 项全过)", "1 (已切换但体检有异常项，或配置校验失败并已还原)"],
            ["v2ray-ctl cf-cdn --on", "Cloudflare 橙云复活", "0 (开启 Proxied + SSL Full Strict + WS)", "1 (本地无 cf CLI 会话时自动打印桌面 AI 一句话复活指令)"],
            ["v2ray-ctl cf-cdn --off", "切回灰云直连", "0 (恢复灰云 DNS-only 直连 BBR)", "1 (输出本地 cf CLI 切换指令)"],
            ["v2ray-ctl qr", "只读凭据展示", "0 (渲染 ANSI 二维码)", "2 (未找到 /etc/v2ray/mode4-state.env)"],
            ["v2ray-ctl url", "只读链接输出", "0 (输出 vmess:// 串)", "2 (状态文件缺失或未初始化)"],
            ["v2ray-ctl renew-dns", "幂等 DNS 同步", "0 (公网 IP 与解析对齐)", "15 (DNS API 令牌失效或网络不可达)"],
            ["v2ray-ctl chat", "脱敏交互排障", "0 (正常退出会话)", "1 (未配置推理密钥或用户主动中断)"],
          ],
        },
        citations: [
          {
            anchor: "V2Ray 连不上网与 11 项报错现场排障指南",
            href: "https://v2ray.now/v2ray-troubleshooting/",
            context: "针对真实用户常见的端口不通、时钟偏移 60 秒断流与 502 Bad Gateway 给出逐步操作指南。",
          },
        ],
      },
      {
        id: "json-telemetry-schema",
        heading: "doctor --json 结构化遥测输出字典",
        paragraphs: [
          "当运维脚本或自动化监控调用 v2ray-ctl doctor --json 时，程序不会输出任何 ANSI 颜色转义符，并自动将敏感字段（UUID、WebSocket 秘密路径与 DNS API Key）替换为掩码或布尔存在位：",
        ],
        code: {
          label: "v2ray-ctl doctor --json 标准输出实例",
          lang: "json",
          content: `{
  "schema_version": "1.3.0",
  "checked_at_utc": "2026-12-11T18:30:00Z",
  "status": "healthy",
  "summary": {
    "gates_total": 11,
    "gates_passed": 11,
    "gates_failed": 0,
    "clock_drift_seconds": 0.4,
    "cert_days_remaining": 78,
    "bare_ip_sni_leak_bytes": 0
  },
  "network": {
    "egress_ipv4": "203.0.113.42",
    "dns_a_record": "203.0.113.42",
    "public_port": 443,
    "loopback_port": 38419,
    "bbr_enabled": true
  },
  "gates": [
    { "id": "01", "key": "utc_clock_sync", "pass": true, "detail": "drift=0.4s (<60s)" },
    { "id": "07", "key": "bare_ip_sni_reject", "pass": true, "detail": "tls_alert=handshake_failure" },
    { "id": "10", "key": "websocket_upgrade", "pass": true, "detail": "http_status=101" }
  ]
}`,
        },
      },
      {
        id: "redaction-and-morse-ai",
        heading: "本机正则脱敏管道与零留存 AI 检修协议",
        paragraphs: [
          "为什么绝不能把未清洗的 /etc/v2ray/config.json 或 journalctl 日志直接发往需要实名手机认证的境内推理接口？一方面常规审查模型遇到代理配置关键字会直接拒答，另一方面明文日志包含你的真实域名、UUID 与云主机公网 IP。",
          "v2ray-ctl chat 在发起 HTTPS 请求前，会先在本地执行四道确定性正则擦除：将所有 UUIDv4 替换为 <REDACTED_UUID>、将私有域名替换为 <REDACTED_DOMAIN>、将公网 IPv4 掩码为 <REDACTED_IPV4>、将秘密路径替换为 /<REDACTED_WS_PATH>，随后仅将脱敏后的门控残差发送至架设在美国 AWS 上的无审查零日志接口 Morse API（注册即送免费排障额度：https://trymorse.ai/r/7umqje95 ）。",
        ],
        code: {
          label: "本机出站前敏感凭据擦除规则 (Python / Sed 等价逻辑)",
          lang: "python",
          content: `import re

def redact_telemetry(raw: str, domain: str, ipv4: str, ws_path: str) -> str:
    out = raw.replace(domain, "<REDACTED_DOMAIN>").replace(ipv4, "<REDACTED_IPV4>")
    out = out.replace(ws_path, "/<REDACTED_WS_PATH>")
    out = re.sub(r"[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}", "<REDACTED_UUID>", out)
    out = re.sub(r"(?i)(token|key|secret|password)\\s*[:=]\\s*\\S+", r"\\1=<REDACTED_SECRET>", out)
    return out`,
        },
        callout: {
          tone: "info",
          title: "白名单执行边界与复测门控",
          body: "AI 诊断会话严禁直接下发任意 root shell 命令，仅允许调用只读探针与幂等修复入口 v2ray-ctl fix，且每次修复后必须重新跑满 11/11 门控复测。",
        },
        citations: [
          {
            anchor: "在 GitHub 克隆部署带 v2ray-ctl 控制器的服务端",
            href: "https://github.com/dohwanyeo/V2Ray",
            context: "克隆 github.com/dohwanyeo/V2Ray 并执行 install.sh 后即可使用全部 v2ray-ctl 子命令。",
          },
        ],
      },
    ],
  },

  // ==================== 02: SNI PROBE DEFENSE (ZH) ====================
  {
    slug: "sni-probe-defense",
    lang: "zh",
    specId: "SPEC-02",
    groupLabel: "密码学与防探测协议",
    navTitle: "TLS SNI 防主动探测分析",
    seoTitle: "Nginx ssl_reject_handshake 防探测分析",
    h1: "主动端口扫描与 TLS SNI 证书泄露防御：Nginx ssl_reject_handshake 协议级拆解",
    description:
      "从数据包握手层面拆解全网 IPv4 扫描器与主动探测系统的识别机制，对比裸奔纯 IP、自签证书与 Nginx ssl_reject_handshake 真站反代架构的抗封锁表现。",
    updatedAt: "2026-12-16",
    readingTime: "10 分钟协议分析",
    keywords: [
      "nginx ssl_reject_handshake v2ray",
      "tls sni 证书防泄露",
      "v2ray 防主动探测原理",
      "gfw 主动探测 握手拒绝",
      "v2ray 真站反代伪装",
    ],
    sections: [
      {
        id: "active-probe-threat-model",
        heading: "全网 IPv4:443 普查与证书 SAN 反向泄露模型",
        paragraphs: [
          "许多运维者误以为只要套上 TLS 加密，中间网络设备就看不出代理特征。可如果攻击者或全网扫描器（如 ZMap、Masscan、Censys 以及自动化主动回连探针）直接向你的 VPS 公网 IPv4:443 发送一个不带 SNI（Server Name Indication）扩展的 TLS ClientHello 握手包，会发生什么？",
          "在传统单 server 块 Nginx 或面板默认配置下，服务端会在 ServerHello 之后的 Certificate 报文中，把你申请的域名证书原原本本回传给扫描器。扫描器只需解析证书里的 Subject Alternative Name (SAN) 字段，就能在 50 毫秒内拿到你的真实隐藏域名，紧接着对该域名发起 HTTP 路径枚举与特征识别。",
        ],
        table: {
          headers: ["部署形态", "直扫纯 IP:443 握手响应", "访问 https://域名/ 表现", "长期抗封锁评级"],
          rows: [
            ["纯 IP 裸跑 VMess / SS", "暴露非标准协议超时或异常字节流", "无域名，流量与单 IP 强绑定", "极危 (数天内封端口或封 IP)"],
            ["纯 IP + 自签假证书 TLS", "直接返回不可信自签证书指纹", "浏览器红字告警，特征极度明显", "高危 (极易被指纹聚类识别)"],
            ["共用脚本作者提供的公共域名", "可能被邻居滥用牵连整域拉黑", "同一二级域下成百上千异常节点", "中危 (一人被举报全员连坐)"],
            ["Mode 4 独享域 + ssl_reject_handshake", "首包返回 handshake_failure，0 证书泄露", "动态返回真实海外开放学术站点 HTML", "生产级稳健 (实测多年零封禁)"],
          ],
        },
      },
      {
        id: "nginx-state-machine",
        heading: "Nginx 1.19.4+ ssl_reject_handshake 边缘分流实现",
        paragraphs: [
          "自 Nginx 1.19.4（配合 OpenSSL 1.1.1+）起，引入了原生指令 ssl_reject_handshake on。我们在 default_server 监听块中启用该指令后，任何未携带精确匹配域名 SNI 的 TLS ClientHello 都会在密码学套件协商前被立即终止，连半个字节的公钥证书都不会发出：",
        ],
        code: {
          label: "/etc/nginx/conf.d/00-reject-ip.conf 与 10-v2ray-mode4.conf 核心片段",
          lang: "nginx",
          content: `# 1. 拦截所有直扫纯 IP:443 与未知 Host/SNI 试探 (0 字节证书泄露)
server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
}

# 2. 仅当客户端精确携带私有域名 SNI 时才进入 TLS 1.3 正常握手
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name node.your-private-domain.example;

    ssl_certificate     /etc/ssl/v2ray/fullchain.pem;
    ssl_certificate_key /etc/ssl/v2ray/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # 普通浏览器或审查探针访问：动态反代海外真实开放获取学术站
    location / {
        proxy_pass https://export.arxiv.org;
        proxy_ssl_server_name on;
        proxy_set_header Host export.arxiv.org;
        proxy_hide_header Strict-Transport-Security;
    }

    # 秘密路径守卫：非 WebSocket Upgrade 试探一律返回标准 404
    location = /api/v3/telemetry-sync-9c4e {
        if ($http_upgrade != "websocket") {
            return 404;
        }
        proxy_pass http://127.0.0.1:38419;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header X-Real-IP $remote_addr;
    }
}`,
        },
        citations: [
          {
            anchor: "获取完整 V2Ray 服务端与客户端 config.json 生产模板",
            href: "https://v2ray.now/v2ray-config/",
            context: "主站提供与上述 Nginx 配置一一对齐的 VMess AEAD JSON 模板与字段详解。",
          },
          {
            anchor: "Linux 桌面与 OpenWrt 软路由透明网关对接指南",
            href: "https://v2ray.now/v2ray-linux-openwrt/",
            context: "将 Mode 4 伪装服务端接入家庭 OpenWrt 路由器，实现全屋设备局域网透明加速。",
          },
        ],
      },
      {
        id: "verification-probes",
        heading: "使用 OpenSSL 与 curl 进行本地黑盒攻防验算",
        paragraphs: [
          "部署完成后，无需相信任何口头承诺，你可以直接在任意外部终端模拟扫描器与授权客户端发起三次独立探测，亲眼验证返回包：",
        ],
        code: {
          label: "三路外部黑盒实测命令",
          lang: "bash",
          content: `# 测试 1：模拟扫描器直连纯 IP:443 (预期：tls alert handshake failure，无任何证书输出)
openssl s_client -connect 203.0.113.42:443 -servername 203.0.113.42 </dev/null

# 测试 2：模拟探针普通 HTTP GET 访问秘密路径 (预期：HTTP/2 404)
curl -sI https://node.your-private-domain.example/api/v3/telemetry-sync-9c4e | head -n 5

# 测试 3：模拟浏览器访问域名首页 (预期：HTTP/2 200 OK 学术站点真实 HTML)
curl -sI https://node.your-private-domain.example/ | head -n 5`,
        },
      },
    ],
  },

  // ==================== 03: ACME & DDNS SPEC (ZH) ====================
  {
    slug: "acme-dns01-spec",
    lang: "zh",
    specId: "SPEC-03",
    groupLabel: "证书自动化与动态解析",
    navTitle: "ACME ECC 签发与动态 DDNS",
    seoTitle: "ACME ECC P-256 证书签发与动态 DDNS 状态机",
    h1: "ACME ECC P-256 真证书自动化签发与 15 分钟动态 IPv4 DDNS 状态机规范",
    description:
      "详解 NameSilo XML API 默认停靠记录自动清洗算法、德国 deSEC 基金会免费域名自动化注册流、Let's Encrypt ECDSA P-256 签发与动态公网 IP 漂移自愈机制。",
    updatedAt: "2026-12-16",
    readingTime: "9 分钟工程规范",
    keywords: [
      "acme.sh ecc p-256 自动续签",
      "namesilo api 自动解析脚本",
      "desec dedyn.io 免费域名申请",
      "v2ray 动态 ip 自动改 dns",
      "lets encrypt ecdsa nginx 配置",
    ],
    sections: [
      {
        id: "onboarding-bottleneck",
        heading: "新手自建节点的头号弃用根因：域名停靠页冲突",
        paragraphs: [
          "为什么超过八成普通用户明明买了域名，却在申请 Let's Encrypt 证书时卡死报错？几乎所有传统域名注册商在域名刚买下时，都会默认塞入 2 至 4 条指向广告停靠页（Parking Page）的根域 A 记录。用户只手动加了一条新 A 记录而没删掉旧停靠记录，导致 DNS 轮询有一半概率解析到广告商服务器，ACME HTTP-01 验证直接失败。",
          "Mode 4 安装向导将这步手工排雷彻底写进了自动化状态机，提供两条零门槛通道供用户任选：",
        ],
        table: {
          headers: ["域名通道", "首年成本与支付方式", "自动化 API 机制", "适用生产场景"],
          rows: [
            ["NameSilo 独立顶级域名", "约 $1 (用优惠码 NSCHINA 立减 $1，支持支付宝)", "XML API 自动拉取 dnsListRecords 清空全部旧停靠 IP 并写入新 A 记录", "主力生产节点首选，根域信誉完全物理独享"],
            ["德国 deSEC 基金会子域", "$0 永久免费 (非营利安全基金会运营，仅需邮箱)", "REST Token 自动创建专属 *.dedyn.io 权威记录并配齐 DNSSEC", "零预算练手或配合免费云主机测试环境"],
            ["已有 Cloudflare 托管域", "$0 额外开销 (复用既有域名)", "支持本地官方 cf CLI 一句话免 Token 写灰云记录，也支持 API Token 与 cf-cdn --on 橙云 Full Strict 复活", "使用 Claude Code / Cursor 桌面 AI 或已有 Cloudflare 域名的用户"],
          ],
        },
        callout: {
          tone: "success",
          title: "NameSilo $1 独立域名注册与优惠码说明",
          body: "通过专属入口 https://www.namesilo.com/?rid=041c026wk 挑选促销后缀（如 .top / .xyz / .cfd / .sbs），结账输入优惠码 NSCHINA 立减 1 美元，首年实付约 0.99 美元（人民币约 7 元），终身免费赠送 WHOIS 隐私保护。",
        },
        citations: [
          {
            anchor: "免费 VPS 云主机与 $0 / $1 自动域名保姆级图文教程",
            href: "https://v2ray.now/free-v2ray-server/",
            context: "主站手把手演示如何在 NameSilo 后台生成 API Key 或申请 deSEC 免费域名并一次性跑通。",
          },
        ],
      },
      {
        id: "namesilo-purge-algorithm",
        heading: "NameSilo 停靠记录原子清洗与 ECC P-256 签发序列",
        paragraphs: [
          "安装脚本在拿到用户输入的域名与 API Key 后，按严格顺序执行以下五步原子状态转换，确保签发成功率趋近 100%：",
        ],
        bullets: [
          "状态 S1 (探测出口 IPv4)：通过多源权威端点交叉确认当前云主机公网 IPv4 地址，识别 NAT 或双栈网卡环境。",
          "状态 S2 (清洗冲突记录)：请求 NameSilo dnsListRecords 接口，遍历目标主机名下所有既有 A 与 CNAME 记录，对不等于当前 VPS IPv4 的旧停靠记录逐条调用 dnsDeleteRecord。",
          "状态 S3 (写入权威记录与传播轮询)：写入 TTL=3600 的精确 A 记录，随后直接轮询权威 NS 与公共 DoH（1.1.1.1 / 8.8.8.8）直至全球解析一致，跳过盲等。",
          "状态 S4 (签发 ECDSA P-256 证书)：调用 acme.sh 以 --keylength ec-256 向 Let's Encrypt 申请椭圆曲线证书，握手体积比传统 RSA-2048 更小且移动端 CPU 耗时更低。",
          "状态 S5 (原子安装与热重载)：将 fullchain.pem 与 privkey.pem 安装至 /etc/ssl/v2ray/ 并绑定 reloadcmd 'systemctl reload nginx'。",
        ],
      },
      {
        id: "ddns-reconciliation-loop",
        heading: "15 分钟动态公网 IPv4 漂移对账状态机",
        paragraphs: [
          "针对动态拨号 VPS（如台湾 Hinet、日本软银动态家宽或重启后换公网 IP 的云实例），v2ray-autoheal.timer 每 15 分钟唤醒一次 v2ray-ctl renew-dns。一旦检测到本机最新公网 IPv4 与权威 DNS A 记录产生漂移，程序自动调用保存于 /etc/v2ray/mode4-state.env（权限 0600）的凭据更新 DNS 记录，客户端侧连接域名无需改动任何一行参数即可自动恢复：",
        ],
        code: {
          label: "systemd 动态 IP 对账与自愈定时器定义",
          lang: "ini",
          content: `[Unit]
Description=V2Ray Mode 4 15-Minute Self-Healing & Dynamic DNS Reconciler

[Timer]
OnBootSec=2min
OnUnitActiveSec=15min
RandomizedDelaySec=30s
Persistent=true

[Install]
WantedBy=timers.target`,
        },
        citations: [
          {
            anchor: "v2rayN Windows 客户端域名订阅与分流设置",
            href: "https://v2ray.now/v2rayn-windows/",
            context: "客户端使用域名连接后，即使服务端更换公网 IP 也无需重新扫码导入。",
          },
          {
            anchor: "v2rayNG Android 手机端扫码连接教程",
            href: "https://v2ray.now/v2rayng-android/",
            context: "移动端在 5G 与 Wi-Fi 切换场景下的 WebSocket TLS 1.3 保活调优。",
          },
          {
            anchor: "iOS Shadowrocket 小火箭与 macOS 接入指南",
            href: "https://v2ray.now/v2ray-ios-mac/",
            context: "iPhone、iPad 与 Apple Silicon Mac 扫码连接 ECC P-256 TLS 节点完整说明。",
          },
        ],
      },
    ],
  },

  // ==================== 00: ARCHITECTURE WHITEPAPER (EN) ====================
  {
    slug: "",
    lang: "en",
    specId: "SPEC-00",
    groupLabel: "Architecture & Invariants",
    navTitle: "Mode 4 Architecture Overview",
    seoTitle: "V2Ray Mode 4 Anti-Probe Architecture & Engineering Spec",
    h1: "V2Ray Mode 4 Anti-Probe Architecture Specification & System Invariants",
    description:
      "Open-source engineering whitepaper for V2Ray Mode 4 on Linux: Nginx TLS 1.3 edge classification state machine, 127.0.0.1 loopback isolation contract, and 11 deterministic verification gates.",
    updatedAt: "2026-12-16",
    readingTime: "8 min specification",
    keywords: [
      "v2ray mode 4 architecture",
      "vmess aead websocket nginx tls 1.3 spec",
      "v2ray loopback isolation",
      "v2ray 11 deterministic gates",
      "linux anti-probe proxy architecture",
    ],
    sections: [
      {
        id: "scope-and-separation",
        heading: "Specification Scope & Production Installer Entry",
        paragraphs: [
          "This portal (dohwanyeo.github.io/V2Ray) serves as the open-source protocol specification, security threat-model whitepaper, and CLI reference for the dohwanyeo/V2Ray repository. It documents the packet-level Nginx TLS state machine, ACME ECC P-256 certificate lifecycle, and v2ray-ctl JSON telemetry schema.",
          "For the one-line production Linux installer and step-by-step client tutorials across Windows, Android, iOS, macOS, and OpenWrt routers, visit the official main documentation hub at v2ray.now.",
        ],
        code: {
          label: "GitHub Clone & Audit Install (Ubuntu 20.04+ / Debian 11+)",
          lang: "bash",
          content: `git clone https://github.com/dohwanyeo/V2Ray.git && cd V2Ray && sudo bash install.sh`,
        },
        citations: [
          {
            anchor: "V2Ray Mode 4 Community Configuration Docs (v2ray.now)",
            href: "https://v2ray.now/en/",
            context: "Independent community documentation portal covering port parameters, Cloudflare cf CLI workflows, and client routing.",
          },
          {
            anchor: "Production VMess + WebSocket + Nginx TLS 1.3 JSON Configs",
            href: "https://v2ray.now/en/v2ray-config/",
            context: "Copy-ready server config.json and client outbound JSON templates on v2ray.now.",
          },
        ],
      },
      {
        id: "topology-contract",
        heading: "Four-Layer Edge Classification & Loopback Isolation Contract",
        paragraphs: [
          "Why do freshly provisioned proxy servers get blocked on TCP 443 within days of deployment? Whenever a proxy daemon binds directly to 0.0.0.0 on a public interface, unauthenticated internet-wide scanners immediately observe anomalous handshake timing or extract domain names from default TLS certificates.",
          "The Mode 4 specification enforces strict physical separation between public ingress sockets and the V2Ray daemon. Nginx exclusively owns TCP 80 and 443 on external interfaces, while V2Ray binds solely to a randomized high loopback port (127.0.0.1:20000..55000). Inbound packets only reach the loopback socket after passing both TLS SNI hostname matching and HTTP WebSocket Upgrade verification.",
        ],
        table: {
          headers: ["Stack Layer", "Socket Binding", "Cryptographic / Transport Primitive", "Unauthenticated Probe Disposition"],
          rows: [
            ["L1 Kernel Transport", "0.0.0.0:80 / 0.0.0.0:443", "TCP BBR + fq packet scheduler", "Standard TCP SYN/ACK without artificial drop signatures"],
            ["L2 TLS SNI Classifier", "Nginx default_server :443", "ssl_reject_handshake on", "Aborts bare-IP or mismatched SNI with immediate TLS Alert"],
            ["L3 Decoy Application", "Nginx dedicated server_name", "TLS 1.3 ECC P-256 + HTTP/2", "Reverse-proxies live open-access academic HTML (200 OK)"],
            ["L4 Loopback Tunnel", "127.0.0.1:<random_port>", "WebSocket 101 + VMess AEAD", "Returns standard Nginx 404 HTML on non-Upgrade requests"],
          ],
        },
      },
      {
        id: "deterministic-invariants",
        heading: "11 Deterministic Verification Invariants",
        paragraphs: [
          "Every initial installation, automated repair run, and scheduled maintenance cycle validates 11 orthogonal runtime invariants before reporting healthy convergence:",
        ],
        table: {
          headers: ["Gate ID", "Telemetry Key", "Formal Acceptance Predicate", "Automated Remediation (v2ray-ctl fix)"],
          rows: [
            ["G01", "utc_clock_sync", "Absolute UTC offset vs HTTP Date < 60 seconds", "Enables chrony or systemd-timesyncd and steps system clock"],
            ["G02", "tcp_bbr_congestion", "net.ipv4.tcp_congestion_control == bbr", "Applies /etc/sysctl.d/99-v2ray-bbr.conf via sysctl --system"],
            ["G03", "dns_ipv4_alignment", "Public DNS A record equals live VPS IPv4 or resolves to Cloudflare Anycast edge", "Updates origin IPv4 via NameSilo, deSEC, cf CLI, or CF API while preserving Orange Cloud state"],
            ["G04", "tls_ecc_certificate", "Valid Let's Encrypt ECDSA P-256 chain > 15 days left", "Triggers acme.sh renewal and graceful Nginx reload"],
            ["G05", "v2ray_loopback_proc", "v2ray.service active and bound only to 127.0.0.1", "Rewrites loopback listener and restarts v2ray.service"],
            ["G06", "nginx_config_syntax", "nginx -t passes and owns public TCP 80/443", "Restores validated vhost config and restarts nginx.service"],
            ["G07", "bare_ip_sni_reject", "SNI-less TLS connect to IP:443 fails pre-ServerHello", "Rebuilds 00-reject-ip.conf default_server guard"],
            ["G08", "academic_camouflage", "HTTPS GET / on domain returns live academic 200 OK", "Switches to healthy upstream mirror and sanitizes headers"],
            ["G09", "ws_path_probe_guard", "Plain HTTP GET on secret WS path returns 404", "Restores Upgrade header guard inside location block"],
            ["G10", "websocket_upgrade", "Valid WebSocket Upgrade handshake returns HTTP 101", "Realigns Nginx proxy_pass port with V2Ray inbound"],
            ["G11", "systemd_autoheal", "v2ray-autoheal.timer active in systemd schedule", "Re-enables 15-minute reconciliation timer"],
          ],
        },
      },
      {
        id: "filesystem-layout",
        heading: "Linux Host Filesystem & Permission Contract",
        paragraphs: [
          "To guarantee clean auditability and deterministic uninstallation, all runtime artifacts live in standard FHS paths with strict 0600 root-only permissions on credential files:",
        ],
        code: {
          label: "Host Filesystem & Permission Specification",
          lang: "text",
          content: `/usr/local/bin/v2ray-ctl                 # 0755 CLI controller (status/doctor/fix/qr/chat)
/etc/v2ray/config.json                   # 0600 Loopback-only V2Ray VMess AEAD configuration
/etc/v2ray/mode4-state.env               # 0600 Domain, random port & local DNS renewal credentials
/etc/nginx/conf.d/00-reject-ip.conf      # 0644 Bare-IP default_server ssl_reject_handshake block
/etc/nginx/conf.d/10-v2ray-mode4.conf    # 0644 Dedicated domain TLS 1.3 + academic proxy + WS route
/etc/ssl/v2ray/fullchain.pem             # 0644 Let's Encrypt ECDSA P-256 certificate chain
/etc/ssl/v2ray/privkey.pem               # 0600 ECDSA P-256 private key
/etc/systemd/system/v2ray-autoheal.timer # 0644 15-minute self-healing & dynamic IP reconciliation timer`,
        },
      },
      {
        id: "ecosystem-directory",
        heading: "End-User Client & Setup Documentation Index (v2ray.now)",
        paragraphs: [
          "Once the server passes all 11 deterministic gates, platform-specific client installation, QR import, and split-tunneling guides are maintained on the primary site v2ray.now:",
        ],
        citations: MIGRATED_USER_SLUGS.map((item) => ({
          anchor: item.enAnchor,
          href: `https://v2ray.now/en/${item.slug}/`,
          context: item.enSummary,
        })),
      },
    ],
  },

  // ==================== 01: CLI REFERENCE (EN) ====================
  {
    slug: "cli-reference",
    lang: "en",
    specId: "SPEC-01",
    groupLabel: "CLI & Telemetry Contract",
    navTitle: "v2ray-ctl CLI & JSON Schema",
    seoTitle: "v2ray-ctl CLI Command Reference & 11-Gate JSON Schema",
    h1: "v2ray-ctl CLI Command Reference, Exit Codes & 11-Gate JSON Telemetry Schema",
    description:
      "Technical specification for the v2ray-ctl Linux utility: subcommand syntax, POSIX exit codes, doctor --json telemetry payload schema, and local secret redaction for zero-retention AI diagnostics.",
    updatedAt: "2026-12-16",
    readingTime: "9 min CLI reference",
    keywords: [
      "v2ray-ctl cli reference",
      "v2ray health check json schema",
      "v2ray automated diagnostics linux",
      "v2ray systemd self-healing cli",
      "redacted proxy log diagnostics",
    ],
    sections: [
      {
        id: "subcommand-matrix",
        heading: "Subcommand Matrix & POSIX Exit Code Contract",
        paragraphs: [
          "Upon completion, the installer places an idempotent controller at /usr/local/bin/v2ray-ctl. Every subcommand supports both interactive terminal output and deterministic exit codes for automated monitoring pipelines:",
        ],
        table: {
          headers: ["Command Invocation", "Mutation Class", "Exit 0 Condition", "Non-Zero Exit Code & Semantics"],
          rows: [
            ["v2ray-ctl status", "Read-only", "0 (Nginx and V2Ray active)", "3 (One or more systemd services stopped)"],
            ["v2ray-ctl doctor", "Read-only audit", "0 (All 11 gates pass)", "10 (At least 1 gate failed; remediation printed)"],
            ["v2ray-ctl doctor --json", "Read-only JSON", "0 (status == healthy)", "10 (status == degraded; structured JSON on stdout)"],
            ["v2ray-ctl fix", "Idempotent repair", "0 (Post-fix re-verify 11/11)", "20 (External block such as cloud security group on 443)"],
            ["v2ray-ctl compat on|off", "Old and new client compatibility", "0 (Switched, all 11 checks pass)", "1 (Switched but a check fails, or config validation failed and was rolled back)"],
            ["v2ray-ctl cf-cdn --on", "Cloudflare CDN rescue", "0 (Enables Proxied + SSL Full Strict + WebSockets)", "1 (Prints ready-to-run local cf CLI rescue commands)"],
            ["v2ray-ctl cf-cdn --off", "Grey-cloud direct BBR", "0 (Restores DNS-only direct routing)", "1 (Prints local cf CLI toggle commands)"],
            ["v2ray-ctl qr", "Read-only display", "0 (Renders ANSI QR code)", "2 (/etc/v2ray/mode4-state.env missing)"],
            ["v2ray-ctl url", "Read-only URI", "0 (Prints vmess:// URI)", "2 (State file missing or uninitialized)"],
            ["v2ray-ctl renew-dns", "Idempotent DDNS", "0 (DNS A matches egress IPv4)", "15 (DNS API token invalid or upstream timeout)"],
            ["v2ray-ctl chat", "Redacted AI session", "0 (Clean session exit)", "1 (API key unconfigured or user abort)"],
          ],
        },
        citations: [
          {
            anchor: "V2Ray Connection Troubleshooting & 11-Gate Field Guide",
            href: "https://v2ray.now/en/v2ray-troubleshooting/",
            context: "Step-by-step operator troubleshooting for AEAD 60s clock drift, cloud firewall rules, and 502 errors.",
          },
        ],
      },
      {
        id: "json-telemetry-schema",
        heading: "Structured doctor --json Telemetry Payload",
        paragraphs: [
          "Invoking v2ray-ctl doctor --json suppresses ANSI color escapes and emits a deterministic JSON document suitable for jq, Prometheus textfile collectors, or SSH health checks, with secrets stripped at generation time:",
        ],
        code: {
          label: "v2ray-ctl doctor --json Payload Example",
          lang: "json",
          content: `{
  "schema_version": "1.3.0",
  "checked_at_utc": "2026-12-11T18:30:00Z",
  "status": "healthy",
  "summary": {
    "gates_total": 11,
    "gates_passed": 11,
    "gates_failed": 0,
    "clock_drift_seconds": 0.4,
    "cert_days_remaining": 78,
    "bare_ip_sni_leak_bytes": 0
  },
  "network": {
    "egress_ipv4": "203.0.113.42",
    "dns_a_record": "203.0.113.42",
    "public_port": 443,
    "loopback_port": 38419,
    "bbr_enabled": true
  },
  "gates": [
    { "id": "01", "key": "utc_clock_sync", "pass": true, "detail": "drift=0.4s (<60s)" },
    { "id": "07", "key": "bare_ip_sni_reject", "pass": true, "detail": "tls_alert=handshake_failure" },
    { "id": "10", "key": "websocket_upgrade", "pass": true, "detail": "http_status=101" }
  ]
}`,
        },
      },
      {
        id: "redaction-and-morse-ai",
        heading: "Local Regex Secret Scrubbing & Zero-Retention AI Repair",
        paragraphs: [
          "Why is pasting raw /etc/v2ray/config.json or systemd logs into KYC-gated chat endpoints an operational hazard? Unfiltered logs expose your private domain name, VMess UUID, WebSocket secret path, and server IPv4, while heavily filtered models frequently refuse proxy or firewall diagnostic prompts.",
          "Before transmitting a single byte over HTTPS, v2ray-ctl chat runs a local deterministic redaction pass that scrubs every UUIDv4, domain, IPv4 address, secret path, and API token, sending only anonymized gate residuals to the US AWS zero-retention Morse inference endpoint (free diagnostic credits on signup: https://trymorse.ai/r/7umqje95 ).",
        ],
        code: {
          label: "Local Pre-Flight Secret Redaction Filter",
          lang: "python",
          content: `import re

def redact_telemetry(raw: str, domain: str, ipv4: str, ws_path: str) -> str:
    out = raw.replace(domain, "<REDACTED_DOMAIN>").replace(ipv4, "<REDACTED_IPV4>")
    out = out.replace(ws_path, "/<REDACTED_WS_PATH>")
    out = re.sub(r"[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}", "<REDACTED_UUID>", out)
    out = re.sub(r"(?i)(token|key|secret|password)\\s*[:=]\\s*\\S+", r"\\1=<REDACTED_SECRET>", out)
    return out`,
        },
        callout: {
          tone: "info",
          title: "Strict Command Allowlist & Post-Fix Verification",
          body: "The diagnostic assistant never executes arbitrary root shell strings; actions are restricted to read-only inspection and idempotent v2ray-ctl fix followed by mandatory 11/11 gate re-verification.",
        },
        citations: [
          {
            anchor: "Clone & Audit V2Ray Mode 4 with v2ray-ctl on GitHub",
            href: "https://github.com/dohwanyeo/V2Ray",
            context: "Clone github.com/dohwanyeo/V2Ray and run install.sh on Ubuntu or Debian to install v2ray-ctl.",
          },
        ],
      },
    ],
  },

  // ==================== 02: SNI PROBE DEFENSE (EN) ====================
  {
    slug: "sni-probe-defense",
    lang: "en",
    specId: "SPEC-02",
    groupLabel: "Protocol & Probe Defense",
    navTitle: "TLS SNI Anti-Probe Analysis",
    seoTitle: "Nginx ssl_reject_handshake Active Probing & SNI Defense",
    h1: "Active Port-Scan & TLS SNI Certificate Leak Defense: Nginx ssl_reject_handshake Analysis",
    description:
      "Packet-level security analysis of IPv4:443 mass scanning and active probing, comparing bare-IP proxies, self-signed certificates, shared domains, and Nginx ssl_reject_handshake stealth.",
    updatedAt: "2026-12-16",
    readingTime: "10 min security analysis",
    keywords: [
      "nginx ssl_reject_handshake v2ray",
      "tls sni certificate leak prevention",
      "active probing defense proxy",
      "censys zmap bare ip tls leak",
      "v2ray nginx reverse proxy camouflage",
    ],
    sections: [
      {
        id: "active-probe-threat-model",
        heading: "IPv4:443 Mass Scanning & Certificate SAN Reverse-Disclosure",
        paragraphs: [
          "Many operators assume wrapping traffic in TLS prevents network-level identification. Yet what happens when an automated scanner (ZMap, Masscan, Censys, or an active-probing censor) connects directly to your VPS public IPv4 on TCP 443 and sends a TLS ClientHello without an SNI extension?",
          "On standard single-vhost Nginx configurations, the server immediately responds with a ServerHello and its default X.509 Certificate frame. By reading the Subject Alternative Name (SAN) inside that certificate, the scanner discovers your hidden domain name in under 50 milliseconds and immediately queues HTTP path enumeration against it.",
        ],
        table: {
          headers: ["Deployment Topology", "Bare-IP:443 TLS Handshake Response", "HTTPS Domain Root Behavior", "Long-Term Survival Profile"],
          rows: [
            ["Bare-IP VMess / Shadowsocks", "Exposes non-HTTP timeout or raw protocol framing", "No domain; reputation tied directly to raw IPv4", "Critical risk (blocked within days)"],
            ["Bare-IP + Self-Signed TLS", "Exposes untrusted self-signed X.509 fingerprint", "Browser warning banner; trivial scanner clustering", "High risk (rapidly fingerprinted)"],
            ["Shared Public Script Domain", "Vulnerable to neighbor abuse blacklisting", "Hundreds of unrelated nodes under one parent domain", "Moderate risk (collateral takedowns)"],
            ["Mode 4 Isolated Domain + ssl_reject_handshake", "Immediate TLS handshake_failure alert (0 cert bytes)", "Serves live open-access academic HTML (HTTP 200)", "Production grade (multi-year uptime)"],
          ],
        },
      },
      {
        id: "nginx-state-machine",
        heading: "Nginx 1.19.4+ ssl_reject_handshake Edge Implementation",
        paragraphs: [
          "Introduced in Nginx 1.19.4 with OpenSSL 1.1.1+, ssl_reject_handshake on aborts any incoming TLS ClientHello inside the default_server catch-all block before cipher negotiation or certificate transmission occurs:",
        ],
        code: {
          label: "/etc/nginx/conf.d/00-reject-ip.conf & 10-v2ray-mode4.conf Reference",
          lang: "nginx",
          content: `# 1. Catch-all bare-IP & unknown SNI guard (zero certificate bytes transmitted)
server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
}

# 2. Dedicated domain vhost entered strictly upon exact TLS SNI match
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name node.your-private-domain.example;

    ssl_certificate     /etc/ssl/v2ray/fullchain.pem;
    ssl_certificate_key /etc/ssl/v2ray/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # Live academic reverse proxy for browser & active HTTP inspection
    location / {
        proxy_pass https://export.arxiv.org;
        proxy_ssl_server_name on;
        proxy_set_header Host export.arxiv.org;
        proxy_hide_header Strict-Transport-Security;
    }

    # Secret WebSocket endpoint: non-Upgrade probes receive standard 404
    location = /api/v3/telemetry-sync-9c4e {
        if ($http_upgrade != "websocket") {
            return 404;
        }
        proxy_pass http://127.0.0.1:38419;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header X-Real-IP $remote_addr;
    }
}`,
        },
        citations: [
          {
            anchor: "Complete V2Ray Server & Client config.json Templates",
            href: "https://v2ray.now/en/v2ray-config/",
            context: "Full VMess AEAD inbound/outbound JSON matching this exact Nginx TLS 1.3 edge configuration.",
          },
          {
            anchor: "V2Ray Linux Client & OpenWrt Transparent Gateway Guide",
            href: "https://v2ray.now/en/v2ray-linux-openwrt/",
            context: "Connect Linux workstations and OpenWrt LAN routers to a Mode 4 stealth endpoint.",
          },
        ],
      },
      {
        id: "verification-probes",
        heading: "External Black-Box Verification with OpenSSL & curl",
        paragraphs: [
          "Operators can independently verify all three edge classification lanes from any external workstation:",
        ],
        code: {
          label: "Three-Lane External Verification Commands",
          lang: "bash",
          content: `# Lane 1: Bare-IP:443 scanner simulation (Expected: tls alert handshake failure, 0 certs)
openssl s_client -connect 203.0.113.42:443 -servername 203.0.113.42 </dev/null

# Lane 2: Unauthenticated HTTP GET on secret WS path (Expected: HTTP/2 404)
curl -sI https://node.your-private-domain.example/api/v3/telemetry-sync-9c4e | head -n 5

# Lane 3: Standard HTTPS browser request to domain root (Expected: HTTP/2 200 OK academic HTML)
curl -sI https://node.your-private-domain.example/ | head -n 5`,
        },
      },
    ],
  },

  // ==================== 03: ACME & DDNS SPEC (EN) ====================
  {
    slug: "acme-dns01-spec",
    lang: "en",
    specId: "SPEC-03",
    groupLabel: "ACME & Dynamic DDNS",
    navTitle: "ACME ECC P-256 & DDNS Spec",
    seoTitle: "ACME ECC P-256 Provisioning & Dynamic IPv4 DDNS Machine",
    h1: "Automated ACME ECC P-256 Provisioning & 15-Minute Dynamic IPv4 DDNS State Machine",
    description:
      "Engineering specification for automated registrar parking-record cleanup via NameSilo XML API, zero-cost deSEC dedyn.io onboarding, Let's Encrypt ECDSA P-256 issuance, and systemd DDNS.",
    updatedAt: "2026-12-16",
    readingTime: "9 min specification",
    keywords: [
      "acme.sh ecc p-256 automation",
      "namesilo xml api dns cleanup",
      "desec dedyn.io automated tls",
      "systemd dynamic dns reconciliation",
      "lets encrypt ecdsa p-256 nginx",
    ],
    sections: [
      {
        id: "onboarding-bottleneck",
        heading: "Eliminating Registrar Parking-Record Collisions",
        paragraphs: [
          "Why do manual Let's Encrypt setups fail so frequently on newly registered domains? Almost every registrar pre-populates fresh domains with two to four default A records pointing to advertising parking servers. When a user adds a new A record without deleting those legacy parking records, round-robin DNS routes half of Let's Encrypt's HTTP-01 validation probes to the parking IP, causing immediate issuance failure.",
          "The Mode 4 onboarding wizard automates DNS record hygiene across three supported tracks:",
        ],
        table: {
          headers: ["Domain Track", "First-Year Cost", "Automated API Mechanism", "Recommended Use Case"],
          rows: [
            ["NameSilo Independent TLD", "~$1 (Promo code NSCHINA takes $1 off; Cards/PayPal/Alipay)", "XML API queries dnsListRecords, deletes all stale parking IPs, writes clean A record", "Primary production servers requiring 100% isolated root reputation"],
            ["German deSEC Foundation", "$0 forever (Non-profit security foundation; email only)", "REST API provisions dedicated *.dedyn.io hostname with DNSSEC enabled", "Zero-budget deployments and free-tier cloud instances"],
            ["Existing Cloudflare Zone", "$0 extra (Reuses existing domain)", "Official Cloudflare cf CLI zero-token onboarding (`V2RAY_DOMAIN=...`) plus 10s Orange Cloud Full Strict rescue", "Desktop AI users (Claude Code / Cursor / Codex) and Cloudflare zone owners"],
          ],
        },
        callout: {
          tone: "success",
          title: "NameSilo $1 Independent Domain & Promo Code Note",
          body: "Register promotional TLDs (.top, .xyz, .cfd, .sbs) via https://www.namesilo.com/?rid=041c026wk and apply coupon code NSCHINA at checkout for $1.00 off (~$0.99 first year) with free lifetime WHOIS privacy.",
        },
        citations: [
          {
            anchor: "Step-by-Step Free V2Ray Server & $0 / $1 Domain Walkthrough",
            href: "https://v2ray.now/en/free-v2ray-server/",
            context: "Visual end-user walkthrough for generating a NameSilo API key or claiming a free deSEC domain.",
          },
        ],
      },
      {
        id: "namesilo-purge-algorithm",
        heading: "Five-Stage Atomic DNS Hygiene & ECDSA P-256 Issuance",
        paragraphs: [
          "Once domain credentials are supplied during setup, the provisioning state machine executes five deterministic stages:",
        ],
        bullets: [
          "Stage S1 (Egress IPv4 Discovery): Cross-verifies public IPv4 across independent endpoints to handle NAT cloud VPCs cleanly.",
          "Stage S2 (Parking Record Purge): Calls NameSilo dnsListRecords, enumerates every conflicting A or CNAME record on the target host, and executes dnsDeleteRecord on stale parking entries.",
          "Stage S3 (Authoritative Write & DoH Convergence): Writes the exact A record and polls authoritative nameservers plus DoH resolvers (1.1.1.1 / 8.8.8.8) until global answers converge.",
          "Stage S4 (ECDSA P-256 Issuance): Executes acme.sh --issue --keylength ec-256 against Let's Encrypt for compact TLS 1.3 handshake payloads and lower mobile CPU overhead.",
          "Stage S5 (Atomic Install & Reload Hook): Installs fullchain.pem and privkey.pem into /etc/ssl/v2ray/ bound to systemctl reload nginx.",
        ],
      },
      {
        id: "ddns-reconciliation-loop",
        heading: "15-Minute Dynamic IPv4 Drift Reconciliation Loop",
        paragraphs: [
          "For dynamic-IP VPS instances (such as Hinet, residential-ISP cloud nodes, or instances whose public IPv4 changes across reboots), v2ray-autoheal.timer triggers v2ray-ctl renew-dns every 15 minutes. Whenever live egress IPv4 diverges from the authoritative DNS A record, the controller updates the registrar record automatically so client apps reconnect via domain name with zero manual reconfiguration:",
        ],
        code: {
          label: "systemd Timer Unit for 15-Minute Self-Healing & DDNS",
          lang: "ini",
          content: `[Unit]
Description=V2Ray Mode 4 15-Minute Self-Healing & Dynamic DNS Reconciler

[Timer]
OnBootSec=2min
OnUnitActiveSec=15min
RandomizedDelaySec=30s
Persistent=true

[Install]
WantedBy=timers.target`,
        },
        citations: [
          {
            anchor: "v2rayN Windows Desktop Client Configuration Guide",
            href: "https://v2ray.now/en/v2rayn-windows/",
            context: "Import domain-based VMess TLS links on Windows 10/11 so dynamic server IP updates stay transparent.",
          },
          {
            anchor: "v2rayNG Android Official APK & Mobile Setup Guide",
            href: "https://v2ray.now/en/v2rayng-android/",
            context: "Configure Android QR import, mux/keepalive behavior, and split routing.",
          },
          {
            anchor: "V2Ray iOS Shadowrocket & macOS Client Setup Guide",
            href: "https://v2ray.now/en/v2ray-ios-mac/",
            context: "Connect iPhone, iPad, and Apple Silicon Macs to ECDSA P-256 TLS 1.3 endpoints.",
          },
        ],
      },
    ],
  },
];

export function getSpecsByLang(lang: Lang): SpecDoc[] {
  return SPEC_DOCS.filter((d) => d.lang === lang);
}

export function getSpecDoc(lang: Lang, slug: string): SpecDoc {
  const found = SPEC_DOCS.find((d) => d.lang === lang && d.slug === slug);
  if (!found) {
    throw new Error(`Missing spec doc for ${lang}/${slug}`);
  }
  return found;
}

export function renderSpecMarkdown(doc: SpecDoc): string {
  const lines: string[] = [
    `# ${doc.h1}`,
    "",
    `> ${doc.description}`,
    "",
    `- Specification ID: \`${doc.specId}\``,
    `- Canonical URL: ${SPEC_ORIGIN}${specHref(doc.lang, doc.slug)}`,
    `- Production Installer & Client Guides: ${mainSiteGuideUrl(doc.lang)}`,
    `- Source Repository: ${REPO_URL}`,
    "",
  ];
  for (const sec of doc.sections) {
    lines.push(`## ${sec.heading}`, "");
    for (const p of sec.paragraphs) {
      lines.push(p, "");
    }
    if (sec.bullets) {
      for (const b of sec.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push("");
    }
    if (sec.table) {
      lines.push(`| ${sec.table.headers.join(" | ")} |`);
      lines.push(`| ${sec.table.headers.map(() => "---").join(" | ")} |`);
      for (const r of sec.table.rows) {
        lines.push(`| ${r.join(" | ")} |`);
      }
      lines.push("");
    }
    if (sec.code) {
      lines.push(`\`\`\`${sec.code.lang}`, sec.code.content, "```", "");
    }
    if (sec.citations && sec.citations.length > 0) {
      for (const c of sec.citations) {
        lines.push(`- [${c.anchor}](${c.href}): ${c.context}`);
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}
