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

export const SITE_ORIGIN = "https://v2ray.now";
export const BASE_PATH = "";
export const COMPANION_SPEC_URL = "https://dohwanyeo.github.io/V2Ray";
export const REPO_URL = "https://github.com/dohwanyeo/V2Ray";
export const RELEASE_TAG = "v1.5.2";
export const NAMESILO_URL = "https://www.namesilo.com/?rid=041c026wk";
export const NAMESILO_COUPON = "NSCHINA";
export const MORSE_URL = "https://trymorse.ai/r/7umqje95";
export const JMS_STORE_URL = "https://justmysocks.store/";
export const INDEXNOW_KEY = "8f4b2e91c7d04a63b5e19204c8a7d3f6";

export const INSTALL_COMMANDS = {
  main: "git clone https://github.com/dohwanyeo/V2Ray.git && cd V2Ray && sudo bash install.sh",
  release: "curl -fsSLO https://raw.githubusercontent.com/dohwanyeo/V2Ray/v1.5.2/install.sh && less install.sh",
  mirror: "bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)",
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
  { id: "03", key: "dns_ipv4_alignment", zh: "域名公网 DNS A 记录与当前 VPS 公网 IPv4 或 Cloudflare 橙云 Anycast 一致", en: "Domain DNS A record matches live VPS IPv4 or Cloudflare Anycast edge" },
  { id: "04", key: "tls_ecc_certificate", zh: "Let's Encrypt ECC P-256 真证书有效且续签余量充足", en: "Let's Encrypt ECC P-256 TLS 1.3 cert valid with renewal margin" },
  { id: "05", key: "v2ray_loopback_proc", zh: "V2Ray 核心仅监听 127.0.0.1 随机内环高端口", en: "V2Ray core isolated on 127.0.0.1 randomized loopback port" },
  { id: "06", key: "nginx_config_syntax", zh: "Nginx 前置配置语法与 80/443 端口监听正常", en: "Nginx front-gate configuration syntax & 80/443 listeners healthy" },
  { id: "07", key: "bare_ip_sni_reject", zh: "直扫纯 IP:443 触发 ssl_reject_handshake 拒绝握手", en: "Direct bare-IP:443 scan rejected via ssl_reject_handshake" },
  { id: "08", key: "reverse_proxy_root", zh: "浏览器访问域名首页通过 Nginx 反向代理返回开放文献站 HTTP 200", en: "HTTPS domain root serves reverse-proxied open-access HTML (200 OK)" },
  { id: "09", key: "ws_path_probe_guard", zh: "普通 HTTP 请求试探秘密路径直接返回标准 404", en: "Plain HTTP GET probe on secret WebSocket path returns clean 404" },
  { id: "10", key: "websocket_upgrade", zh: "授权 WebSocket Upgrade 握手返回 101 内环连通", en: "Authenticated WebSocket Upgrade handshake returns 101" },
  { id: "11", key: "systemd_autoheal", zh: "每 15 分钟 systemd 后台自愈与换 IP 同步定时器在线", en: "15-minute systemd self-healing & dynamic DNS timer armed" },
];

