export type Lang = "zh" | "en";

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: { label: string; lang: string; content: string };
  table?: { headers: string[]; rows: string[][] };
  callout?: { tone: "info" | "tip" | "warn"; title: string; body: string };
}

export interface GuideArticle {
  slug: string;
  lang: Lang;
  code: string;
  navLabel: string;
  anchorText: string;
  seoTitle: string;
  h1: string;
  description: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  relatedSlugs: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
}

export const SITE_ORIGIN = "https://dohwanyeo.github.io";
export const BASE_PATH = "/V2Ray";
export const REPO_URL = "https://github.com/dohwanyeo/V2Ray";
export const RELEASE_TAG = "v1.2.1";
export const NAMESILO_URL = "https://www.namesilo.com/?rid=041c026wk";
export const NAMESILO_COUPON = "NSCHINA";
export const MORSE_URL = "https://trymorse.ai/r/7umqje95";
export const INDEXNOW_KEY = "8f4b2e91c7d04a63b5e19204c8a7d3f6";

export const INSTALL_COMMANDS = {
  main: "bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)",
  release: `bash <(curl -fsSL https://github.com/dohwanyeo/V2Ray/releases/download/${RELEASE_TAG}/install.sh)`,
  mirror: "bash <(curl -fsSL https://dohwanyeo.github.io/V2Ray/install.sh)",
  wget: "wget -qO /tmp/v2ray-install.sh https://dohwanyeo.github.io/V2Ray/install.sh && bash /tmp/v2ray-install.sh",
};

// Legacy v1.2.0 URL redirects so zero indexed/cached link ever 404s
export const LEGACY_REDIRECTS: { oldSlug: string; newSlug: string }[] = [
  { oldSlug: "vmess-ws-tls-camouflage", newSlug: "v2ray-config" },
  { oldSlug: "domain-and-ssl-setup", newSlug: "free-v2ray-server" },
  { oldSlug: "clients-v2rayng-v2rayn-shadowrocket", newSlug: "v2rayn-windows" },
  { oldSlug: "self-healing-and-ai-doctor", newSlug: "v2ray-troubleshooting" },
];

export const DOCTOR_GATES = [
  { id: "01", key: "utc_clock_sync", zh: "服务器 UTC 时钟偏移 < 60 秒 (保障 VMess AEAD 握手)", en: "Server UTC clock drift < 60s (VMess AEAD requirement)" },
  { id: "02", key: "tcp_bbr_congestion", zh: "Linux 内核 TCP BBR + FQ 拥塞控制加速已激活", en: "Linux kernel TCP BBR + FQ congestion control active" },
  { id: "03", key: "dns_ipv4_alignment", zh: "域名公网 DNS A 记录与当前 VPS 网卡公网 IPv4 一致", en: "Domain public DNS A record matches live VPS IPv4" },
  { id: "04", key: "tls_ecc_certificate", zh: "Let's Encrypt ECC P-256 真证书有效且续签余量充足", en: "Let's Encrypt ECC P-256 TLS 1.3 cert valid with renewal margin" },
  { id: "05", key: "v2ray_loopback_proc", zh: "V2Ray 核心仅监听 127.0.0.1 随机内环高端口", en: "V2Ray core isolated on 127.0.0.1 randomized loopback port" },
  { id: "06", key: "nginx_config_syntax", zh: "Nginx 前置配置语法与 80/443 端口监听正常", en: "Nginx front-gate configuration syntax & 80/443 listeners healthy" },
  { id: "07", key: "bare_ip_sni_reject", zh: "直扫纯 IP:443 触发 ssl_reject_handshake 拒绝握手", en: "Direct bare-IP:443 scan rejected via ssl_reject_handshake" },
  { id: "08", key: "academic_camouflage", zh: "浏览器访问域名首页动态返回海外真实学术站 HTTP 200", en: "HTTPS domain root serves live open-access academic HTML (200 OK)" },
  { id: "09", key: "ws_path_probe_guard", zh: "普通 HTTP 请求试探秘密路径直接返回标准 404", en: "Plain HTTP GET probe on secret WebSocket path returns clean 404" },
  { id: "10", key: "websocket_upgrade", zh: "授权 WebSocket Upgrade 握手返回 101 内环连通", en: "Authenticated WebSocket Upgrade handshake returns 101" },
  { id: "11", key: "systemd_autoheal", zh: "每 15 分钟 systemd 后台自愈与换 IP 同步定时器在线", en: "15-minute systemd self-healing & dynamic DNS timer armed" },
];

export const HOME_DATA = {
  zh: {
    langLabel: "简体中文",
    switchLabel: "English",
    switchHref: `${BASE_PATH}/en/`,
    // 29 chars exact: front-loaded with #1 Chinese queries (V2Ray一键安装脚本 / VPS搭建教程)
    metaTitle: "V2Ray一键安装脚本与VPS搭建教程 (真站伪装防封)",
    // 84 chars high-CTR Chinese snippet
    metaDesc:
      "支持 Ubuntu 20.04-24.04 与 Debian 11-13 的 V2Ray 一键安装脚本：自动配置 VMess+WebSocket+Nginx TLS 1.3 真证书、纯 IP 防扫拦截、BBR 加速与全平台客户端扫码连接。",
    kicker: "UBUNTU & DEBIAN · VMESS AEAD + WS + NGINX TLS 1.3 + BBR",
    h1Main: "V2Ray 一键安装脚本与 VPS 搭建教程",
    h1Accent: "纯 IP 防扫拒绝握手 · 自动域名签真证书 · 11 项自愈巡检",
    lead:
      "为什么同样买海外 VPS 自建 V2Ray 节点，新手搭出来的服务器几天就被封端口或封 IP，老手部署的节点却能连续稳定跑上好几年？关键就在域名与前置 Nginx 伪装层。本项目砍掉所有裸奔隐患，一行命令自动完成域名解析清理、Let's Encrypt ECC 真证书签发、海外真实公共学术站反代伪装、BBR 加速与客户端二维码输出。",
    metrics: [
      { value: "0 证书泄露", label: "纯 IP 扫描直接拒绝 TLS 握手" },
      { value: "$1 / $0", label: "独立域名或德国基金会免费域名全自动" },
      { value: "11 / 11", label: "确定性全链路防封与连通体检门控" },
      { value: "15 分钟", label: "换公网 IP 自动改解析与证书后台自愈" },
    ],
    installTabs: [
      { id: "main", label: "主线一键安装 (curl)", cmd: INSTALL_COMMANDS.main },
      { id: "release", label: `正式版锁定 (${RELEASE_TAG})`, cmd: INSTALL_COMMANDS.release },
      { id: "mirror", label: "GitHub.io 镜像源", cmd: INSTALL_COMMANDS.mirror },
      { id: "wget", label: "极简系统备用 (wget)", cmd: INSTALL_COMMANDS.wget },
    ],
    stepsTitle: "新手 0 到 5 步 V2Ray 搭建照做清单",
    stepsSub: "无需手写 Nginx 配置或 DNS 解析记录，全新海外 Linux 服务器 2 分钟即可跑通：",
    steps: [
      { step: "00", user: "准备一台海外 Ubuntu 20.04+ 或 Debian 11+ VPS，在云后台防火墙安全组放行 TCP 80 与 443", auto: "自动识别 x86_64 与甲骨文 arm64 架构、系统版本及当前公网 IPv4" },
      { step: "01", user: "任选 $1 NameSilo 独立顶级域名（支付宝约 7 元）或准备常用邮箱领 $0 德国基金会免费域名", auto: "从源头消灭无域名纯 IP 裸奔与万人共用伪装域名连坐" },
      { step: "02", user: "以 root 身份 SSH 登录 VPS，复制粘贴上方 V2Ray 一键安装脚本命令回车", auto: "自动校准 UTC 系统时钟（防止 AEAD 60 秒断联）并开启内核 TCP BBR 加速" },
      { step: "03", user: "按终端提示粘贴域名 API Key，或输入一次邮箱并点击激活邮件确认链接", auto: "自动清除域名商出厂自带的广告停靠 IP、写入 A 记录并签发 ECC P-256 真证书" },
      { step: "04", user: "等待终端跑完 11 项全链路连通与防扫验收，确认屏幕输出 11/11 [PASS]", auto: "自动部署 ssl_reject_handshake 纯 IP 防扫、海外学术站动态反代与 127.0.0.1 内环隧道" },
      { step: "05", user: "打开 v2rayN / v2rayNG / 小火箭 Shadowrocket / Clash 扫描终端二维码开机上网", auto: "后台挂载每 15 分钟 systemd 自愈巡检，换 IP 自动改 DNS 解析，证书到期自动续签" },
    ],
    lanesTitle: "三层流量硬件级分流：为什么真站伪装能连续多年不封 IP？",
    lanesSub: "点击切换三种真实外部入站连接，查看 Nginx 前置门控的实时处理逻辑：",
    lanes: [
      {
        id: "scan",
        badge: "通道 01 · 全网扫描器直扫 VPS 纯 IP:443",
        tone: "crimson",
        req: "TLS ClientHello -> https://203.0.113.88:443 (无域名 SNI 或伪造 Host)",
        nginx: "命中 default_server -> 执行 ssl_reject_handshake on",
        resp: "TLS Alert: handshake_failure (握手首包即断开，0 字节证书泄露)",
        verdict: "扫描器既拿不到你的私有域名，也抓不到任何 V2Ray 响应特征",
      },
      {
        id: "censor",
        badge: "通道 02 · 浏览器或审查主动访问你的域名",
        tone: "cobalt",
        req: "GET https://your-domain.top/ (携带合法域名 SNI 的普通 HTTPS 访问)",
        nginx: "命中 server_name -> 动态 SNI 反代海外开放获取公共学术文献归档库",
        resp: "HTTP/2 200 OK · 返回真实完整的海外学术检索网页与静态资源",
        verdict: "无空白页、无 Nginx 默认欢迎页、无千篇一律的静态假网页模板指纹",
      },
      {
        id: "client",
        badge: "通道 03 · 授权客户端 VMess AEAD 加密连接",
        tone: "emerald",
        req: "GET https://your-domain.top/archive/stream-9f2a1c (TLS 1.3 + Upgrade: websocket + UUID)",
        nginx: "核验随机秘密路径 + WebSocket Upgrade 通过 -> 转发至 127.0.0.1 随机内环端口",
        resp: "HTTP/1.1 101 Switching Protocols · 建立全双工 VMess AEAD + BBR 高速隧道",
        verdict: "V2Ray 核心绝不直接暴露公网端口，普通 HTTP 试探秘密路径一律返 404",
      },
    ],
    comparisonTitle: "主流自建脚本与协议防封能力实测对比 (V2Ray 一键脚本 vs 传统脚本)",
    comparisonHeaders: ["核心能力维度", "传统多合一老脚本 (233boy 旧版 / 纯 IP 脚本)", "裸 Reality / 借他人域名 SNI", "本项目 VMess + WS + Nginx TLS 真站伪装"],
    comparisonRows: [
      ["纯 IP:443 抗扫描能力", "大多直接泄露证书或暴露代理端口响应", "依赖借用的外部大厂域名未被封禁", "ssl_reject_handshake 首包掐断，零证书泄露"],
      ["域名与 DNS 配置门槛", "需手工进面板删默认停靠记录、手填 A 记录", "常见偷用他人域名，一旦特征聚类即遭批量阻断", "内置 $1 独立域名与 $0 德国基金会域名 API 全自动配置"],
      ["能否套 Cloudflare CDN 救活", "TCP / UDP 直连协议无法过 Cloudflare 免费 CDN", "Reality 协议不支持套 Cloudflare 橙色云朵中转", "标准 WebSocket + TLS 443，随时点亮橙色云朵 CDN 复活"],
      ["VPS 换 IP 后自动恢复", "需重签配置或手动去域名后台改 IP", "客户端连接地址写死 IP，换 IP 需逐台改客户端", "客户端认域名不认 IP，换 IP 后 15 分钟内自动同步新 DNS"],
      ["故障自检与隐私 AI 排障", "报错需手工翻查 journalctl 与 nginx 日志", "无确定性全链路自检工具", "v2ray-ctl doctor 11 项秒级打分 + 美国零留存无审计 AI 修复"],
    ],
    faqs: [
      {
        q: "V2Ray 一键安装脚本支持哪些 Linux 系统与云服务器？",
        a: "完整支持 Ubuntu 20.04、22.04、24.04 LTS 以及 Debian 11、12、13（同时兼容 Intel/AMD x86_64 与甲骨文 Oracle Cloud ARM64 架构），搬瓦工、Vultr、DigitalOcean、AWS Lightsail、Google Cloud、阿里云国际与各类 KVM VPS 均可一键安装。",
      },
      {
        q: "为什么服务器运行 v2ray-ctl doctor 显示 11/11 全绿，手机或电脑还是连不上？",
        a: "服务器 11 项全绿说明 DNS 解析、TLS 1.3 真证书、纯 IP 防扫和本机 WebSocket 隧道均已正常运转。连不上只需查两项：第一，去云主机商网页后台的“安全组 / 防火墙”放行入站 TCP 80 与 443 端口；第二，在手机或电脑系统设置里点一次“自动同步网络时间”，保证与标准 UTC 时间误差小于 60 秒。",
      },
      {
        q: "VPS 换了新的公网 IP 之后，需要重新安装脚本吗？",
        a: "不需要重装。使用方案 A（NameSilo / Cloudflare API）或方案 B（deSEC 免费域名）部署的服务器，每 15 分钟会自动检测新公网 IP 并更新域名 DNS 记录；换完 IP 后也可 SSH 登录执行 v2ray-ctl fix 立即同步，所有手机与电脑客户端无需改任何配置。",
      },
      {
        q: "晚高峰直连丢包或特殊时期线路波动，能套 Cloudflare CDN 中转吗？",
        a: "可以直接套。VMess + WebSocket + TLS 1.3 (443 端口) 原生兼容 Cloudflare 免费 CDN。在 Cloudflare DNS 页面将该域名点成橙色云朵（Proxied），并将 SSL/TLS 加密模式设为 Full (Strict) 完全严格模式即可立即中转。",
      },
    ],
  },
  en: {
    langLabel: "English",
    switchLabel: "简体中文",
    switchHref: `${BASE_PATH}/`,
    // 59 chars exact: front-loaded with "V2Ray Server Setup & One-Click Install Script"
    metaTitle: "V2Ray Server Setup & One-Click Install Script (Ubuntu/Debian)",
    // 155 chars high-CTR English snippet
    metaDesc:
      "Install a stealth V2Ray server on Ubuntu & Debian in 60s: automated VMess AEAD + WebSocket + Nginx TLS 1.3, bare-IP scan guard, BBR, and QR client configs.",
    kicker: "UBUNTU & DEBIAN · VMESS AEAD + WS + NGINX TLS 1.3 + BBR",
    h1Main: "V2Ray Server Setup & One-Click Install Script",
    h1Accent: "Bare-IP TLS Scan Guard · Automated Domain & ECC Cert · 11-Gate Self-Healing",
    lead:
      "Why do most self-hosted V2Ray servers get their VPS IP addresses blocked within days while veteran Linux deployments stay online for years? Beginners skip proper domain DNS setup and fall back to bare-IP proxies or self-signed TLS certs that port scanners fingerprint immediately. This open-source installer automates domain DNS cleanup, Let's Encrypt ECC TLS 1.3 certificates, live open-access academic website camouflage, kernel TCP BBR, and QR code client export in one command.",
    metrics: [
      { value: "0 Cert Leak", label: "Bare-IP scans hit ssl_reject_handshake" },
      { value: "$1 / $0", label: "Automated NameSilo & German deSEC DNS" },
      { value: "11 / 11", label: "Deterministic health & anti-probe gates" },
      { value: "15 min", label: "Systemd dynamic IP sync & cert auto-heal" },
    ],
    installTabs: [
      { id: "main", label: "Mainline Install (curl)", cmd: INSTALL_COMMANDS.main },
      { id: "release", label: `Pinned Release (${RELEASE_TAG})`, cmd: INSTALL_COMMANDS.release },
      { id: "mirror", label: "GitHub.io Mirror", cmd: INSTALL_COMMANDS.mirror },
      { id: "wget", label: "Minimal OS Fallback (wget)", cmd: INSTALL_COMMANDS.wget },
    ],
    stepsTitle: "How to Install a V2Ray Server on Ubuntu or Debian (0-to-5 Checklist)",
    stepsSub: "Zero manual Nginx vhost editing or manual DNS record management required:",
    steps: [
      { step: "00", user: "Deploy an Ubuntu 20.04+ or Debian 11+ VPS and allow inbound TCP 80 & 443 in your cloud firewall", auto: "Detects x86_64 / arm64 CPU architecture, Linux release, and live public IPv4" },
      { step: "01", user: "Choose Track A ($1 NameSilo independent domain) or Track B ($0 email-activated deSEC domain)", auto: "Eliminates bare-IP proxy fingerprints and overcrowded shared SNI domains" },
      { step: "02", user: "SSH into your Linux VPS as root and run the one-click V2Ray install script above", auto: "Syncs system UTC clock (< 60s AEAD tolerance) and enables kernel TCP BBR" },
      { step: "03", user: "Paste your domain API key, or type your email once and click the activation link", auto: "Purges default registrar parking IPs, writes A record, and issues ECC P-256 TLS cert" },
      { step: "04", user: "Watch the terminal execute 11 live verification checks until 11/11 [PASS] prints", auto: "Configures ssl_reject_handshake, live academic archive proxy, and 127.0.0.1 WebSocket" },
      { step: "05", user: "Scan the terminal QR code in v2rayN, v2rayNG, Shadowrocket, or Clash Meta", auto: "Arms a 15-minute systemd timer for dynamic VPS IP DNS sync and cert renewal" },
    ],
    lanesTitle: "Three-Lane Nginx Traffic Isolation: What Active Port Scanners See",
    lanesSub: "Select an incoming network probe below to inspect how the front-gate responds:",
    lanes: [
      {
        id: "scan",
        badge: "LANE 01 · AUTOMATED BARE-IP:443 PORT SCANNER",
        tone: "crimson",
        req: "TLS ClientHello -> https://203.0.113.88:443 (missing or mismatched SNI)",
        nginx: "Matches default_server -> executes ssl_reject_handshake on",
        resp: "TLS Alert: handshake_failure (terminated at packet 1, 0 certificate bytes leaked)",
        verdict: "Scanners cannot extract your domain name or fingerprint V2Ray",
      },
      {
        id: "censor",
        badge: "LANE 02 · BROWSER OR ACTIVE CENSOR HTTPS VISIT",
        tone: "cobalt",
        req: "GET https://your-domain.top/ (valid HTTPS browser visit with matching SNI)",
        nginx: "Matches server_name -> live SNI reverse-proxy to open-access academic archive",
        resp: "HTTP/2 200 OK · Serves authentic, dynamic academic HTML and live assets",
        verdict: "Zero blank screens, zero default Nginx stubs, zero static fake-site hashes",
      },
      {
        id: "client",
        badge: "LANE 03 · AUTHORIZED V2RAY VMESS AEAD CLIENT",
        tone: "emerald",
        req: "GET https://your-domain.top/archive/stream-9f2a1c (TLS 1.3 + Upgrade: websocket + UUID)",
        nginx: "Verifies secret path + WebSocket Upgrade -> forwards to 127.0.0.1 loopback port",
        resp: "HTTP/1.1 101 Switching Protocols · Full-duplex VMess AEAD tunnel + TCP BBR",
        verdict: "V2Ray never binds to 0.0.0.0; plain HTTP GET probes on the path receive 404",
      },
    ],
    comparisonTitle: "V2Ray Deployment Architecture Comparison",
    comparisonHeaders: ["Security & Ops Dimension", "Legacy Multi-Scripts / Bare-IP", "Borrowed-SNI Reality", "This VMess + WS + Nginx TLS Camouflage Stack"],
    comparisonRows: [
      ["Bare-IP:443 Scanner Defense", "Leaks domain certificate or raw proxy port", "Depends on third-party borrowed SNI reputation", "ssl_reject_handshake drops raw IP scans with 0 cert leak"],
      ["Domain & ACME Onboarding", "Manual DNS A records & leftover parking IP errors", "Reuses third-party domains vulnerable to SNI clustering", "Automated $1 NameSilo API & $0 German deSEC DNS-01 wizard"],
      ["Cloudflare CDN Rescue Mode", "Raw TCP/UDP protocols cannot use free Cloudflare CDN", "Reality cannot proxy behind Cloudflare orange cloud", "Native WebSocket + TLS 443 supports Cloudflare Full (Strict)"],
      ["Dynamic VPS IP Recovery", "Requires manual DNS edits when VPS IP changes", "Hardcoded server IP forces manual client updates", "15-min timer auto-updates DNS A record; zero client edits"],
      ["Diagnostics & AI Repair", "Manual log digging across nginx & journalctl", "No built-in end-to-end verification suite", "11-gate v2ray-ctl doctor + US AWS zero-retention AI repair"],
    ],
    faqs: [
      {
        q: "Which Linux distributions and CPU architectures are supported?",
        a: "Ubuntu 20.04, 22.04, 24.04 LTS and Debian 11, 12, 13 on both x86_64 (Intel/AMD) and arm64 (including Oracle Cloud Ampere A1 instances).",
      },
      {
        q: "Why do clients fail to connect when v2ray-ctl doctor reports 11/11 [PASS]?",
        a: "An 11/11 server score proves DNS, ECC TLS 1.3, bare-IP SNI guard, academic camouflage, and loopback WebSocket are working. Check two external items: allow inbound TCP 80 and 443 in your cloud provider web Security Group (AWS, Oracle, GCP, Alibaba Cloud), and sync automatic network time on your phone or PC within 60 seconds of UTC.",
      },
      {
        q: "Do I need to reinstall V2Ray if my VPS public IPv4 changes?",
        a: "No. Servers configured with Track A (NameSilo / Cloudflare API) or Track B (deSEC) detect public IPv4 changes every 15 minutes and update DNS automatically, or immediately via v2ray-ctl fix.",
      },
      {
        q: "Can I put Cloudflare CDN in front of this V2Ray server?",
        a: "Yes. Toggle your Cloudflare DNS A record to Proxied (orange cloud) and set Cloudflare SSL/TLS encryption mode to Full (Strict).",
      },
    ],
  },
};