export const HOME_DATA = {
  zh: {
    langLabel: "简体中文",
    switchLabel: "English",
    switchHref: `${BASE_PATH}/en/`,
    metaTitle: "V2Ray服务端配置与VPS部署文档 (Nginx TLS 1.3 分流)",
    // 84 chars high-CTR Chinese snippet
    metaDesc:
      "面向 Ubuntu 20.04-24.04 与 Debian 12-13 的独立开源 V2Ray Mode 4 部署文档：详解 VMess+WebSocket+Nginx TLS 1.3 前置分流、纯 IP 防扫拦截、BBR 加速与客户端连接配置。",
    kicker: "INDEPENDENT COMMUNITY DOCS · UBUNTU & DEBIAN · VMESS AEAD + WS + NGINX TLS 1.3",
    h1Main: "V2Ray Mode 4 服务端配置与 VPS 部署文档",
    h1Accent: "纯 IP 防扫拒绝握手 · 自动域名签 ECC 证书 · 11 项自愈巡检",
    lead:
      "为什么同样在海外 Linux VPS 部署 V2Ray 服务端，裸端口配置几天就会因特征暴露而受阻，规范的 TLS 前置架构却能长期稳定运行？关键在于独立域名证书与前置 Nginx 分流层。本开源文档（github.com/dohwanyeo/V2Ray，非 V2Fly 官方）完整公开了 DNS 停靠记录清理、Let's Encrypt ECC 证书签发、Nginx ssl_reject_handshake 前置反向代理、BBR 加速与 11 项本地自愈源码。",
    metrics: [
      { value: "0 证书泄露", label: "纯 IP 扫描直接拒绝 TLS 握手" },
      { value: "$1 / $0", label: "独立域名或德国基金会免费域名全自动" },
      { value: "11 / 11", label: "确定性全链路连通与配置体检门控" },
      { value: "15 分钟", label: "换公网 IP 自动改解析与证书后台自愈" },
    ],
    installTabs: [
      { id: "main", label: "GitHub 克隆部署 (推荐先审源码)", cmd: INSTALL_COMMANDS.main },
      { id: "release", label: "拉取 v1.5.2 脚本审阅", cmd: INSTALL_COMMANDS.release },
      { id: "mirror", label: "GitHub Raw 自动化源", cmd: INSTALL_COMMANDS.mirror },
    ],
    stepsTitle: "Linux VPS 0 到 5 步标准 TLS 部署清单",
    stepsSub: "全部脚本在 GitHub 公开可审，网页端零表单、零密钥收集，全新海外 Linux 服务器几分钟即可配妥：",
    steps: [
      { step: "00", user: "准备一台海外 Ubuntu 20.04+ 或 Debian 12+ VPS，在云后台防火墙安全组放行 TCP 80 与 443", auto: "自动识别 x86_64 与甲骨文 arm64 架构、系统版本及当前公网 IPv4" },
      { step: "01", user: "任选 $1 NameSilo 独立顶级域名或用常用邮箱注册 $0 德国 deSEC 基金会免费域名", auto: "从源头消除无域名纯 IP 裸端口暴露与共享域名连带风险" },
      { step: "02", user: "SSH 登录自己的 VPS，从 GitHub 克隆 dohwanyeo/V2Ray 审阅源码后运行 install.sh", auto: "自动校准 UTC 系统时钟（防止 AEAD 60 秒断联）并开启内核 TCP BBR 加速" },
      { step: "03", user: "在本地电脑用官方 Cloudflare cf CLI 写入解析，或在自有 VPS 本地向导完成 DNS-01 验证", auto: "自动清除域名商出厂自带的停靠 IP、写入 A 记录并签发 ECC P-256 真证书" },
      { step: "04", user: "等待终端跑完 11 项全链路连通与防扫验收，确认屏幕输出 11/11 [PASS]", auto: "自动部署 ssl_reject_handshake 纯 IP 防扫、开放文献站反向代理与 127.0.0.1 内环隧道" },
      { step: "05", user: "使用官方上游发布的客户端（如 2dust/v2rayN、2dust/v2rayNG）扫描终端二维码连接", auto: "后台挂载每 15 分钟 systemd 自愈巡检，换 IP 自动改 DNS 解析，证书到期自动续签" },
    ],
    lanesTitle: "三层流量硬件级分流：Nginx 前置 TLS 门控工作原理",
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
    comparisonTitle: "主流服务端部署架构对比 (Nginx TLS 前置分流 vs 传统裸端口配置)",
    comparisonHeaders: ["核心能力维度", "传统裸端口脚本", "借用第三方域名 SNI", "本项目 VMess + WS + Nginx TLS 前置分流"],
    comparisonRows: [
      ["纯 IP:443 抗扫描能力", "大多直接泄露证书或暴露代理端口响应", "依赖借用的外部大厂域名未被封禁", "ssl_reject_handshake 首包掐断，零证书泄露"],
      ["域名与 DNS 配置门槛", "需手工进面板删默认停靠记录、手填 A 记录", "常见偷用他人域名，一旦特征聚类即遭批量阻断", "内置 $1 独立域名、$0 德国基金会域名与官方 Cloudflare cf CLI 一句话免 Token 接入"],
      ["能否套 Cloudflare CDN 救活", "TCP / UDP 直连协议无法过 Cloudflare 免费 CDN", "Reality 协议不支持套 Cloudflare 橙色云朵中转", "标准 WebSocket + TLS 443，连不上 SSH 也能本地用 cf CLI 一句话开橙云 + Full (Strict) 10 秒复活"],
      ["VPS 换 IP 后自动恢复", "需重签配置或手动去域名后台改 IP", "客户端连接地址写死 IP，换 IP 需逐台改客户端", "客户端认域名不认 IP，换 IP 后 15 分钟内自动同步新 DNS"],
      ["故障自检与隐私 AI 排障", "报错需手工翻查 journalctl 与 nginx 日志", "无确定性全链路自检工具", "v2ray-ctl doctor 11 项秒级打分 + 美国零留存无审计 AI 修复"],
    ],
    faqs: [
      {
        q: "V2Ray 一键安装脚本支持哪些 Linux 系统与云服务器？",
        a: "完整支持 Ubuntu 20.04、22.04、24.04 LTS 以及 Debian 12、13（同时兼容 Intel/AMD x86_64 与甲骨文 Oracle Cloud ARM64 架构），搬瓦工、Vultr、DigitalOcean、AWS Lightsail、Google Cloud、阿里云国际与各类 KVM VPS 均可一键安装。",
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
        q: "晚高峰直连丢包或 VPS 的 IP 被墙，怎么用 Cloudflare cf CLI 一句话原地救活？",
        a: "VMess + WebSocket + TLS 1.3 (443 端口) 原生兼容 Cloudflare 免费 CDN。平时保持灰云直连跑满 BBR 带宽；一旦直连丢包或 IP 被阻断（哪怕连 SSH 都登不上服务器），在本机电脑装好官方 cf CLI (npm install -g cf && cf auth login) 后，直接对桌面 AI 说一句“帮我用 cf 把节点开启橙云代理并将 ssl 设为 strict、websockets 设为 on”（或在服务器上跑 v2ray-ctl cf-cdn --on），10 秒即可借 CDN 边缘复活，客户端无需改任何配置。",
      },
      {
        q: "没有自己的海外 VPS 或懒得部署维护脚本，有一步到位的现成订阅推荐吗？",
        a: "如果不想购买 Linux 服务器和配置域名证书，可直接选用搬瓦工（IT7 Networks）官方运营的 Just My Socks 现成直连订阅（中文规格与五线对比详见 justmysocks.store）。涵盖洛杉矶 CN2 GIA、香港三网 CN2 GIA、香港移动 CMI、日本东京 CN2 GIA 与英国伦敦 17 款套餐，原生提供 VLESS / Reality 与 Mihomo YAML 一键订阅，节点 IP 受阻系统自动免费换新，支持支付宝扫码付款与新号 7 天内流量未超 10% 全额退款。",
      },
    ],
  },
  en: {
    langLabel: "English",
    switchLabel: "简体中文",
    switchHref: `${BASE_PATH}/`,
    metaTitle: "V2Ray Mode 4 Docs: Ubuntu/Debian Nginx TLS 1.3 Setup Guide",
    // 155 chars high-CTR English snippet
    metaDesc:
      "Independent Ubuntu & Debian V2Ray v5 server setup docs: VMess AEAD + WebSocket + Nginx TLS 1.3 front-gate, bare-IP guard, BBR, and client guides.",
    kicker: "INDEPENDENT COMMUNITY DOCS · UBUNTU & DEBIAN · VMESS AEAD + WS + NGINX TLS 1.3",
    h1Main: "V2Ray Mode 4 Linux Server Configuration Docs",
    h1Accent: "Bare-IP TLS Scan Guard · Automated Domain & ECC Cert · 11-Gate Self-Healing",
    lead:
      "Why do bare-IP proxy ports fail automated network sweeps within days while properly fronted TLS 1.3 deployments stay reliable for years? Standard deployments isolate V2Ray on localhost behind an authenticated Nginx TLS 1.3 reverse proxy. This independent MIT open-source documentation (github.com/dohwanyeo/V2Ray, unaffiliated with Project V / V2Fly) covers DNS cleanup, Let's Encrypt ECC certificates, Nginx ssl_reject_handshake protection, TCP BBR, and 11-gate diagnostics.",
    metrics: [
      { value: "0 Cert Leak", label: "Bare-IP scans hit ssl_reject_handshake" },
      { value: "$1 / $0", label: "Automated NameSilo & German deSEC DNS" },
      { value: "11 / 11", label: "Deterministic health & TLS front-gate checks" },
      { value: "15 min", label: "Systemd dynamic IP sync & cert auto-heal" },
    ],
    installTabs: [
      { id: "main", label: "Clone from GitHub (Inspect First)", cmd: INSTALL_COMMANDS.main },
      { id: "release", label: "Fetch v1.5.2 Script (Audit)", cmd: INSTALL_COMMANDS.release },
      { id: "mirror", label: "GitHub Raw Source", cmd: INSTALL_COMMANDS.mirror },
    ],
    stepsTitle: "How to Configure V2Ray Mode 4 on Ubuntu or Debian (0-to-5 Checklist)",
    stepsSub: "Auditable open-source scripts on GitHub; zero web forms and zero credential collection on this site:",
    steps: [
      { step: "00", user: "Deploy an Ubuntu 20.04+ or Debian 12+ VPS and allow inbound TCP 80 & 443 in your cloud firewall", auto: "Detects x86_64 / arm64 CPU architecture, Linux release, and live public IPv4" },
      { step: "01", user: "Choose Track A ($1 NameSilo independent domain) or Track B ($0 email-activated deSEC domain)", auto: "Eliminates bare-IP proxy exposure and shared third-party SNI domains" },
      { step: "02", user: "SSH into your Linux VPS, clone github.com/dohwanyeo/V2Ray, inspect install.sh, and run it", auto: "Syncs system UTC clock (< 60s AEAD tolerance) and enables kernel TCP BBR" },
      { step: "03", user: "Authorize DNS locally via official Cloudflare cf CLI or your own server's local ACME wizard", auto: "Purges default registrar parking IPs, writes A record, and issues ECC P-256 TLS cert" },
      { step: "04", user: "Watch the terminal execute 11 live verification checks until 11/11 [PASS] prints", auto: "Configures ssl_reject_handshake, open-access reverse proxy, and 127.0.0.1 WebSocket" },
      { step: "05", user: "Import the URI into official upstream clients (2dust/v2rayN, 2dust/v2rayNG, Shadowrocket, or Karing)", auto: "Arms a 15-minute systemd timer for dynamic VPS IP DNS sync and cert renewal" },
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
    comparisonHeaders: ["Security & Ops Dimension", "Legacy Bare-IP Setups", "Borrowed-SNI Setups", "VMess + WS + Nginx TLS 1.3 Front-Gate"],
    comparisonRows: [
      ["Bare-IP:443 Scanner Defense", "Leaks domain certificate or raw proxy port", "Depends on third-party borrowed SNI reputation", "ssl_reject_handshake drops raw IP scans with 0 cert leak"],
      ["Domain & ACME Onboarding", "Manual DNS A records & leftover parking IP errors", "Reuses third-party domains vulnerable to SNI clustering", "Automated $1 NameSilo, $0 German deSEC & official Cloudflare cf CLI zero-token setup"],
      ["Cloudflare CDN Rescue Mode", "Raw TCP/UDP protocols cannot use free Cloudflare CDN", "Reality cannot proxy behind Cloudflare orange cloud", "10s blocked-IP rescue via official Cloudflare cf CLI (Proxied + Full Strict + WebSockets)"],
      ["Dynamic VPS IP Recovery", "Requires manual DNS edits when VPS IP changes", "Hardcoded server IP forces manual client updates", "15-min timer auto-updates DNS A record; zero client edits"],
      ["Diagnostics & AI Repair", "Manual log digging across nginx & journalctl", "No built-in end-to-end verification suite", "11-gate v2ray-ctl doctor + US AWS zero-retention AI repair"],
    ],
    faqs: [
      {
        q: "Which Linux distributions and CPU architectures are supported?",
        a: "Ubuntu 20.04, 22.04, 24.04 LTS and Debian 12, 13 on both x86_64 (Intel/AMD) and arm64 (including Oracle Cloud Ampere A1 instances).",
      },
      {
        q: "Why do clients fail to connect when v2ray-ctl doctor reports 11/11 [PASS]?",
        a: "An 11/11 server score proves DNS, ECC TLS 1.3, bare-IP SNI guard, Nginx reverse proxy, and loopback WebSocket are working. Check two external items: allow inbound TCP 80 and 443 in your cloud provider web Security Group (AWS, Oracle, GCP, Alibaba Cloud), and sync automatic network time on your phone or PC within 60 seconds of UTC.",
      },
      {
        q: "Do I need to reinstall V2Ray if my VPS public IPv4 changes?",
        a: "No. Servers configured with Track A (NameSilo / Cloudflare API) or Track B (deSEC) detect public IPv4 changes every 15 minutes and update DNS automatically, or immediately via v2ray-ctl fix.",
      },
      {
        q: "Can I rescue a blocked VPS IP in one sentence with the official Cloudflare cf CLI?",
        a: "Yes. Install Cloudflare's official CLI once on your laptop (npm install -g cf && cf auth login). Even if direct IPv4 is blocked so SSH cannot connect, ask your desktop AI to run cf dns records edit (proxied: true), cf zones settings edit ssl (value: strict), and cf zones settings edit websockets (value: on) on your zone (or run v2ray-ctl cf-cdn --on on the server) to restore client traffic in 10 seconds.",
      },
      {
        q: "What if I do not want to buy a Linux VPS or maintain server scripts myself?",
        a: "If you prefer a zero-maintenance turnkey service, BandwagonHost (IT7 Networks) operates Just My Socks ($5.88/mo starting, full 17-plan comparison at justmysocks.store). It provides China Telecom CN2 GIA and direct carrier routes with native VLESS / Reality and Mihomo YAML subscriptions, automated free IP replacement whenever an IP is blocked, Alipay checkout, and a 7-day full refund policy under 10% bandwidth usage.",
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
    navLabel: "v2rayN Windows 配置",
    anchorText: "v2rayN Windows 客户端架构说明与分流配置教程",
    seoTitle: "v2rayN Windows 10/11 配置教程 (官方包选择/真连接测速/TUN断网修复)",
    h1: "v2rayN Windows 10/11 客户端配置与分流完整教程 (2dust 官方版本说明)",
    description:
      "独立社区配置指南：详解如何在 2dust/v2rayN 官方 GitHub 仓库选择对应 Windows 64 位压缩包、导入 vmess:// 节点链接、Ctrl+R 真连接测速、排查 TUN 模式无法上网及退出后断网修复。",
    readingTime: "6 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["v2rayn", "v2rayn 教程", "v2ray for windows", "v2rayn tun模式无法上网", "v2rayn 真连接延迟"],
    relatedSlugs: ["v2rayng-android", "v2ray-config", "v2ray-troubleshooting"],
    sections: [
      {
        id: "download-v2rayn-package",
        heading: "1. 在 2dust/v2rayN 官方 GitHub 仓库应选择哪个压缩包？",
        paragraphs: [
          "本站仅提供开源配置教程，不托管任何可执行文件。请直接前往官方上游仓库 https://github.com/2dust/v2rayN/releases 获取正版发行包。现代 64 位 Windows 10 与 Windows 11 电脑只需选择自带运行库与核心的完整包 v2rayN-windows-64-SelfContained.zip（或带 Desktop 字样的整合包），校验 SHA-256 后解压到非系统盘目录即可运行 v2rayN.exe。",
          "首次使用 TUN 虚拟网卡模式时，可右键 v2rayN.exe 选择“以管理员身份运行”，避免因网卡驱动权限不足报错。",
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
        id: "tun-mode-and-wsl-troubleshooting",
        heading: "4. 开启 TUN 虚拟网卡模式后无法上网或局域网失联怎么修？",
        paragraphs: [
          "日常浏览网页优先使用底部的“自动配置系统代理”即可。只有在使用不遵循系统代理的命令行工具、UWP 应用或外服游戏时，才需打开窗口底部的“启用 TUN”开关。",
          "如果打开 TUN 后出现浏览器全部打不开或本地 WSL2、Docker、局域网共享打印机连不上，按下面三项逐一核对即可解决：",
        ],
        bullets: [
          "必须管理员权限启动：创建 Windows Wintun 虚拟网卡需要系统管理员令牌。先彻底退出托盘里的 v2rayN，右键 v2rayN.exe 选择“以管理员身份运行”再开 TUN。",
          "避免双代理死循环：开启 TUN 模式时，建议将底部“系统代理”切为“清除系统代理”，由虚拟网卡统一按绕过大陆规则接管流量。",
          "放行本地开发网段：若电脑装有 WSL2 或 Docker Desktop，在 v2rayN“参数设置 -> TUN 模式设置”中关闭 Strict Route（严格路由），确保 172.16.0.0/12 与 192.168.0.0/16 保留在直连路由表内。",
        ],
      },
      {
        id: "build-dedicated-server",
        heading: "5. 还没有稳定的独享节点？2 分钟自建多年不封服务器",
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
      { q: "为什么升级新版 v2rayN 后旧节点报错 alterId 非零不支持？", a: "V2Ray v5 与新版 Xray 核心已全面废弃不安全的旧版 MD5 认证，强制要求 alterId 等于 0（即启用 VMess AEAD）。双击该节点将额外 ID (alterId) 改为 0，或在服务端同步升级为标准 AEAD 配置即可。" },
      { q: "开启 TUN 模式后网页正常，但国内微信传文件变慢怎么处理？", a: "确认路由模式已设为“绕过大陆 (Whitelist)”并点击顶部“设置 -> 更新 GeoSite 与 GeoIP 数据文件”，让最新国内应用域名与网段直走物理网卡。" },
    ],
  },
  {
    slug: "v2rayng-android",
    lang: "zh",
    code: "CLIENT // ANDROID",
    navLabel: "v2rayNG 安卓配置",
    anchorText: "v2rayNG 安卓官方 APK 架构选择与扫码分流教程",
    seoTitle: "v2rayNG安卓配置教程 (arm64官方APK选择/扫码分流/订阅更新失败)",
    h1: "v2rayNG 安卓客户端架构说明与扫码分流完整指南 (2dust 官方源)",
    description:
      "独立社区配置指南：详解在 2dust/v2rayNG 官方 GitHub Releases 区分 arm64-v8a 与 universal 架构包、扫描 VPS 终端二维码导入节点、解决更新订阅失败与分应用代理绕过网银。",
    readingTime: "5 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["v2rayng", "v2ray ng", "v2ray android", "v2rayng 配置", "v2rayng 教程"],
    relatedSlugs: ["v2rayn-windows", "v2ray-ios-mac", "v2ray-troubleshooting"],
    sections: [
      {
        id: "choose-correct-apk",
        heading: "1. 在 2dust/v2rayNG 官方 GitHub 页面应对应哪种处理器架构？",
        paragraphs: [
          "本站不托管任何 APK 安装包。请直接访问官方上游仓库 https://github.com/2dust/v2rayNG/releases ，按手机 CPU 架构选择对应官方构建：",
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
      {
        id: "subscription-fail-and-per-app-proxy",
        heading: "4. v2rayNG 点击“更新订阅失败”与分应用代理绕过网银设置",
        paragraphs: [
          "许多安卓用户在节点失效后点击菜单里的“更新当前组订阅（通过代理）”，结果一直弹出 io exception 或失败提示。因为当前代理本身已经不通，走代理拉取订阅自然形成死锁。此时应点击“更新当前组订阅（不通过代理）”；若家里的宽带 DNS 污染了订阅域名，可临时切到手机 5G 流量更新一次即可拉下最新节点。",
          "如果手机里装有手机银行、12306 或企业考勤 App，建议进入 v2rayNG“设置 -> 分应用代理”，勾选开启并选择“绕过模式”，把银行与国内政务办公 App 勾进去，让它们彻底绕开安卓 VPN 虚拟网卡接口。",
        ],
      },
    ],
    faqs: [
      { q: "除了 v2rayNG，安卓手机还能用哪些客户端连接本脚本节点？", a: "FlClash、Clash Meta for Android 以及 Karing 均原生兼容。运行 v2ray-ctl info 会同时输出现成的 Clash Meta (Mihomo) 单行 YAML 配置。" },
      { q: "v2rayNG 右下角显示已连接，但测试真连接延迟报 io exception / EOF 怎么办？", a: "优先检查两处：一是校准手机系统自动网络时间（误差需小于 60 秒）；二是检查云服务器网页后台防火墙安全组是否已放行入站 TCP 443 端口。" },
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
    updatedAt: "2026-12-31",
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
    updatedAt: "2026-12-31",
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
      {
        id: "router-dual-outbound-json",
        heading: "3. 路由器 JSON 配置框直贴：兼容经典 vnext 与 Xray 26.12+ 平铺格式",
        paragraphs: [
          "部分硬路由与新版软路由透明代理面板提供原生出站 JSON 粘贴框。注意从 Xray 26.12 版本起，上游移除了历史遗留的 allowInsecure 字段，并要求 VMess 出站采用平铺字段（settings 直接写 address、port、id），而 V2Ray v5 与早期 Xray 内核仍使用 settings.vnext 嵌套数组。",
          "在服务端运行 v2ray-ctl info（v1.5.1 及以上版本）会直接输出核对好 TLS SNI 与 WebSocket 路径的客户端出站 JSON，不写任何废弃字段，可直接粘贴进路由器面板完成预检并上线。",
        ],
      },
    ],
    faqs: [
      { q: "OpenWrt 开启代理后国内视频加载变慢怎么优化？", a: "在 PassWall 或 OpenClash 中开启绕过中国大陆 IP（China IP 绕过）并使用国内 DNS 解析大陆域名列表，海外域名才走远程代理解析防污染。" },
      { q: "老路由器插件自带的 V2Ray 内核低于 4.28 连不上怎么办？", a: "在服务器上运行 v2ray-ctl compat on，新老客户端就能共用同一个节点，链接不用换。不需要时运行 v2ray-ctl compat off 关掉。" },
      { q: "升级路由器 Xray 核心到 26.12+ 后报 vnext 或 allowInsecure 错误怎么解决？", a: "删除客户端出站 JSON 里的 allowInsecure 字段（正规证书默认严格校验无需该键），并将 VMess 出站 settings.vnext 改为平铺的 address、port、id 结构，或直接运行服务端 v2ray-ctl info 复制新版客户端 JSON。" },
    ],
  },
  {
    slug: "v2ray-config",
    lang: "zh",
    code: "ARCH // CONFIG & NGINX",
    navLabel: "V2Ray 配置文件与 Nginx 模板",
    anchorText: "V2Ray config.json 与 Nginx TLS 1.3 前置分流完整配置模板",
    seoTitle: "V2Ray配置文件详解：VMess+WS+TLS+Nginx前置分流模板",
    h1: "V2Ray 配置文件 (config.json) 与 Nginx WebSocket + TLS 1.3 前置反向代理标准模板",
    description:
      "提供可直接对照审计的 V2Ray v5 服务端 config.json、客户端配置字段说明以及带 ssl_reject_handshake 纯 IP 握手拦截与开放文献站反向代理的 Nginx 生产级配置模板。",
    readingTime: "7 分钟精读",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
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
        heading: "2. Nginx 纯 IP 握手拦截 + 开放文献站反向代理配置 (/etc/nginx/conf.d/v2ray-mode4.conf)",
        paragraphs: [
          "一份长期稳定运行的 Nginx 前置配置，需要同时做到三件事：第一，未知域名或直接扫服务器纯 IP:443 时执行 ssl_reject_handshake on 零证书泄露；第二，访问 WebSocket 路径但未携带标准 Upgrade 头时直接返回 404；第三，普通浏览器访问域名根目录时反向代理公共开放获取文献站点：",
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

# 2. 真实域名 TLS 1.3 反向代理与内环 WebSocket 转发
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
        id: "client-outbound-dual-json",
        heading: "3. 客户端与路由器出站 JSON 模板（经典 vnext 与 Xray 26.12+ 平铺对照）",
        paragraphs: [
          "如果你在 Linux 命令行或路由器透明网关上手动编写客户端 outbound 配置，请务必省略已废弃的 allowInsecure 字段（正规 ECC 真证书默认开启严格校验），并按本地核心版本选择对应结构（服务端运行 v2ray-ctl info 可一键生成真实参数版本）：",
        ],
        code: {
          label: "客户端 VMess + WebSocket + TLS 1.3 出站 JSON（vnext 与 Xray 26.12+ 平铺双写法）",
          lang: "json",
          content: `// 写法 A：V2Ray v5 及 Xray <= 26.11 通用经典 vnext 结构
{
  "tag": "proxy",
  "protocol": "vmess",
  "settings": {
    "vnext": [
      {
        "address": "your-domain.top",
        "port": 443,
        "users": [{ "id": "YOUR-GENERATED-UUID-V4", "alterId": 0, "security": "auto" }]
      }
    ]
  },
  "streamSettings": {
    "network": "ws",
    "security": "tls",
    "tlsSettings": { "serverName": "your-domain.top" },
    "wsSettings": { "path": "/archive/stream-9f2a1c4b8e", "headers": { "Host": "your-domain.top" } }
  }
}

// 写法 B：Xray 26.12+ 新版平铺 settings 结构（streamSettings 相同）
{
  "tag": "proxy",
  "protocol": "vmess",
  "settings": {
    "address": "your-domain.top",
    "port": 443,
    "id": "YOUR-GENERATED-UUID-V4",
    "security": "auto"
  },
  "streamSettings": {
    "network": "ws",
    "security": "tls",
    "tlsSettings": { "serverName": "your-domain.top" },
    "wsSettings": { "path": "/archive/stream-9f2a1c4b8e" }
  }
}`,
        },
      },
      {
        id: "automate-all-in-one-line",
        heading: "4. 不用手工复制改文件：一行脚本全自动生成并跑通 11 项体检",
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
    seoTitle: "0元免费自建V2Ray独享节点教程 (甲骨文ARM防火墙与免费域名签证书)",
    h1: "如何低成本或 0 元自建独享 V2Ray 节点？（告别危险的公共免费节点）",
    description:
      "剖析网上公开免费 vmess 节点的流量劫持与秒封原因，手把手教你用免费云主机额度配合 0 元德国 deSEC 基金会域名或 1 美元 NameSilo 支付宝独立域名搭建专属高速服务器。",
    readingTime: "6 分钟实操",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["免费 v2ray 节点", "free v2ray server", "namesilo 优惠码", "cloudflare cf cli v2ray", "自建梯子"],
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
          "在 NameSilo 后台 API Manager 生成 DNS 接口凭据后，在自己的 VPS 本地终端通过环境变量传入（本网页不设任何表单、绝不经手任何密钥），本地脚本会自动清理默认停靠 IP 并签好 ECC 真证书。",
        ],
        code: {
          label: "NameSilo 结账立减 $1.00 专属优惠码",
          lang: "text",
          content: "NSCHINA",
        },
      },
      {
        id: "cloudflare-cf-cli-ai-deploy",
        heading: "4. 已有 Cloudflare 域名：官方 cf CLI 一句话免 Token 让 AI 全自动部署",
        paragraphs: [
          "如果你手头已有托管在 Cloudflare 的域名，无需去英文后台找 Zone ID 或手抠 API Token。在自己电脑终端执行一次 npm install -g cf && cf auth login 完成浏览器授权后，直接把下面这句人话发给你的桌面 AI（Claude Code / Cursor / Codex / Windsurf），服务器全程零 Cloudflare 密钥落盘即可一次装好：",
        ],
        code: {
          label: "复制给桌面 AI 的一句话部署指令 (本地 cf CLI + GitHub 源码部署)",
          lang: "text",
          content: `帮我给 VPS 203.0.113.88 部署 dohwanyeo/V2Ray 节点：先用本地 cf CLI 在我的 Cloudflare 域名 example.com 下创建灰云直连 A 记录 docs.example.com 指向该 IP（如有旧冲突记录先清理），然后 SSH 登录克隆 https://github.com/dohwanyeo/V2Ray.git 执行 V2RAY_DOMAIN=docs.example.com bash install.sh 并确认 11 项体检全绿。`,
        },
      },
      {
        id: "oracle-cloud-dual-firewall-checklist",
        heading: "5. 甲骨文云 Oracle Cloud 免费 ARM64 / AMD 实例双层防火墙放行清单",
        paragraphs: [
          "甲骨文云永久免费套餐（Oracle Cloud Always Free，尤其是 4 核 24G 内存的 Ampere A1 ARM64 实例）非常适合跑 V2Ray Mode 4。但 80% 的新手装完发现服务器 11/11 全绿、外部手机电脑却全部超时，原因在于甲骨文官方 Ubuntu 镜像默认有“网页安全列表 + 系统内置 iptables 拒绝链”两道独立防火墙：",
        ],
        bullets: [
          "第一道（甲骨文网页控制台）：进入“网络 -> 虚拟云网络 (VCN) -> 子网 -> 默认安全列表 -> 添加入站规则”，源 CIDR 填 0.0.0.0/0，IP 协议选 TCP，目的地端口范围填 80,443 并保存。",
          "第二道（Ubuntu 系统内部预设 REJECT 规则）：甲骨文原厂 Ubuntu 镜像在 INPUT 链末尾自带一条 icmp-host-prohibited 拦截规则。运行本项目 install.sh 时会自动将 TCP 80 与 443 插入放行并持久化；你也可以随时用下方命令现场确认规则在位。",
        ],
        code: {
          label: "在甲骨文 Ubuntu 实例核验系统层 80/443 入站放行状态",
          lang: "bash",
          content: "sudo iptables -S INPUT | grep -E 'dport (80|443)\\b'",
        },
      },
    ],
    faqs: [
      { q: "甲骨文 ARM64 (aarch64) 免费服务器能直接跑这个一键脚本吗？", a: "100% 原生支持！脚本会自动识别 aarch64 / arm64 架构并拉取对应的 V2Ray v5 ARM64 核心与 BBR 加速参数。注意在甲骨文网页后台的“虚拟云网络 -> 安全列表”里放行入站 TCP 80 与 443 端口即可。" },
      { q: "甲骨文云实例重启系统后，之前手工开的端口失效连不上了怎么办？", a: "手工运行 iptables 命令但未持久化时，重启会恢复出厂拦截规则。SSH 登录后运行一次 sudo v2ray-ctl fix（或重新执行 install.sh），脚本会自动补齐 80/443 放行规则并写入持久化配置。" },
    ],
  },
  {
    slug: "v2ray-troubleshooting",
    lang: "zh",
    code: "OPS // DOCTOR & AI REPAIR",
    navLabel: "连不上与封 IP 排障手册",
    anchorText: "V2Ray 连不上与换 IP 自动同步 DNS 排障手册",
    seoTitle: "V2Ray连不上与IP被封排障手册 (403证书/502报错/换IP同步/橙云复活)",
    h1: "V2Ray 连不上、超时或 VPS 换 IP 怎么排查修复？(11 项自愈与零留存 AI 手册)",
    description:
      "系统梳理自建 V2Ray 节点连不上的全链路排查法：使用 v2ray-ctl doctor 3 秒定位防火墙安全组、60 秒时钟偏移、证书过期或换 IP 解析失步，并用美国零留存无审计 AI 自动修复。",
    readingTime: "6 分钟精读",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["v2ray 连不上", "vps ip 被封", "cloudflare cf cli 救活被墙ip", "vps 换ip 域名同步", "v2ray-ctl doctor"],
    relatedSlugs: ["v2ray-config", "v2rayn-windows", "free-v2ray-server"],
    sections: [
      {
        id: "three-second-doctor-audit",
        heading: "1. 先跑一行 11 项确定性体检，3 秒分清是服务端还是客户端问题",
        paragraphs: [
          "遇到客户端超时或打不开网页，千万别盲目重装系统。SSH 登录服务器执行一行体检命令，系统会对时钟、BBR、公网 DNS 对齐、证书余量、内环进程、纯 IP 防扫、反向代理响应、404 门控和本机 WebSocket 101 握手逐条实测：",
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
            ["04. 签发证书报 403 Forbidden", "加固镜像默认 umask 077 导致验证目录无 Nginx 读取权限，或域名误开了旧 CDN 拦截", "更新至 v1.5.1+ 运行 v2ray-ctl fix（自动修正 0755 目录权限并重签 ECC 证书）"],
            ["套 Cloudflare 橙云后循环重定向", "Cloudflare SSL/TLS 停在默认的 Flexible（半程明文）导致 80->443 死循环", "用 cf zones settings edit ssl 设为 strict（Full Strict 严格全程加密）"],
          ],
        },
      },
      {
        id: "cloudflare-cf-cli-ip-rescue",
        heading: "2. VPS 公网 IP 被墙连 SSH 都登不上？本地用官方 cf CLI 一句话 10 秒复活",
        paragraphs: [
          "当海外 VPS 的直连 IP 突发受阻时，往往连 SSH 22 端口都一起超时。因为本项目的 Mode 4 服务端早已配好标准 WebSocket + Nginx TLS 1.3 真证书，服务器上一个字都不用改！",
          "只要你的域名托管在 Cloudflare，在本机电脑装好官方 cf CLI（npm install -g cf && cf auth login）后，直接对桌面 AI 说一句“我的节点 docs.example.com 直连不通了，请用本地 cf CLI 把它在 example.com 下的 A 记录开启橙云代理，并把 ssl 设为 strict、websockets 设为 on”，或者直接运行下面 4 行命令（强制设为 strict 可彻底避免新手默认 Flexible 造成的无限重定向死循环），10 秒即可原地复活，且服务器每 15 分钟的自愈定时器会自动保留橙云状态：",
        ],
        code: {
          label: "本地电脑无需连 SSH · 4 行官方 cf CLI 原地救活被墙节点",
          lang: "bash",
          content: `REC_ID=$(cf dns records list --zone example.com --name docs.example.com --type A | jq -r '.[0].id')
cf dns records edit "$REC_ID" --zone example.com --body '{"proxied":true}'
cf zones settings edit ssl --zone example.com --body '{"value":"strict"}'
cf zones settings edit websockets --zone example.com --body '{"value":"on"}'`,
        },
      },
      {
        id: "us-zero-retention-ai-doctor",
        heading: "3. 看不懂报错日志？启用美国 AWS 零留存无审计中文 AI 检修",
        paragraphs: [
          "用国内大模型排查 V2Ray 报错既要绑定国内实名手机号，又动辄触发敏感词拒答。本脚本的 v2ray-ctl chat 专门对接部署在美国 AWS 零日志、零数据留存环境上的 Morse 推理接口（注册即送免费体验额度，免手机实名）：",
        ],
        bullets: [
          "点击专属入口注册领取免费排障额度：https://trymorse.ai/r/7umqje95",
          "在自己的服务器本地配置 Morse 接口密钥（0600 本机权限保存，本文档站不收集任何密钥），运行 v2ray-ctl chat 即可本地发起只读日志诊断。",
          "内置三道本地代码护栏：发往模型前强制抹除 UUID 与令牌、仅允许执行只读诊断与 v2ray-ctl fix 白名单命令、每次修复后必须重跑 11 项体检全绿才允许回报修好。",
        ],
      },
    ],
    faqs: [
      { q: "如何判断我的 VPS IP 是不是在搬买来之前就已经被封了？", a: "如果能正常 SSH 登录海外 VPS，说明 IP 本身没被彻底阻断；若 SSH 都连不上但云后台显示机器开机运行中，说明该 IP 的 22 端口在国内受阻，可在云面板免费更换一个新弹性公网 IP，再通过控制台执行 v2ray-ctl fix 自动把域名同步到新 IP。" },
      { q: "安装或续签 Let's Encrypt 证书时报 403 Forbidden / Invalid response 怎么修？", a: "部分云厂商加固系统默认设置了严格 umask 077，导致新建的 ACME HTTP-01 验证目录权限为 0700，Nginx worker (www-data) 无法读取验证文件而返回 403。升级至 v1.5.1 及以上版本执行 sudo v2ray-ctl fix，程序会自动修正验证路径 0755 遍历权限并完成签发；若使用 deSEC 或 Cloudflare DNS-01 模式则完全不受 80 端口影响。" },
      { q: "日志或客户端提示 502 Bad Gateway 与 400 Bad Request 分别是什么原因？", a: "502 Bad Gateway 代表前置 Nginx 正常收到了请求，但内环 127.0.0.1 上的 v2ray.service 未启动或端口不一致，执行 sudo v2ray-ctl fix 会立即拉起并对齐内环端口；400 Bad Request 或握手秒断通常代表客户端与服务器 UTC 时间相差超过 60 秒，或连接路径写错。" },
    ],
  },

  // ==================== 7 ENGLISH HIGH-VOLUME CLUSTER PAGES ====================
  {
    slug: "v2rayn-windows",
    lang: "en",
    code: "CLIENT // WINDOWS",
    navLabel: "v2rayN Windows Setup",
    anchorText: "v2rayN for Windows official archive selection, setup, and routing guide",
    seoTitle: "v2rayN for Windows Configuration Guide: Official Build & Routing",
    h1: "v2rayN for Windows 10 & 11: Official GitHub Build Selection, VMess Setup & Split-Routing",
    description:
      "Step-by-step v2rayN Windows 10/11 setup guide: choose the official 2dust SelfContained build, import VMess TLS 1.3 URIs, and enable TUN split routing.",
    readingTime: "5 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["v2rayn", "v2ray for windows", "v2ray windows", "v2rayn configuration", "v2rayn setup"],
    relatedSlugs: ["v2rayng-android", "v2ray-config", "v2ray-troubleshooting"],
    sections: [
      {
        id: "download-v2rayn-package",
        heading: "1. Which Official 2dust/v2rayN GitHub Release Archive Matches Your PC?",
        paragraphs: [
          "This documentation site does not host binary downloads. Always download v2rayN directly from the official upstream repository at https://github.com/2dust/v2rayN/releases . On modern 64-bit Windows 10 and Windows 11 PCs, select v2rayN-windows-64-SelfContained.zip (or the Desktop bundle), which bundles the .NET runtime and proxy cores.",
          "Verify the release checksum on GitHub, extract the archive to a permanent user folder (such as D:\\Tools\\v2rayN), and run v2rayN.exe as Administrator only when enabling TUN virtual adapter mode.",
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
      {
        id: "tun-mode-and-wsl-troubleshooting",
        heading: "4. Fixing v2rayN TUN Virtual Adapter No-Internet & WSL2 / LAN Conflicts",
        paragraphs: [
          "Standard web browsing only needs System Proxy mode. Enable the bottom TUN toggle only when routing CLI tools, UWP apps, or games that ignore Windows system proxy settings.",
          "If enabling TUN drops browser connectivity or breaks local WSL2 / Docker / LAN printer access, check three items: launch v2rayN.exe as Administrator so Windows allows Wintun adapter creation; set System Proxy to Clear system proxy while TUN is active to avoid double-proxying; and disable Strict Route in TUN Settings so private 172.16.0.0/12 and 192.168.0.0/16 subnets stay direct.",
        ],
      },
    ],
    faqs: [
      { q: "Why does Real Delay (Ctrl+R) return -1 timeout even when my VPS passes 11/11 checks?", a: "VMess AEAD requires your Windows PC clock to match UTC within 60 seconds. Right-click the Windows taskbar clock -> Adjust date and time -> click Sync now." },
      { q: "Why do older imported nodes fail with a non-zero alterId error on modern v2rayN?", a: "V2Ray v5 and current Xray cores removed legacy MD5 authentication and require alterId = 0 (VMess AEAD). Edit the node in v2rayN and set alterId to 0." },
    ],
  },
  {
    slug: "v2rayng-android",
    lang: "en",
    code: "CLIENT // ANDROID",
    navLabel: "v2rayNG Android Setup",
    anchorText: "v2rayNG Android official ABI selection and QR configuration guide",
    seoTitle: "v2rayNG Android Setup Guide: Official ABI Selection & QR Config",
    h1: "v2rayNG for Android: Official GitHub ABI Selection, QR Import & Split-Tunneling",
    description:
      "Official 2dust v2rayNG Android setup guide: pick the arm64-v8a APK, scan terminal VMess WebSocket TLS 1.3 QR codes, and configure per-app split routing.",
    readingTime: "5 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["v2rayng", "v2ray ng", "v2ray android", "v2rayng setup", "v2rayng github"],
    relatedSlugs: ["v2rayn-windows", "v2ray-ios-mac", "v2ray-troubleshooting"],
    sections: [
      {
        id: "choose-correct-apk",
        heading: "1. Selecting the Matching CPU ABI on Official 2dust/v2rayNG GitHub Releases",
        paragraphs: [
          "This documentation site hosts zero APK files. Visit the official upstream repository at https://github.com/2dust/v2rayNG/releases and pick the build matching your phone's CPU architecture:",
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
      {
        id: "subscription-fail-and-per-app-proxy",
        heading: "4. Fixing Subscription Update Failures & Banking App Bypass",
        paragraphs: [
          "When all current nodes are offline, tapping 'Update current group subscription (via proxy)' in v2rayNG fails with an IO exception because the proxy tunnel itself is down. Tap 'Update subscription (without proxy)' instead, or refresh once over mobile cellular data if local Wi-Fi DNS blocks the feed host.",
          "For mobile banking or corporate MDM apps that dislike VPN interfaces, enable Settings -> Per-App Proxy in Bypass mode and check those domestic apps so they route directly over the physical network interface.",
        ],
      },
    ],
    faqs: [
      { q: "Which other Android clients work with this V2Ray server?", a: "FlClash, Clash Meta for Android, and Karing work out of the box using either the vmess:// QR code or the single-line Mihomo YAML output from v2ray-ctl info." },
      { q: "Why does v2rayNG show connected at the bottom right while real delay tests return io exception?", a: "Sync automatic network time on your Android phone (within 60 seconds of UTC) and confirm inbound TCP 443 is allowed in your cloud provider's web Security Group." },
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
      "Configure V2Ray VMess WebSocket TLS 1.3 on iPhone and iPad with Shadowrocket or Karing, and on Apple Silicon macOS with Clash Verge Rev split routing.",
    readingTime: "5 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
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
    updatedAt: "2026-12-31",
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
      {
        id: "router-dual-outbound-json",
        heading: "3. Router Outbound JSON Export: Classic vnext vs Xray 26.12+ Flat Schema",
        paragraphs: [
          "Starting with Xray 26.12, upstream removed the deprecated allowInsecure field and requires a flat VMess outbound settings object (address, port, id directly under settings), whereas V2Ray v5 and earlier Xray releases expect settings.vnext. Running v2ray-ctl info (v1.5.1+) prints ready-to-paste client outbound JSON omitting deprecated fields so router transparent-proxy panels pass preflight cleanly.",
        ],
      },
    ],
    faqs: [
      { q: "Does VMess over WebSocket + TLS support UDP gaming and DNS queries on OpenWrt?", a: "Yes. V2Ray multiplexes UDP packets cleanly inside the authenticated WebSocket TLS tunnel (udp: true is pre-enabled in our Clash Meta output)." },
      { q: "My router plugin ships a V2Ray core older than 4.28 and cannot connect. What should I do?", a: "Run v2ray-ctl compat on on the server. Old and new clients then share the same node and the import link stays the same. Run v2ray-ctl compat off to turn it off." },
      { q: "How do I fix vnext or allowInsecure errors after updating a router's Xray binary to 26.12+?", a: "Remove the deprecated allowInsecure key from tlsSettings and switch VMess settings.vnext to the flat address/port/id object printed by v2ray-ctl info." },
    ],
  },
  {
    slug: "v2ray-config",
    lang: "en",
    code: "ARCH // CONFIG & NGINX",
    navLabel: "V2Ray Config & Nginx JSON",
    anchorText: "V2Ray config.json and Nginx WebSocket TLS 1.3 configuration templates",
    seoTitle: "V2Ray Config Guide: VMess + WebSocket + Nginx TLS 1.3 JSON",
    h1: "V2Ray Configuration Guide: Production config.json & Nginx TLS 1.3 Front-Gate",
    description:
      "Production V2Ray v5 config.json reference: annotated VMess AEAD loopback server, client outbound JSON, and Nginx TLS 1.3 ssl_reject_handshake front-gate.",
    readingTime: "7 min read",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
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
          label: "Nginx 1.19.4+ Bare-IP Guard & Open-Access Reverse-Proxy Template",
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
        id: "client-outbound-dual-json",
        heading: "3. Client & Router Outbound JSON Templates (Classic vnext vs Xray 26.12+ Flat Schema)",
        paragraphs: [
          "When writing client outbound configurations for headless Linux boxes or router transparent-proxy panels, omit the deprecated allowInsecure field (genuine Let's Encrypt ECC certificates verify cleanly by default) and pick the schema matching your client core version (or run v2ray-ctl info on the server to print populated blocks):",
        ],
        code: {
          label: "Client VMess + WebSocket + TLS 1.3 Outbound JSON (vnext vs Xray 26.12+ Flat)",
          lang: "json",
          content: `// Schema A: V2Ray v5 & Xray <= 26.11 classic vnext structure
{
  "tag": "proxy",
  "protocol": "vmess",
  "settings": {
    "vnext": [
      {
        "address": "your-domain.top",
        "port": 443,
        "users": [{ "id": "YOUR-GENERATED-UUID-V4", "alterId": 0, "security": "auto" }]
      }
    ]
  },
  "streamSettings": {
    "network": "ws",
    "security": "tls",
    "tlsSettings": { "serverName": "your-domain.top" },
    "wsSettings": { "path": "/archive/stream-9f2a1c4b8e", "headers": { "Host": "your-domain.top" } }
  }
}

// Schema B: Xray 26.12+ flat outbound settings structure
{
  "tag": "proxy",
  "protocol": "vmess",
  "settings": {
    "address": "your-domain.top",
    "port": 443,
    "id": "YOUR-GENERATED-UUID-V4",
    "security": "auto"
  },
  "streamSettings": {
    "network": "ws",
    "security": "tls",
    "tlsSettings": { "serverName": "your-domain.top" },
    "wsSettings": { "path": "/archive/stream-9f2a1c4b8e" }
  }
}`,
        },
      },
      {
        id: "automate-all-in-one-line",
        heading: "4. Generate, Provision ECC TLS & Audit Automatically in One Command",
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
      "Build a private V2Ray TLS 1.3 server on free-tier cloud VPS instances using $0 deSEC DNS-01 certificates, $1 NameSilo domains, or Cloudflare cf CLI.",
    readingTime: "6 min setup",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["free v2ray server", "free vmess", "cloudflare cf cli v2ray", "namesilo promo code", "desec free domain"],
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
          "Authorize DNS locally on your own VPS via NameSilo's DNS-01 ACME hook (this static documentation website never collects or handles API keys) to clean default parking IPs and issue your ECC certificate.",
        ],
        code: {
          label: "NameSilo $1.00 Off Checkout Promo Code",
          lang: "text",
          content: "NSCHINA",
        },
      },
      {
        id: "cloudflare-cf-cli-ai-deploy",
        heading: "4. Existing Cloudflare Domain: One-Sentence Zero-Token AI Deploy via Official cf CLI",
        paragraphs: [
          "Already manage a domain on Cloudflare? Skip manual Zone ID lookups and scoped API token forms. Install Cloudflare's official CLI once on your laptop (npm install -g cf && cf auth login) and paste one plain sentence to Claude Code, Cursor, Codex, or Windsurf so zero Cloudflare tokens are ever stored on your VPS:",
        ],
        code: {
          label: "One-Sentence Prompt for Desktop Coding Agents (cf CLI + GitHub Clone)",
          lang: "text",
          content: `Deploy dohwanyeo/V2Ray on my VPS 203.0.113.88: use my local cf CLI on zone example.com to create a grey-cloud A record docs.example.com pointing to 203.0.113.88 (delete any conflicting records first), then SSH in to clone https://github.com/dohwanyeo/V2Ray.git, run V2RAY_DOMAIN=docs.example.com bash install.sh, and verify 11/11 doctor checks pass.`,
        },
      },
      {
        id: "oracle-cloud-dual-firewall-checklist",
        heading: "5. Oracle Cloud Free-Tier Dual-Layer Firewall Checklist (VCN + Ubuntu iptables)",
        paragraphs: [
          "Oracle Cloud Always-Free Ampere ARM64 and AMD instances enforce two independent packet filters out of the box: (1) the VCN Subnet Security List in the Oracle web console (where you must add an Ingress Rule allowing 0.0.0.0/0 to TCP ports 80 and 443), and (2) a preloaded OS-level iptables REJECT rule inside Oracle's Ubuntu image. Our install.sh inserts persistent TCP 80/443 ACCEPT rules before that REJECT line automatically; verify anytime with sudo iptables -S INPUT | grep -E 'dport (80|443)\\b'.",
        ],
      },
    ],
    faqs: [
      { q: "Does this script run natively on Oracle Cloud Always-Free Ampere ARM64 instances?", a: "Yes. Both x86_64 and arm64 (aarch64) are supported out of the box. Remember to allow inbound TCP 80 and 443 in your Oracle Cloud VCN Security List." },
      { q: "Why did port 443 stop responding after rebooting my Oracle Cloud Ubuntu VM?", a: "Manual iptables edits without persistence reset to Oracle's default icmp-host-prohibited rule on reboot. Run sudo v2ray-ctl fix over SSH to re-apply and persist TCP 80/443 ingress rules." },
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
      "Fix V2Ray connection timeouts, 60s VMess AEAD clock skew, cloud firewall blocks, and blocked VPS IPs using 11-gate v2ray-ctl doctor and cf CLI rescue.",
    readingTime: "6 min read",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    keywords: ["v2ray troubleshooting", "v2ray connection timeout", "cloudflare cf cli rescue", "v2ray-ctl doctor"],
    relatedSlugs: ["v2ray-config", "v2rayn-windows", "free-v2ray-server"],
    sections: [
      {
        id: "three-second-doctor-audit",
        heading: "1. Run the 11-Gate Deterministic Doctor Audit First",
        paragraphs: [
          "Before editing configs or reinstalling your OS, run v2ray-ctl doctor over SSH to test all 11 layers (UTC clock drift, BBR, public DNS alignment, ECC cert validity, loopback listener, bare-IP SNI rejection, reverse-proxy HTTP 200, 404 probe guard, and local WebSocket 101 upgrade):",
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
            ["04. ACME cert issuance 403 Forbidden", "Hardened image umask 077 created 0700 webroot unreadable by Nginx worker", "Update to v1.5.1+ and run v2ray-ctl fix (restores 0755 traversal & re-issues ECC cert)"],
            ["ERR_TOO_MANY_REDIRECTS on Cloudflare", "Cloudflare SSL/TLS left on Flexible instead of Full (Strict)", "Set cf zones settings edit ssl to strict"],
          ],
        },
      },
      {
        id: "cloudflare-cf-cli-ip-rescue",
        heading: "2. Direct VPS IP Blocked (Even SSH Unreachable)? 10-Second Rescue via Official cf CLI",
        paragraphs: [
          "When a direct VPS IPv4 route is blocked, SSH port 22 usually times out at the same time. Because Mode 4 already runs standard WebSocket + Nginx TLS 1.3 with a valid ECC certificate on port 443, zero files on the server need to change.",
          "If your domain is on Cloudflare, sign in once locally with npm install -g cf && cf auth login and ask your desktop AI to enable Orange Cloud rescue (or run the 4 commands below; locking ssl to strict prevents Cloudflare's default Flexible redirect loop while the server's 15-minute systemd timer preserves Orange Cloud mode):",
        ],
        code: {
          label: "10-Second Blocked-IP Rescue from Your Laptop (No SSH Required)",
          lang: "bash",
          content: `REC_ID=$(cf dns records list --zone example.com --name docs.example.com --type A | jq -r '.[0].id')
cf dns records edit "$REC_ID" --zone example.com --body '{"proxied":true}'
cf zones settings edit ssl --zone example.com --body '{"value":"strict"}'
cf zones settings edit websockets --zone example.com --body '{"value":"on"}'`,
        },
      },
      {
        id: "us-zero-retention-ai-doctor",
        heading: "3. US AWS Zero-Retention Uncensored AI Repair (v2ray-ctl chat)",
        paragraphs: [
          "Need interactive log analysis without domestic phone KYC or proxy censorship refusals? v2ray-ctl chat connects to Morse on US AWS zero-log, zero-retention infrastructure:",
        ],
        bullets: [
          "Claim free signup troubleshooting credits: https://trymorse.ai/r/7umqje95",
          "Configure your Morse key locally on your own VPS (0600 file permissions; this documentation site never collects keys) to run read-only diagnostics via v2ray-ctl chat.",
          "Protected by three local code guardrails: automatic UUID/token redaction before outbound requests, strict read-only + v2ray-ctl fix command allowlist, and mandatory 11/11 post-fix re-verification.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use v2ray-ctl doctor and automatic dynamic IP DNS sync without an AI API key?", a: "Yes. All 11 health checks, the 15-minute systemd timer, and automatic DNS IPv4 updates run 100% locally in Python with zero external AI dependency." },
      { q: "How do I fix a 403 Forbidden error during Let's Encrypt HTTP-01 certificate issuance?", a: "Hardened Linux images with umask 077 can create 0700 ACME challenge directories that Nginx workers cannot traverse. Upgrade to v1.5.1+ and run sudo v2ray-ctl fix to enforce 0755 webroot permissions, or use Track A / Track B DNS-01 issuance." },
      { q: "What is the difference between Nginx 502 Bad Gateway and 400 Bad Request on WebSocket?", a: "502 Bad Gateway indicates the loopback v2ray.service daemon is stopped or listening on a mismatched port (fixed immediately by sudo v2ray-ctl fix); 400 Bad Request or immediate handshake drop indicates >60s UTC clock skew or a mismatched WebSocket path." },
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
  lines.push(
    g.lang === "zh"
      ? "> 独立开源文档声明：本站是 github.com/dohwanyeo/V2Ray 的社区配置文档，与 Project V / V2Fly 及 2dust 官方无隶属关系，不托管任何可执行文件，亦不收集任何密钥。"
      : "> Independent Community Notice: Unaffiliated with Project V / V2Fly or 2dust. Pure static documentation for github.com/dohwanyeo/V2Ray; hosts zero binaries and collects zero credentials.",
  );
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
  lines.push(
    lang === "zh"
      ? "> 独立开源文档声明：本站（V2Ray Mode 4 Docs）是 github.com/dohwanyeo/V2Ray 的社区配置文档，与 Project V / V2Fly（v2fly.org）及 2dust 官方无隶属关系，不托管任何可执行程序，亦不收集任何密钥。"
      : "> Independent Community Notice: V2Ray Mode 4 Docs documents github.com/dohwanyeo/V2Ray and is unaffiliated with Project V / V2Fly (v2fly.org) or 2dust. Pure static documentation; hosts zero executable downloads and collects zero credentials.",
  );
  lines.push("");
  lines.push(h.lead);
  lines.push("");
  lines.push(lang === "zh" ? "## GitHub 源码克隆与审计部署 (Ubuntu 20.04+ / Debian 12+)" : "## Clone & Audit from GitHub (Ubuntu 20.04+ / Debian 12+)");
  lines.push("");
  lines.push("```bash");
  lines.push(INSTALL_COMMANDS.main);
  lines.push("```");
  lines.push("");
  lines.push(
    lang === "zh"
      ? "## Cloudflare 官方 cf CLI 一句话 AI 部署与被墙 10 秒复活"
      : "## Official Cloudflare cf CLI One-Sentence AI Deploy & 10s Blocked-IP Rescue",
  );
  lines.push("");
  lines.push("```bash");
  lines.push("# 1. Local setup once: npm install -g cf && cf auth login");
  lines.push("cf dns records create --zone example.com --body '{\"type\":\"A\",\"name\":\"docs.example.com\",\"content\":\"203.0.113.88\",\"ttl\":1,\"proxied\":false}'");
  lines.push("ssh root@203.0.113.88 \"git clone https://github.com/dohwanyeo/V2Ray.git /tmp/v2ray-mode4 && V2RAY_DOMAIN=docs.example.com bash /tmp/v2ray-mode4/install.sh\"");
  lines.push("");
  lines.push("# 2. Blocked-IP 10-second rescue without SSH (Orange Cloud + Full Strict + WebSockets)");
  lines.push("REC_ID=$(cf dns records list --zone example.com --name docs.example.com --type A | jq -r '.[0].id')");
  lines.push("cf dns records edit \"$REC_ID\" --zone example.com --body '{\"proxied\":true}'");
  lines.push("cf zones settings edit ssl --zone example.com --body '{\"value\":\"strict\"}'");
  lines.push("cf zones settings edit websockets --zone example.com --body '{\"value\":\"on\"}'");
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