export const GUIDES: GuideArticle[] = [
  // ==================== 7 CHINESE HIGH-VOLUME CLUSTER PAGES ====================
  {
    slug: "v2rayn-windows",
    lang: "zh",
    code: "CLIENT // WINDOWS",
    navLabel: "v2rayN Windows 教程",
    anchorText: "v2rayN Windows 客户端下载安装与分流配置教程",
    seoTitle: "v2rayN下载安装与Windows配置教程 (真连接测速/分流)",
    h1: "v2rayN 下载安装与 Windows 电脑配置完整教程 (2026 新版)",
    description:
      "手把手讲解 Windows 10/11 下载安装 v2rayN 客户端、一键导入 vmess:// 节点链接、Ctrl+R 真连接延迟测速、开启 TUN/系统代理分流，以及关闭软件后浏览器断网修复方法。",
    readingTime: "5 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2rayn", "v2rayn 教程", "v2ray for windows", "v2ray windows 下载", "v2rayn 真连接延迟"],
    relatedSlugs: ["v2rayng-android", "v2ray-config", "v2ray-troubleshooting"],
    sections: [
      {
        id: "download-v2rayn-package",
        heading: "1. Windows 电脑下载 v2rayN 应该选哪个压缩包？",
        paragraphs: [
          "在 GitHub 下载 v2rayN 发行版时，新手最容易被十几个文件名绕晕。现代 64 位 Windows 10 与 Windows 11 电脑只需认准自带运行库与核心的完整包：v2rayN-windows-64-SelfContained.zip（或带 Desktop 字样的整合包），解压到任意非 C 盘系统目录即可直接双击 v2rayN.exe 运行，无需额外安装 .NET 环境。",
          "首次启动建议右键 v2rayN.exe 选择“以管理员身份运行”，这样需要开启 TUN 虚拟网卡接管全局软件流量时不会因为权限不足报错。",
        ],
        table: {
          headers: ["Windows 系统架构", "推荐安装包名称", "适用场景说明"],
          rows: [
            ["Windows 10 / 11 (64位主流电脑)", "v2rayN-windows-64-SelfContained.zip", "自带全部运行环境与 Xray/sing-box 核心，解压即用"],
            ["Surface 等高通骁龙 ARM 笔记本", "v2rayN-windows-arm64-SelfContained.zip", "原生 ARM64 编译，低功耗不卡顿"],
          ],
        },
      },
      {
        id: "import-vmess-uri",
        heading: "2. 如何将自建 V2Ray 节点一键导入 v2rayN？",
        paragraphs: [
          "如果你已使用本项目的 V2Ray 一键安装脚本部署好海外 VPS，在服务器 SSH 终端运行一行命令即可随时打印标准 vmess:// 导入链接：",
        ],
        code: {
          label: "在 VPS 终端获取 vmess:// 一键导入链接",
          lang: "bash",
          content: "v2ray-ctl info",
        },
        bullets: [
          "第 1 步：选中并复制终端打印出的整行 vmess://... 字符串。",
          "第 2 步：点击 v2rayN 主窗口空白处，直接按键盘 Ctrl + V（或点击左上角“服务器 -> 从剪贴板导入批量 URL”），节点即刻出现在列表中。",
          "第 3 步：在刚导入的节点上按回车键（或右键设为“活动服务器”），观察软件底部状态栏。",
        ],
      },
      {
        id: "real-delay-and-routing",
        heading: "3. 为什么 Ping 不通却能上网？正确测速与系统代理设置",
        paragraphs: [
          "许多海外云机房默认禁用了 ICMP Ping，导致传统 Ping 测速显示 -1ms 或超时。在 v2rayN 中请选中节点后按快捷键 Ctrl + R（测试服务器真连接延迟 / Real Delay），它会发起一次完整 TLS 1.3 + WebSocket 握手返回真实可用毫秒数。",
          "日常网页浏览只需将底部“系统代理”切换为“自动配置系统代理”，路由模式选“绕过大陆 (Whitelist)”，国内网站直连不减速，海外网站与学术库自动走加密隧道。",
        ],
        callout: {
          tone: "warn",
          title: "关掉 v2rayN 后国内网页全打不开怎么秒修？",
          body: "不要直接强制关机或杀进程。若退出后浏览器提示代理服务器拒绝连接，重新打开 v2rayN 将底部选为“清除系统代理”，或打开 Windows 设置 -> 网络和 Internet -> 代理 -> 关闭“使用代理服务器”即可瞬间恢复。",
        },
      },
      {
        id: "build-dedicated-server",
        heading: "4. 还没有稳定的独享节点？2 分钟自建多年不封服务器",
        paragraphs: [
          "网上公开分享的免费节点往往几百人挤同一台机器，晚高峰卡顿且随时失效。买一台便宜海外 Ubuntu VPS，配一个 1 美元 NameSilo 独立域名（结账用优惠码 NSCHINA 立减 $1，支付宝约 7 元）或 0 元德国 deSEC 免费域名，执行一行脚本即可拥有完全独享的满速节点：",
        ],
        code: {
          label: "在海外 Ubuntu / Debian 服务器一键搭建服务端",
          lang: "bash",
          content: INSTALL_COMMANDS.main,
        },
      },
    ],
    faqs: [
      { q: "v2rayN 显示真连接延迟 -1 (超时)，但服务器体检全绿怎么办？", a: "90% 是 Windows 电脑系统时间慢了或快了超过 60 秒。右键任务栏右下角时间 -> 调整日期和时间 -> 点击“立即同步”，VMess AEAD 要求两端 UTC 时间误差在 60 秒内。" },
    ],
  },
  {
    slug: "v2rayng-android",
    lang: "zh",
    code: "CLIENT // ANDROID",
    navLabel: "v2rayNG 安卓教程",
    anchorText: "v2rayNG 安卓 APK 下载与扫码分流配置教程",
    seoTitle: "v2rayNG安卓下载与扫码配置教程 (APK选择与分流)",
    h1: "v2rayNG 安卓手机下载、APK 架构选择与扫码配置完整指南",
    description:
      "详解安卓手机安装 v2rayNG 时如何区分 arm64-v8a 与 universal APK 安装包、扫描 VPS 终端二维码秒导节点、设置绕过局域网及大陆地址分流与排查手机连不上问题。",
    readingTime: "5 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2rayng", "v2ray ng", "v2ray android", "v2ray apk", "v2rayng 教程"],
    relatedSlugs: ["v2rayn-windows", "v2ray-ios-mac", "v2ray-troubleshooting"],
    sections: [
      {
        id: "choose-correct-apk",
        heading: "1. v2rayNG 下载哪个 APK 文件？（拒绝体积臃肿包）",
        paragraphs: [
          "在 v2rayNG 官方 GitHub Releases 页面下载安装包时，请按手机处理器架构精准选择：",
        ],
        table: {
          headers: ["APK 文件后缀", "适用安卓设备", "推荐度"],
          rows: [
            ["v2rayNG_x.x.x_arm64-v8a.apk", "2018 年至今几乎所有华为、小米、OPPO、vivo、三星、Pixel 手机", "首选（体积最小、运行最快）"],
            ["v2rayNG_x.x.x_armeabi-v7a.apk", "极老旧的 32 位安卓设备或旧电视盒子", "仅老设备备用"],
            ["v2rayNG_x.x.x_universal.apk", "不确定架构时的全兼容通用包", "体积较大，拿不准时可选"],
          ],
        },
      },
      {
        id: "scan-qr-and-routing",
        heading: "2. 扫终端二维码 3 秒导入与国内外自动分流",
        paragraphs: [
          "使用本项目一键脚本安装完成后，SSH 窗口会直接生成高对比度终端二维码（日后随时运行 v2ray-ctl info 也可重印二维码）：",
        ],
        bullets: [
          "打开手机 v2rayNG，点击右上角 + 号 -> 选择“扫描二维码”，对准电脑屏幕上的终端二维码即可一秒导入全部 TLS 1.3 与 WebSocket 参数。",
          "点击左上角三横线菜单 -> 进入“设置” -> 找到“预定义规则”，选择“绕过局域网及大陆地址”，这样微信、抖音、国内银行 App 全部走本地直连，不绕远路。",
          "返回主界面选中刚导入的节点，点击右下角圆形 V 字连接按钮（首次连接在系统弹窗点击确定授予 VPN 权限），点击底部状态栏即可实测真连接延迟。",
        ],
      },
      {
        id: "android-battery-and-clock",
        heading: "3. 安卓锁屏自动断联与时间同步排障",
        paragraphs: [
          "如果手机锁屏几分钟后节点自动断开，打开手机系统设置 -> 应用管理 -> v2rayNG -> 电池/省电策略，将其设为“无限制 / 允许后台高耗电运行”。",
          "若刚连上就显示无网络且服务器端 v2ray-ctl doctor 为 11/11 全绿，请打开手机系统“日期和时间”，关闭再重新打开“自动设置时间”，消除超过 60 秒的时钟误差。",
        ],
      },
    ],
    faqs: [
      { q: "除了 v2rayNG，安卓手机还能用哪些客户端连接本脚本节点？", a: "FlClash、Clash Meta for Android 以及 Karing 均原生兼容。运行 v2ray-ctl info 会同时输出现成的 Clash Meta (Mihomo) 单行 YAML 配置。" },
    ],
  },
  {
    slug: "v2ray-ios-mac",
    lang: "zh",
    code: "CLIENT // APPLE",
    navLabel: "iOS 小火箭与 Mac 教程",
    anchorText: "iPhone 小火箭 Shadowrocket 与 Mac 客户端配置教程",
    seoTitle: "V2Ray苹果iOS小火箭Shadowrocket与Mac客户端配置教程",
    h1: "V2Ray 苹果 iPhone / iPad (Shadowrocket 小火箭) 与 macOS 配置指南",
    description:
      "苹果全生态 V2Ray 客户端接入教程：涵盖 iOS 小火箭 Shadowrocket 与 Karing 扫码分流设置，以及 Apple Silicon M1-M4 MacBook 安装 Clash Verge Rev / FlClash / v2rayN 导入方法。",
    readingTime: "5 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray ios", "v2ray mac", "v2ray macbook", "shadowrocket 教程", "小火箭 v2ray"],
    relatedSlugs: ["v2rayn-windows", "v2rayng-android", "v2ray-config"],
    sections: [
      {
        id: "ios-shadowrocket-setup",
        heading: "1. iPhone 与 iPad：Shadowrocket (小火箭) 扫码与分流黄金配置",
        paragraphs: [
          "在 iOS 与 iPadOS 上，Shadowrocket（俗称小火箭）和开源免费的 Karing（卡링）对 VMess + WebSocket + TLS 1.3 支持最稳。请使用美区、港区等非国区 Apple ID 登录 App Store 下载正版客户端。",
        ],
        bullets: [
          "步骤 1：在服务器运行 v2ray-ctl info 显示二维码，打开 Shadowrocket 点击左上角扫码图标，一秒完成节点录入。",
          "步骤 2：将 Shadowrocket 首页中间的“全局路由 (Global Routing)”设为“配置 (Config)”（切勿长期开“代理 Proxy”，否则国内 App 也会绕行海外）。",
          "步骤 3：点击“连通性测试”，确认右侧出现绿色的 HTTPS 毫秒延迟数字后，打开顶部总开关即可。",
        ],
        callout: {
          tone: "tip",
          title: "小火箭切勿开启“允许不安全 (Allow Insecure)”",
          body: "本脚本默认签发正规 Let's Encrypt ECC P-256 真证书。保持小火箭里的“允许不安全”处于关闭状态，才能强制校验证书真伪，彻底杜绝中间人劫持。",
        },
      },
      {
        id: "macos-apple-silicon",
        heading: "2. MacBook / Mac mini (M1-M4 与 Intel) 客户端选择与导入",
        paragraphs: [
          "苹果电脑用户推荐优先选用界面清爽、支持 TUN 增强模式的 Clash Verge Rev、FlClash 或 macOS 原生版 v2rayN：",
        ],
        table: {
          headers: ["Mac 芯片类型", "安装包后缀标识", "推荐导入方式"],
          rows: [
            ["Apple Silicon (M1 / M2 / M3 / M4)", "aarch64.dmg 或 arm64.dmg", "复制 vmess:// 链接直接导入，或粘贴 v2ray-ctl info 输出的 Mihomo 配置行"],
            ["老款 Intel 处理器 Mac", "x64.dmg 或 x86_64.dmg", "同上，首次打开若提示无法验证开发者，在系统设置 -> 隐私与安全性中点“仍要打开”"],
          ],
        },
      },
    ],
    faqs: [
      { q: "没有付费买小火箭 Shadowrocket，iOS 有免费开源替代品吗？", a: "可以使用开源无广告的 Karing（非国区 App Store 免费下载），直接支持扫描本脚本生成的 vmess:// 二维码并自带国内外智能分流规则。" },
    ],
  },
  {
    slug: "v2ray-linux-openwrt",
    lang: "zh",
    code: "CLIENT // LINUX & ROUTER",
    navLabel: "Linux 与 OpenWrt 软路由",
    anchorText: "Linux 桌面与 OpenWrt 软路由透明代理配置指南",
    seoTitle: "V2Ray Linux客户端与OpenWrt软路由透明代理配置指南",
    h1: "V2Ray Linux 桌面客户端与 OpenWrt 软路由 (PassWall / OpenClash) 配置指南",
    description:
      "面向 Ubuntu/Debian/Arch Linux 桌面与 OpenWrt 软路由的全家桶透明网关教程：涵盖 v2rayA 网页端、luci-app-v2ray、PassWall 与 OpenClash 接入 VMess+WS+TLS 节点完整参数。",
    readingTime: "6 分钟精读",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray linux", "v2ray ubuntu", "openwrt v2ray", "luci-app-v2ray", "v2raya"],
    relatedSlugs: ["v2ray-config", "v2ray-troubleshooting", "free-v2ray-server"],
    sections: [
      {
        id: "linux-desktop-v2raya",
        heading: "1. Linux 桌面与开发机首选：v2rayA / FlClash / Clash Verge Rev",
        paragraphs: [
          "如果你在本地 Ubuntu、Debian、Fedora 或无桌面的远程 Linux 开发机上需要连接自建节点，最省心的方案是运行带 Web 管理界面的 v2rayA（监听本机 2017 端口）或跨平台图形客户端 FlClash：",
        ],
        bullets: [
          "在服务端执行 v2ray-ctl info 复制 vmess:// 链接。",
          "打开本地 v2rayA 网页控制台 (http://127.0.0.1:2017)，点击左上角“导入”粘贴 vmess:// 链接。",
          "在右上角“设置”中将透明代理设为“大陆白名单模式”，保存并点击左上角“就绪 -> 启动”即可接管整机终端 git、curl、docker 与浏览器流量。",
        ],
      },
      {
        id: "openwrt-router-gateway",
        heading: "2. OpenWrt 软路由透明网关接入 (PassWall / SSR-Plus / OpenClash)",
        paragraphs: [
          "在家里部署一台 x86 或 ARM OpenWrt 旁路由/主路由，可以让全家手机、电脑、Apple TV 与游戏机免装客户端自动分流。本脚本输出的节点参数与主流 OpenWrt 插件 100% 兼容：",
        ],
        table: {
          headers: ["OpenWrt 插件名称", "最简接入方法", "核对关键字段"],
          rows: [
            ["PassWall / PassWall 2", "节点列表 -> 通过 URL 添加 -> 粘贴 vmess:// 链接自动解析", "传输协议 WebSocket、开启 TLS、SNI 填你的域名、关闭不安全证书跳过"],
            ["OpenClash (Mihomo 内核)", "直接把 v2ray-ctl info 打印的 Clash Meta 单行 YAML 贴进 proxies 列表", "udp: true, tls: true, network: ws, servername 为你的域名"],
            ["luci-app-v2ray / HomeProxy", "手动或链接导入服务器域名、443 端口、UUID 与随机 ws_path", "确保软路由本身已开启 NTP 网络时间同步（误差 < 60 秒）"],
          ],
        },
        callout: {
          tone: "warn",
          title: "软路由断电重启后连不上节点的头号元凶",
          body: "许多软路由主板的电池没电或无硬件 RTC 时钟，断电重启瞬间系统时间会回到初始年份，导致 VMess AEAD 60 秒时间戳校验失败。请务必在 OpenWrt 系统 -> 系统 -> 时间同步中启用 NTP 客户端并填好国内可用 NTP 服务器（如 ntp.aliyun.com）。",
        },
      },
    ],
    faqs: [
      { q: "OpenWrt 开启代理后国内视频加载变慢怎么优化？", a: "在 PassWall 或 OpenClash 中开启绕过中国大陆 IP（China IP 绕过）并使用国内 DNS 解析大陆域名列表，海外域名才走远程代理解析防污染。" },
    ],
  },
  {
    slug: "v2ray-config",
    lang: "zh",
    code: "ARCH // CONFIG & NGINX",
    navLabel: "V2Ray 配置文件与伪装模板",
    anchorText: "V2Ray config.json 与 Nginx 真站伪装完整配置模板",
    seoTitle: "V2Ray配置文件详解：VMess+WS+TLS+Nginx防封模板",
    h1: "V2Ray 配置文件 (config.json) 与 Nginx WebSocket + TLS 1.3 真站伪装标准模板",
    description:
      "提供可直接对照核验的 V2Ray v5 服务端 config.json、客户端配置字段说明以及带 ssl_reject_handshake 纯 IP 握手拦截与海外开放学术站反代的 Nginx 生产级配置模板。",
    readingTime: "7 分钟精读",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray config", "v2ray 配置", "vmess ws tls", "v2ray nginx 配置", "ssl_reject_handshake"],
    relatedSlugs: ["free-v2ray-server", "v2ray-troubleshooting", "v2rayn-windows"],
    sections: [
      {
        id: "server-v2ray-json",
        heading: "1. V2Ray v5 服务端标准配置文件 (/usr/local/etc/v2ray/config.json)",
        paragraphs: [
          "生产环境中，V2Ray 核心绝不能直接绑定 0.0.0.0 暴露在公网网卡上，否则全网扫描器发一个畸形 HTTP 包就能识别出代理特征。标准做法是只监听本机回环地址 127.0.0.1 的随机内环端口，且全面启用 AEAD 认证（V2Ray v5 已默认移除陈旧的 alterId 非零模式）：",
        ],
        code: {
          label: "V2Ray v5 内环 WebSocket 服务端 config.json 模板",
          lang: "json",
          content: `{
  "log": {
    "loglevel": "warning"
  },
  "inbounds": [
    {
      "listen": "127.0.0.1",
      "port": 28419,
      "protocol": "vmess",
      "settings": {
        "clients": [
          {
            "id": "YOUR-GENERATED-UUID-V4"
          }
        ]
      },
      "streamSettings": {
        "network": "ws",
        "wsSettings": {
          "path": "/archive/stream-9f2a1c4b8e"
        }
      }
    }
  ],
  "outbounds": [
    {
      "protocol": "freedom",
      "tag": "direct"
    },
    {
      "protocol": "blackhole",
      "tag": "block"
    }
  ]
}`,
        },
      },
      {
        id: "nginx-anti-probe-vhost",
        heading: "2. Nginx 纯 IP 握手拦截 + 动态学术站伪装配置 (/etc/nginx/conf.d/v2ray-mode4.conf)",
        paragraphs: [
          "一份真正能连续跑上几年不封 IP 的 Nginx 配置，必须同时做到三件事：第一，未知域名或直接扫服务器纯 IP:443 时执行 ssl_reject_handshake on 零证书泄露；第二，访问你的秘密路径但未携带标准 WebSocket Upgrade 头时直接返回 404；第三，普通浏览器访问域名根目录时动态反代海外真实开放获取学术站：",
        ],
        code: {
          label: "Nginx 1.19.4+ 三层流量硬件分流完整配置模板",
          lang: "nginx",
          content: `# 1. 拦截一切纯 IP:443 扫描与未知 Host 试探（零证书信息泄露）
server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
}

# 2. 真实域名 TLS 1.3 学术站伪装与内环 WebSocket 转发
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name your-domain.top;

    ssl_certificate     /etc/v2ray-mode4/certs/fullchain.pem;
    ssl_certificate_key /etc/v2ray-mode4/certs/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;

    # 秘密路径门控：非标准 WebSocket 握手直接返 404，绝不触碰 V2Ray 核心
    location = /archive/stream-9f2a1c4b8e {
        if ($http_upgrade != "websocket") {
            return 404;
        }
        proxy_redirect off;
        proxy_pass http://127.0.0.1:28419;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 普通 HTTPS 访问动态呈现真实海外公共学术文献库
    location / {
        proxy_pass https://arxiv.org;
        proxy_ssl_server_name on;
        proxy_set_header Host arxiv.org;
        proxy_set_header Accept-Encoding "";
        proxy_redirect https://arxiv.org/ https://$host/;
    }
}`,
        },
      },
      {
        id: "automate-all-in-one-line",
        heading: "3. 不用手工复制改文件：一行脚本全自动生成并跑通 11 项体检",
        paragraphs: [
          "手工维护上面两套配置再加上申请续签 ECC 证书极易写错括号或权限。直接运行本项目的一键脚本，会在 60 秒内为你自动生成随机高熵 UUID、随机秘密路径、签发证书、渲染上述防扫配置并跑完 11 项实测校验：",
        ],
        code: {
          label: "全自动渲染上述防封配置并签发真证书",
          lang: "bash",
          content: INSTALL_COMMANDS.main,
        },
      },
    ],
    faqs: [
      { q: "为什么不建议把 WebSocket 路径设成常见的 /ray 或 /v2ray？", a: "固定写成 /ray 或 /ws 会降低试探门槛。脚本默认使用学术目录前缀加 10 位随机十六进制串（如 /archive/stream-9f2a1c4b8e），配合非 Upgrade 返 404 门控，外部无法枚举出真实路径。" },
    ],
  },
  {
    slug: "free-v2ray-server",
    lang: "zh",
    code: "GUIDE // $0 & $1 SETUP",
    navLabel: "免费自建节点与 $1 域名",
    anchorText: "0 元免费域名与 1 美元独立域名自建独享 V2Ray 节点教程",
    seoTitle: "0元免费自建V2Ray独享节点教程 (免费VPS与域名签证书)",
    h1: "如何低成本或 0 元自建独享 V2Ray 节点？（告别危险的公共免费节点）",
    description:
      "剖析网上公开免费 vmess 节点的流量劫持与秒封原因，手把手教你用免费云主机额度配合 0 元德国 deSEC 基金会域名或 1 美元 NameSilo 支付宝独立域名搭建专属高速服务器。",
    readingTime: "6 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["免费 v2ray 节点", "free v2ray server", "namesilo 优惠码", "免费域名 v2ray", "自建梯子"],
    relatedSlugs: ["v2ray-config", "v2rayn-windows", "v2rayng-android"],
    sections: [
      {
        id: "public-free-nodes-risk",
        heading: "1. 为什么网上公开的“每日免费 V2Ray 订阅节点”既卡又不安全？",
        paragraphs: [
          "搜索免费节点的读者常遇到两件事：一是导入几十个公开 vmess 链接，能通的不到两个，晚高峰看网页都转圈；二是所有流量都经过陌生人的出口服务器，一旦出口机做嗅探或注入，明文请求与登录状态毫无隐私可言。",
          "其实你自己完全可以用 0 元或 1 美元的成本，在正规大厂云主机上搭一台只有你自己掌握密钥的私人服务器。",
        ],
      },
      {
        id: "zero-dollar-desec-domain",
        heading: "2. 0 元方案：免费云主机 + 德国 deSEC 安全基金会免费域名 (*.dedyn.io)",
        paragraphs: [
          "如果你已申请甲骨文永久免费 ARM 云主机（Oracle Cloud Free Tier）、AWS 12 个月免费 EC2 或 Google Cloud 赠金机器，连域名都不必花钱：本脚本原生打通了德国非营利网络安全基金会 deSEC.io 的注册接口（已进入 Mozilla 公共后缀列表 PSL，独享每周 50 张真证书额度并默认开启 DNSSEC）。",
        ],
        bullets: [
          "SSH 登录你的免费 Ubuntu / Debian 实例，运行一键安装命令后选 2（deSEC 0 元免费域名）。",
          "在终端输入一次你的常用邮箱，去收件箱点一下激活链接。",
          "脚本自动监测到激活后，立即通过 DNS-01 接口替你签好 Let's Encrypt ECC 真证书（就算云主机封了 80 端口也照样一次成功）。",
        ],
      },
      {
        id: "one-dollar-namesilo-independent",
        heading: "3. 多年稳用主力方案：1 美元 NameSilo 独立顶级域名（支付宝约 7 元）",
        paragraphs: [
          "如果你想长期当作主力工作节点连续跑上两三年，强烈建议花 1 美元注册一个完全属于你自己的独立顶级域名（信誉 100% 独立，无任何他人共用根后缀）：",
        ],
        bullets: [
          "打开 NameSilo 优惠入口 https://www.namesilo.com/?rid=041c026wk 搜索 .top 或 .sbs 等冷门后缀（首年约 $1.88，自带永久免费 WHOIS 隐私保护）。",
          "在结账页 Promo / Coupon Code 填入专属优惠码 NSCHINA 立减 $1.00（最低实付 $1.00，直接选 Alipay 支付宝扫码付款）。",
          "在 NameSilo 后台 API Manager (https://www.namesilo.com/account_api.php) 生成一串 API Key，安装脚本选 1 粘贴该 Key，脚本会自动删净 NameSilo 默认自带的广告停靠 IP 并签好真证书。",
        ],
        code: {
          label: "NameSilo 结账立减 $1.00 专属优惠码",
          lang: "text",
          content: "NSCHINA",
        },
      },
    ],
    faqs: [
      { q: "甲骨文 ARM64 (aarch64) 免费服务器能直接跑这个一键脚本吗？", a: "100% 原生支持！脚本会自动识别 aarch64 / arm64 架构并拉取对应的 V2Ray v5 ARM64 核心与 BBR 加速参数。注意在甲骨文网页后台的“虚拟云网络 -> 安全列表”里放行入站 TCP 80 与 443 端口即可。" },
    ],
  },
  {
    slug: "v2ray-troubleshooting",
    lang: "zh",
    code: "OPS // DOCTOR & AI REPAIR",
    navLabel: "连不上与封 IP 排障手册",
    anchorText: "V2Ray 连不上与换 IP 自动同步 DNS 排障手册",
    seoTitle: "V2Ray连不上与IP被封排障手册 (11项体检与换IP同步)",
    h1: "V2Ray 连不上、超时或 VPS 换 IP 怎么排查修复？(11 项自愈与零留存 AI 手册)",
    description:
      "系统梳理自建 V2Ray 节点连不上的全链路排查法：使用 v2ray-ctl doctor 3 秒定位防火墙安全组、60 秒时钟偏移、证书过期或换 IP 解析失步，并用美国零留存无审计 AI 自动修复。",
    readingTime: "6 分钟精读",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray 连不上", "vps ip 被封", "v2ray 超时 排查", "vps 换ip 域名同步", "v2ray-ctl doctor"],
    relatedSlugs: ["v2ray-config", "v2rayn-windows", "free-v2ray-server"],
    sections: [
      {
        id: "three-second-doctor-audit",
        heading: "1. 先跑一行 11 项确定性体检，3 秒分清是服务端还是客户端问题",
        paragraphs: [
          "遇到客户端超时或打不开网页，千万别盲目重装系统。SSH 登录服务器执行一行体检命令，系统会对时钟、BBR、公网 DNS 对齐、证书余量、内环进程、纯 IP 防扫、学术伪装页、404 门控和本机 WebSocket 101 握手逐条实测：",
        ],
        code: {
          label: "在 VPS 上运行 11 项全链路体检与一键幂等自愈",
          lang: "bash",
          content: `v2ray-ctl doctor    # 3 秒定位哪一层未通过
v2ray-ctl fix       # 自动校准时间、更新换 IP 后的 DNS 解析、续签证书并重启服务`,
        },
        table: {
          headers: ["体检现象", "真实原因定位", "一招解决动作"],
          rows: [
            ["11/11 全绿，但手机电脑全超时", "云厂商网页防火墙安全组拦了 443，或客户端本机时间偏了 > 60 秒", "去云后台安全组放行 TCP 80/443，并在手机电脑点“自动同步时间”"],
            ["03. dns_ipv4_alignment 报 FAIL", "你的 VPS 刚换了新公网 IP，域名还指着旧 IP", "运行一行 v2ray-ctl fix，自动通过 DNS API 秒级改指新 IP"],
            ["01. utc_clock_sync 报 FAIL", "VPS 系统时间漂移超过 60 秒触发 AEAD 拒连", "运行 v2ray-ctl fix 自动校准 systemd-timesyncd 标准 UTC 时间"],
          ],
        },
      },
      {
        id: "us-zero-retention-ai-doctor",
        heading: "2. 看不懂报错日志？启用美国 AWS 零留存无审计中文 AI 检修",
        paragraphs: [
          "用国内大模型排查 V2Ray 报错既要绑定国内实名手机号，又动辄触发敏感词拒答。本脚本的 v2ray-ctl chat 专门对接部署在美国 AWS 零日志、零数据留存环境上的 Morse 推理接口（注册即送免费体验额度，免手机实名）：",
        ],
        bullets: [
          "点击专属入口注册领取免费排障额度：https://trymorse.ai/r/7umqje95",
          "在控制台 https://console.trymorse.ai 生成 sk_morse_ 开头的 API 密钥，运行 v2ray-ctl chat 粘贴保存（本机 0600 严格权限）。",
          "内置三道本地代码护栏：发往模型前强制抹除 UUID 与令牌、仅允许执行只读诊断与 v2ray-ctl fix 白名单命令、每次修复后必须重跑 11 项体检全绿才允许回报修好。",
        ],
      },
    ],
    faqs: [
      { q: "如何判断我的 VPS IP 是不是在搬买来之前就已经被封了？", a: "如果能正常 SSH 登录海外 VPS，说明 IP 本身没被彻底阻断；若 SSH 都连不上但云后台显示机器开机运行中，说明该 IP 的 22 端口在国内受阻，可在云面板免费更换一个新弹性公网 IP，再通过控制台执行 v2ray-ctl fix 自动把域名同步到新 IP。" },
    ],
  },

  // ==================== 7 ENGLISH HIGH-VOLUME CLUSTER PAGES ====================
  {
    slug: "v2rayn-windows",
    lang: "en",
    code: "CLIENT // WINDOWS",
    navLabel: "v2rayN for Windows",
    anchorText: "v2rayN for Windows download, setup, and routing guide",
    seoTitle: "v2rayN for Windows Setup Guide: Download, Config & Routing",
    h1: "v2rayN for Windows 10 & 11: Download, VMess Setup & Split-Routing Guide",
    description:
      "Step-by-step guide to downloading the right v2rayN Windows 64-bit package, importing vmess:// server URIs, testing Real Delay (Ctrl+R), enabling TUN mode, and fixing proxy disconnects.",
    readingTime: "5 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2rayn", "v2ray for windows", "v2ray windows", "download v2ray for windows", "v2rayn setup"],
    relatedSlugs: ["v2rayng-android", "v2ray-config", "v2ray-troubleshooting"],
    sections: [
      {
        id: "download-v2rayn-package",
        heading: "1. Which v2rayN ZIP File Should You Download on Windows?",
        paragraphs: [
          "Official v2rayN GitHub releases list over a dozen archives. On modern 64-bit Windows 10 and Windows 11 PCs, pick v2rayN-windows-64-SelfContained.zip (or the Desktop bundle): it includes the required .NET runtime and proxy cores out of the box with zero extra installers.",
          "Extract the archive to a permanent folder (such as D:\\Tools\\v2rayN) and launch v2rayN.exe as Administrator whenever you plan to use TUN virtual network adapter mode.",
        ],
        table: {
          headers: ["Windows Architecture", "Recommended Release Archive", "Notes"],
          rows: [
            ["Windows 10 / 11 (x64 Intel & AMD)", "v2rayN-windows-64-SelfContained.zip", "Includes .NET runtime and Xray/sing-box cores; extract and run"],
            ["Windows on ARM (Snapdragon PCs)", "v2rayN-windows-arm64-SelfContained.zip", "Native ARM64 build for low battery overhead"],
          ],
        },
      },
      {
        id: "import-vmess-uri",
        heading: "2. How to Import Your V2Ray Server into v2rayN in 3 Seconds",
        paragraphs: [
          "After deploying your Linux server with our one-click script, print your connection URI at any time over SSH:",
        ],
        code: {
          label: "Print your vmess:// URI on the Linux VPS",
          lang: "bash",
          content: "v2ray-ctl info",
        },
        bullets: [
          "Copy the entire vmess://... line from your SSH terminal.",
          "Focus the v2rayN window on Windows and press Ctrl + V (or click Servers -> Import bulk URL from clipboard).",
          "Highlight the imported server and press Enter to set it as your active server.",
        ],
      },
      {
        id: "real-delay-and-routing",
        heading: "3. Real Delay Testing (Ctrl+R) & Fixing Browser Offline After Exit",
        paragraphs: [
          "Many cloud datacenters drop ICMP echo requests, making standard Ping tests report -1ms even on healthy servers. Press Ctrl + R in v2rayN to run a Real Delay HTTPS handshake test over your TLS 1.3 WebSocket tunnel.",
          "At the bottom bar, set System Proxy to Set system proxy and Routing to Bypass Mainland / LAN so local traffic stays direct.",
        ],
        callout: {
          tone: "warn",
          title: "Browsers Offline After Force-Closing v2rayN?",
          body: "If Windows loses power or v2rayN is killed abruptly, Windows System Proxy can stay pointed at an inactive local port. Open Windows Settings -> Network & Internet -> Proxy and toggle Use a proxy server off.",
        },
      },
    ],
    faqs: [
      { q: "Why does Real Delay (Ctrl+R) return -1 timeout even when my VPS passes 11/11 checks?", a: "VMess AEAD requires your Windows PC clock to match UTC within 60 seconds. Right-click the Windows taskbar clock -> Adjust date and time -> click Sync now." },
    ],
  },
  {
    slug: "v2rayng-android",
    lang: "en",
    code: "CLIENT // ANDROID",
    navLabel: "v2rayNG for Android",
    anchorText: "v2rayNG Android APK download and QR code configuration guide",
    seoTitle: "v2rayNG Android Setup Guide: APK Download & QR Config",
    h1: "v2rayNG for Android: Correct APK Architecture, QR Import & Split-Tunneling",
    description:
      "How to pick the right v2rayNG arm64-v8a APK for Android, scan your Linux VPS terminal QR code, configure LAN/domestic bypass routing rules, and prevent background disconnects.",
    readingTime: "5 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2rayng", "v2ray ng", "v2ray android", "v2ray apk", "v2rayng github"],
    relatedSlugs: ["v2rayn-windows", "v2ray-ios-mac", "v2ray-troubleshooting"],
    sections: [
      {
        id: "choose-correct-apk",
        heading: "1. Which v2rayNG APK Should You Install?",
        paragraphs: [
          "Instead of installing the bloated universal APK, match your phone's CPU architecture for smaller size and faster startup:",
        ],
        table: {
          headers: ["APK Filename Suffix", "Target Android Devices", "Recommendation"],
          rows: [
            ["v2rayNG_x.x.x_arm64-v8a.apk", "Virtually all modern phones (Samsung, Pixel, Xiaomi, OnePlus, 2018+)", "Recommended (smallest & fastest)"],
            ["v2rayNG_x.x.x_armeabi-v7a.apk", "Legacy 32-bit Android phones and older TV boxes", "Legacy hardware only"],
            ["v2rayNG_x.x.x_universal.apk", "Fallback fat binary containing all ABIs", "Use only if unsure"],
          ],
        },
      },
      {
        id: "scan-qr-and-routing",
        heading: "2. Scanning the Terminal QR Code & Enabling Split-Routing",
        paragraphs: [
          "Run v2ray-ctl info on your Ubuntu or Debian server to display the terminal QR code, then:",
        ],
        bullets: [
          "Tap the + icon in the top-right corner of v2rayNG and choose Import config from QRcode.",
          "Open Settings -> Predefined rules and select Bypass LAN and mainland/domestic addresses so local apps stay direct.",
          "Tap the floating V button at the bottom right to connect, then tap the bottom status bar to test real HTTPS latency.",
        ],
      },
      {
        id: "android-battery-and-clock",
        heading: "3. Preventing Lock-Screen Drops & 60-Second Clock Drift",
        paragraphs: [
          "If Android kills the tunnel when your screen locks, open Android Settings -> Apps -> v2rayNG -> Battery and select Unrestricted.",
          "If connections fail immediately while v2ray-ctl doctor is 11/11 green on the server, toggle Automatic date & time off and back on in Android system settings.",
        ],
      },
    ],
    faqs: [
      { q: "Which other Android clients work with this V2Ray server?", a: "FlClash, Clash Meta for Android, and Karing work out of the box using either the vmess:// QR code or the single-line Mihomo YAML output from v2ray-ctl info." },
    ],
  },
  {
    slug: "v2ray-ios-mac",
    lang: "en",
    code: "CLIENT // APPLE",
    navLabel: "V2Ray on iOS & macOS",
    anchorText: "V2Ray on iOS (Shadowrocket) and macOS client setup guide",
    seoTitle: "V2Ray on iOS & macOS: Shadowrocket & Clash Setup Guide",
    h1: "How to Set Up V2Ray on iPhone, iPad (Shadowrocket / Karing) & macOS",
    description:
      "Complete Apple ecosystem guide for connecting iPhone, iPad, and Apple Silicon / Intel Macs to a VMess + WebSocket + TLS 1.3 server using Shadowrocket, Karing, and Clash Verge Rev.",
    readingTime: "5 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray ios", "v2ray mac", "v2ray macbook", "shadowrocket v2ray", "clash verge rev mac"],
    relatedSlugs: ["v2rayn-windows", "v2rayng-android", "v2ray-config"],
    sections: [
      {
        id: "ios-shadowrocket-setup",
        heading: "1. iPhone & iPad Setup with Shadowrocket or Karing",
        paragraphs: [
          "Shadowrocket (paid App Store client) and Karing (free open-source App Store client) offer rock-solid support for VMess AEAD + WebSocket + TLS 1.3 on iOS and iPadOS.",
        ],
        bullets: [
          "Run v2ray-ctl info on your VPS to display the QR code, then tap the top-left scanner icon in Shadowrocket or Karing.",
          "Set Global Routing on the home screen to Config so split-tunneling rules route local traffic directly.",
          "Tap Connectivity Test to verify HTTPS latency before toggling the master VPN switch.",
        ],
        callout: {
          tone: "tip",
          title: "Keep Allow Insecure Disabled",
          body: "Because our installer provisions genuine Let's Encrypt ECC P-256 certificates, never enable Allow Insecure in Shadowrocket; strict TLS verification protects against active MITM tampering.",
        },
      },
      {
        id: "macos-apple-silicon",
        heading: "2. macOS Setup (Apple Silicon M1-M4 & Intel MacBooks)",
        paragraphs: [
          "On macOS, Clash Verge Rev, FlClash, and v2rayN for macOS provide both system proxy and low-level TUN routing:",
        ],
        table: {
          headers: ["Mac Processor", "Installer Build", "Fastest Import Method"],
          rows: [
            ["Apple Silicon (M1 / M2 / M3 / M4)", "aarch64.dmg / arm64.dmg", "Import vmess:// URI or paste the single-line Mihomo YAML from v2ray-ctl info"],
            ["Intel Mac", "x64.dmg / x86_64.dmg", "Same import flow; approve unsigned open-source builds in System Settings -> Privacy & Security"],
          ],
        },
      },
    ],
    faqs: [
      { q: "What is the best free iOS V2Ray app if I do not own Shadowrocket?", a: "Karing is free, ad-free, and directly scans the vmess:// QR code generated by v2ray-ctl info." },
    ],
  },
  {
    slug: "v2ray-linux-openwrt",
    lang: "en",
    code: "CLIENT // LINUX & ROUTER",
    navLabel: "Linux & OpenWrt Router",
    anchorText: "V2Ray on Linux desktop and OpenWrt router setup guide",
    seoTitle: "V2Ray on Linux & OpenWrt Router (luci-app-v2ray / PassWall)",
    h1: "How to Configure V2Ray Client on Linux Desktop & OpenWrt Routers",
    description:
      "Connect Ubuntu/Debian/Arch Linux workstations (v2rayA, FlClash) and OpenWrt home routers (PassWall, OpenClash, luci-app-v2ray) as a transparent LAN gateway.",
    readingTime: "6 min read",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray linux", "v2ray ubuntu", "openwrt v2ray", "luci-app-v2ray", "v2raya setup"],
    relatedSlugs: ["v2ray-config", "v2ray-troubleshooting", "free-v2ray-server"],
    sections: [
      {
        id: "linux-desktop-v2raya",
        heading: "1. Linux Workstation & Headless Client Setup via v2rayA",
        paragraphs: [
          "On Linux desktops or headless devboxes, v2rayA provides a lightweight local web UI on port 2017 with transparent nftables/iptables routing:",
        ],
        bullets: [
          "Copy the vmess:// URI from your server using v2ray-ctl info.",
          "Open http://127.0.0.1:2017 in your browser, click Import, and paste the vmess:// URI.",
          "Enable Transparent Proxy in Settings to route CLI tools (git, curl, docker) and browsers cleanly.",
        ],
      },
      {
        id: "openwrt-router-gateway",
        heading: "2. OpenWrt Transparent LAN Router Setup (PassWall / OpenClash / luci-app-v2ray)",
        paragraphs: [
          "Running V2Ray on an OpenWrt router covers every smart TV, console, and mobile device on your Wi-Fi without per-device apps:",
        ],
        table: {
          headers: ["OpenWrt Package", "Import Workflow", "Critical Verification Fields"],
          rows: [
            ["PassWall / PassWall 2", "Node List -> Add via URL -> Paste vmess:// URI", "Transport: WebSocket, TLS: enabled, SNI: your domain, AllowInsecure: off"],
            ["OpenClash (Mihomo Core)", "Paste the single-line YAML from v2ray-ctl info under proxies:", "udp: true, tls: true, network: ws, servername matching your domain"],
            ["luci-app-v2ray / HomeProxy", "Enter domain, port 443, UUID, and secret ws_path", "Ensure OpenWrt NTP client syncs UTC before starting V2Ray"],
          ],
        },
        callout: {
          tone: "warn",
          title: "Fix Router Power-Loss Clock Reset Before Connecting",
          body: "Most OpenWrt routers lack a battery-backed RTC clock and boot with an outdated timestamp after power outages, causing VMess AEAD 60s auth failures. Enable NTP client sync under System -> System -> Time Synchronization.",
        },
      },
    ],
    faqs: [
      { q: "Does VMess over WebSocket + TLS support UDP gaming and DNS queries on OpenWrt?", a: "Yes. V2Ray multiplexes UDP packets cleanly inside the authenticated WebSocket TLS tunnel (udp: true is pre-enabled in our Clash Meta output)." },
    ],
  },
  {
    slug: "v2ray-config",
    lang: "en",
    code: "ARCH // CONFIG & NGINX",
    navLabel: "V2Ray Config & Nginx JSON",
    anchorText: "V2Ray config.json and Nginx WebSocket TLS 1.3 configuration templates",
    seoTitle: "V2Ray Config Guide: VMess + WebSocket + Nginx TLS 1.3 JSON",
    h1: "V2Ray Configuration Guide: Production config.json & Nginx TLS 1.3 Camouflage",
    description:
      "Auditable V2Ray v5 server config.json and Nginx TLS 1.3 reverse-proxy templates featuring ssl_reject_handshake bare-IP protection, 404 path isolation, and live academic site camouflage.",
    readingTime: "7 min read",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray config", "v2ray configuration", "vmess", "v2ray nginx websocket tls", "ssl_reject_handshake"],
    relatedSlugs: ["free-v2ray-server", "v2ray-troubleshooting", "v2rayn-windows"],
    sections: [
      {
        id: "server-v2ray-json",
        heading: "1. Production V2Ray v5 Server Configuration (/usr/local/etc/v2ray/config.json)",
        paragraphs: [
          "Never bind V2Ray directly to 0.0.0.0 on a public interface. Binding exclusively to 127.0.0.1 on a randomized loopback port ensures external port scanners can only interact with Nginx:",
        ],
        code: {
          label: "V2Ray v5 Loopback WebSocket Server config.json",
          lang: "json",
          content: `{
  "log": {
    "loglevel": "warning"
  },
  "inbounds": [
    {
      "listen": "127.0.0.1",
      "port": 28419,
      "protocol": "vmess",
      "settings": {
        "clients": [
          {
            "id": "YOUR-GENERATED-UUID-V4"
          }
        ]
      },
      "streamSettings": {
        "network": "ws",
        "wsSettings": {
          "path": "/archive/stream-9f2a1c4b8e"
        }
      }
    }
  ],
  "outbounds": [
    {
      "protocol": "freedom",
      "tag": "direct"
    },
    {
      "protocol": "blackhole",
      "tag": "block"
    }
  ]
}`,
        },
      },
      {
        id: "nginx-anti-probe-vhost",
        heading: "2. Three-Lane Nginx TLS 1.3 Front-Gate (/etc/nginx/conf.d/v2ray-mode4.conf)",
        paragraphs: [
          "To survive automated internet sweeps for years, Nginx must reject raw-IP TLS handshakes before sending a certificate, return 404 to non-WebSocket HTTP requests on the secret path, and proxy a real open-access academic site at the domain root:",
        ],
        code: {
          label: "Nginx 1.19.4+ Bare-IP Guard & Academic Camouflage Template",
          lang: "nginx",
          content: `# 1. Drop all raw IP:443 scans & unknown SNI probes with zero certificate leakage
server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
}

# 2. Authenticated SNI vhost with WS tunnel & live academic reverse-proxy
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name your-domain.top;

    ssl_certificate     /etc/v2ray-mode4/certs/fullchain.pem;
    ssl_certificate_key /etc/v2ray-mode4/certs/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;

    location = /archive/stream-9f2a1c4b8e {
        if ($http_upgrade != "websocket") {
            return 404;
        }
        proxy_redirect off;
        proxy_pass http://127.0.0.1:28419;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        proxy_pass https://arxiv.org;
        proxy_ssl_server_name on;
        proxy_set_header Host arxiv.org;
        proxy_set_header Accept-Encoding "";
        proxy_redirect https://arxiv.org/ https://$host/;
    }
}`,
        },
      },
      {
        id: "automate-all-in-one-line",
        heading: "3. Generate, Provision ECC TLS & Audit Automatically in One Command",
        paragraphs: [
          "Instead of editing JSON and Nginx files by hand, run our automated installer to randomize ports and paths, issue Let's Encrypt ECC P-256 certs, render these exact files, and verify all 11 health gates:",
        ],
        code: {
          label: "One-Click Automated Deployment on Ubuntu & Debian",
          lang: "bash",
          content: INSTALL_COMMANDS.main,
        },
      },
    ],
    faqs: [
      { q: "Why randomize the WebSocket path instead of using /ws or /v2ray?", a: "Predictable paths like /ws or /ray are probed by default scanner dictionaries. Combining a high-entropy path with Nginx non-Upgrade 404 filtering hides the endpoint completely." },
    ],
  },
  {
    slug: "free-v2ray-server",
    lang: "en",
    code: "GUIDE // $0 & $1 SERVER",
    navLabel: "Build a Free V2Ray Server",
    anchorText: "how to build a free private V2Ray server with a $0 or $1 domain",
    seoTitle: "How to Build a Free V2Ray Server ($0 Domain & Free Tier VPS)",
    h1: "How to Build Your Own Free V2Ray Server ($0 deSEC Domain or $1 Independent TLD)",
    description:
      "Avoid unsafe public free vmess:// lists: combine a free-tier cloud Linux instance (Oracle Cloud / AWS / GCP) with an automated $0 German deSEC domain or $1 NameSilo TLD in 60 seconds.",
    readingTime: "6 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["free v2ray server", "free vmess", "free v2ray config", "namesilo promo code", "desec free domain"],
    relatedSlugs: ["v2ray-config", "v2rayn-windows", "v2rayng-android"],
    sections: [
      {
        id: "public-free-nodes-risk",
        heading: "1. Why Public Free V2Ray Config Lists Are Slow and Unsafe",
        paragraphs: [
          "Scraped public free vmess:// aggregator lists suffer from extreme congestion, constant IP blocks, and untrusted exit operators capable of inspecting unencrypted metadata. Deploying your own private V2Ray instance on a free-tier cloud VM gives you dedicated bandwidth and sole cryptographic control.",
        ],
      },
      {
        id: "zero-dollar-desec-domain",
        heading: "2. The $0 Stack: Free-Tier Linux VM + German deSEC Foundation Domain (*.dedyn.io)",
        paragraphs: [
          "Pair an Oracle Cloud Always-Free ARM64 instance (or AWS/GCP free-tier Ubuntu VM) with option 2 in our installer: automated registration with the German non-profit cybersecurity foundation deSEC.io (listed on the Mozilla Public Suffix List with full DNSSEC and 50 Let's Encrypt certs/week):",
        ],
        bullets: [
          "SSH into your Ubuntu or Debian VM and run the one-click install script, then choose option 2.",
          "Type your email address once in the terminal and click the confirmation email link.",
          "The script automatically mints a permanent DNS token and signs your Let's Encrypt ECC TLS 1.3 cert via DNS-01 (even if port 80 is blocked).",
        ],
      },
      {
        id: "one-dollar-namesilo-independent",
        heading: "3. Multi-Year Production Upgrade: $1 NameSilo Independent TLD",
        paragraphs: [
          "For long-term daily reliability with 100% isolated root domain reputation and free lifetime WHOIS privacy:",
        ],
        bullets: [
          "Visit https://www.namesilo.com/?rid=041c026wk and add an affordable extension like .top or .sbs (~$1.88/year) to your cart.",
          "Apply checkout promo code NSCHINA for $1.00 off ($1.00 net cost; supports cards, PayPal, and Alipay).",
          "Generate an API key in NameSilo API Manager (https://www.namesilo.com/account_api.php) and paste it into option 1 of the installer to auto-purge default parking IPs and bind your server.",
        ],
        code: {
          label: "NameSilo $1.00 Off Checkout Promo Code",
          lang: "text",
          content: "NSCHINA",
        },
      },
    ],
    faqs: [
      { q: "Does this script run natively on Oracle Cloud Always-Free Ampere ARM64 instances?", a: "Yes. Both x86_64 and arm64 (aarch64) are supported out of the box. Remember to allow inbound TCP 80 and 443 in your Oracle Cloud VCN Security List." },
    ],
  },
  {
    slug: "v2ray-troubleshooting",
    lang: "en",
    code: "OPS // DOCTOR & AI REPAIR",
    navLabel: "Troubleshooting & Auto-Heal",
    anchorText: "V2Ray connection troubleshooting and 11-gate self-healing manual",
    seoTitle: "V2Ray Troubleshooting: Fix Timeouts, Clock Skew & IP Blocks",
    h1: "V2Ray Troubleshooting Guide: Fix Connection Timeouts, AEAD Clock Skew & Dynamic IP Drift",
    description:
      "Diagnose V2Ray connection timeouts in 3 seconds with v2ray-ctl doctor: fix cloud security groups, 60-second UTC clock drift, dynamic VPS IP DNS updates, and run zero-retention AI repair.",
    readingTime: "6 min read",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: ["v2ray troubleshooting", "v2ray connection timeout", "vmess aead clock sync", "v2ray-ctl doctor"],
    relatedSlugs: ["v2ray-config", "v2rayn-windows", "free-v2ray-server"],
    sections: [
      {
        id: "three-second-doctor-audit",
        heading: "1. Run the 11-Gate Deterministic Doctor Audit First",
        paragraphs: [
          "Before editing configs or reinstalling your OS, run v2ray-ctl doctor over SSH to test all 11 layers (UTC clock drift, BBR, public DNS alignment, ECC cert validity, loopback listener, bare-IP SNI rejection, academic camouflage HTTP 200, 404 probe guard, and local WebSocket 101 upgrade):",
        ],
        code: {
          label: "3-Second Server Audit & Idempotent Auto-Repair",
          lang: "bash",
          content: `v2ray-ctl doctor    # Pinpoint exact failing layer in 3 seconds
v2ray-ctl fix       # Sync clock, update dynamic IP in DNS, renew certs & reload`,
        },
        table: {
          headers: ["Observed Symptom", "Root Cause", "Exact Fix"],
          rows: [
            ["11/11 [PASS] on VPS, client times out", "Cloud web firewall blocking TCP 443, or client clock skewed > 60s", "Open TCP 80/443 in cloud Security Group & sync client network time"],
            ["03. dns_ipv4_alignment FAIL", "VPS public IPv4 changed; domain still points to old IP", "Run v2ray-ctl fix to push current IPv4 via NameSilo/deSEC/Cloudflare API"],
            ["01. utc_clock_sync FAIL", "VPS UTC clock drifted > 60s, breaking VMess AEAD auth", "Run v2ray-ctl fix to resync systemd-timesyncd"],
          ],
        },
      },
      {
        id: "us-zero-retention-ai-doctor",
        heading: "2. US AWS Zero-Retention Uncensored AI Repair (v2ray-ctl chat)",
        paragraphs: [
          "Need interactive log analysis without domestic phone KYC or proxy censorship refusals? v2ray-ctl chat connects to Morse on US AWS zero-log, zero-retention infrastructure:",
        ],
        bullets: [
          "Claim free signup troubleshooting credits: https://trymorse.ai/r/7umqje95",
          "Create an sk_morse_ API key in https://console.trymorse.ai and paste it into v2ray-ctl chat (stored locally with 0600 permissions).",
          "Protected by three local code guardrails: automatic UUID/token redaction before outbound requests, strict read-only + v2ray-ctl fix command allowlist, and mandatory 11/11 post-fix re-verification.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use v2ray-ctl doctor and automatic dynamic IP DNS sync without an AI API key?", a: "Yes. All 11 health checks, the 15-minute systemd timer, and automatic DNS IPv4 updates run 100% locally in Python with zero external AI dependency." },
    ],
  },
];

export function getGuidesByLang(lang: Lang): GuideArticle[] {
  return GUIDES.filter((g) => g.lang === lang);
}

export function getGuide(lang: Lang, slug: string): GuideArticle {
  const hit = GUIDES.find((g) => g.lang === lang && g.slug === slug);
  if (!hit) throw new Error(`Guide not found: ${lang}/${slug}`);
  return hit;
}

export function guideHref(lang: Lang, slug: string): string {
  return lang === "zh" ? `${BASE_PATH}/${slug}/` : `${BASE_PATH}/en/${slug}/`;
}

export function renderGuideMarkdown(g: GuideArticle): string {
  const lines: string[] = [];
  const url = `${SITE_ORIGIN}${guideHref(g.lang, g.slug)}`;
  lines.push(`# ${g.h1}`);
  lines.push("");
  lines.push(`> ${g.description}`);
  lines.push("");
  lines.push(`- Canonical URL: ${url}`);
  lines.push(`- GitHub Repository: ${REPO_URL}`);
  lines.push(`- Latest Release: ${REPO_URL}/releases/tag/${RELEASE_TAG}`);
  lines.push("");
  for (const s of g.sections) {
    lines.push(`## ${s.heading}`);
    lines.push("");
    for (const p of s.paragraphs) {
      lines.push(p);
      lines.push("");
    }
    if (s.bullets) {
      for (const b of s.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push("");
    }
    if (s.table) {
      lines.push(`| ${s.table.headers.join(" | ")} |`);
      lines.push(`| ${s.table.headers.map(() => ":---").join(" | ")} |`);
      for (const r of s.table.rows) {
        lines.push(`| ${r.join(" | ")} |`);
      }
      lines.push("");
    }
    if (s.code) {
      lines.push("```" + s.code.lang);
      lines.push(s.code.content);
      lines.push("```");
      lines.push("");
    }
    if (s.callout) {
      lines.push(`> **${s.callout.title}**: ${s.callout.body}`);
      lines.push("");
    }
  }
  if (g.faqs.length > 0) {
    lines.push(g.lang === "zh" ? "## 常见问题" : "## Frequently Asked Questions");
    lines.push("");
    for (const f of g.faqs) {
      lines.push(`### ${f.q}`);
      lines.push(f.a);
      lines.push("");
    }
  }
  return lines.join("\n").trim() + "\n";
}

export function renderHomeMarkdown(lang: Lang): string {
  const h = HOME_DATA[lang];
  const guides = getGuidesByLang(lang);
  const lines: string[] = [];
  lines.push(`# ${h.h1Main}`);
  lines.push("");
  lines.push(h.lead);
  lines.push("");
  lines.push(lang === "zh" ? "## 一键安装命令 (Ubuntu 20.04+ / Debian 11+)" : "## One-Click Install Command (Ubuntu 20.04+ / Debian 11+)");
  lines.push("");
  lines.push("```bash");
  lines.push(INSTALL_COMMANDS.main);
  lines.push("```");
  lines.push("");
  lines.push(`## ${h.stepsTitle}`);
  lines.push("");
  for (const st of h.steps) {
    lines.push(`- **${st.step}**: ${st.user} -> ${st.auto}`);
  }
  lines.push("");
  lines.push(lang === "zh" ? "## 全平台客户端与配置深度专题" : "## Platform & Configuration Guides");
  lines.push("");
  for (const g of guides) {
    lines.push(`- [${g.anchorText}](${SITE_ORIGIN}${guideHref(lang, g.slug)}): ${g.description}`);
  }
  return lines.join("\n").trim() + "\n";
}
