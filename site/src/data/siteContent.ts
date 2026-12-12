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
  shortTitle: string;
  title: string;
  description: string;
  readingTime: string;
  updatedAt: string;
  keywords: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
}

export const SITE_ORIGIN = "https://dohwanyeo.github.io";
export const BASE_PATH = "/V2Ray";
export const REPO_URL = "https://github.com/dohwanyeo/V2Ray";
export const RELEASE_TAG = "v1.2.0";
export const NAMESILO_URL = "https://www.namesilo.com/?rid=041c026wk";
export const NAMESILO_COUPON = "NSCHINA";
export const MORSE_URL = "https://trymorse.ai/r/7umqje95";

export const INSTALL_COMMANDS = {
  main: "bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)",
  release: `bash <(curl -fsSL https://github.com/dohwanyeo/V2Ray/releases/download/${RELEASE_TAG}/install.sh)`,
  mirror: "bash <(curl -fsSL https://dohwanyeo.github.io/V2Ray/install.sh)",
  wget: "wget -qO /tmp/v2ray-install.sh https://dohwanyeo.github.io/V2Ray/install.sh && bash /tmp/v2ray-install.sh",
};

export const DOCTOR_GATES = [
  { id: "01", key: "utc_clock_sync", zh: "服务器 UTC 时钟偏移 < 60 秒 (保障 AEAD 握手)", en: "Server UTC clock drift < 60s (AEAD handshake requirement)" },
  { id: "02", key: "tcp_bbr_congestion", zh: "Linux 内核 TCP BBR + FQ 队列加速已激活", en: "Linux kernel TCP BBR + FQ congestion queue active" },
  { id: "03", key: "dns_ipv4_alignment", zh: "域名公网 A 记录与当前 VPS 网卡公网 IPv4 一致", en: "Domain public DNS A record matches live VPS IPv4" },
  { id: "04", key: "tls_ecc_certificate", zh: "Let's Encrypt ECC P-256 真证书有效且余量充足", en: "Let's Encrypt ECC P-256 TLS 1.3 cert valid with renewal margin" },
  { id: "05", key: "v2ray_loopback_proc", zh: "V2Ray 核心仅监听 127.0.0.1 随机内环高端口", en: "V2Ray core isolated on 127.0.0.1 randomized loopback port" },
  { id: "06", key: "nginx_config_syntax", zh: "Nginx 前置门控配置语法与 80/443 监听正常", en: "Nginx front-gate configuration syntax & 80/443 listeners healthy" },
  { id: "07", key: "bare_ip_sni_reject", zh: "直扫纯 IP:443 触发 ssl_reject_handshake 拒绝握手", en: "Direct bare-IP:443 scan rejected via ssl_reject_handshake" },
  { id: "08", key: "academic_camouflage", zh: "浏览器访问域名首页动态返回海外真实学术站 HTTP 200", en: "HTTPS domain root serves live open-access academic HTML (200 OK)" },
  { id: "09", key: "ws_path_probe_guard", zh: "普通 HTTP 请求试探秘密路径直接返回标准 404", en: "Plain HTTP GET probe on secret WebSocket path returns clean 404" },
  { id: "10", key: "websocket_upgrade", zh: "标准 WebSocket Upgrade 握手返回 101 内环连通", en: "Authenticated WebSocket Upgrade handshake returns 101" },
  { id: "11", key: "systemd_autoheal", zh: "每 15 分钟 systemd 后台自愈与换 IP 同步定时器在线", en: "15-minute systemd self-healing & dynamic DNS timer armed" },
];

export const HOME_DATA = {
  zh: {
    langLabel: "简体中文",
    switchLabel: "English",
    switchHref: `${BASE_PATH}/en/`,
    metaTitle: "V2Ray 一键安装搭建脚本 · Mode 4 真站伪装多年防封与 AI 自愈文档中心",
    metaDesc:
      "面向 Ubuntu 与 Debian 的生产级 V2Ray 一键安装搭建脚本官方文档：VMess AEAD + WebSocket + Nginx TLS 1.3 真证书 + 纯 IP 握手拦截 + 海外真实学术站动态反代伪装 + 自动域名解析 + 11 项自愈巡检。",
    kicker: "SPEC // MODE 04 · 多年零封禁真站伪装生产架构",
    h1Main: "V2Ray 一键安装搭建脚本",
    h1Accent: "纯 IP 防扫拦截 · 自动域名签证书 · 11 项自愈巡检",
    lead:
      "为什么绝大多数新手自建节点几天就被封 IP，老手部署的服务器却能连续稳定跑上好几年？答案全在域名与前置伪装层。本项目砍掉所有裸奔隐患，把买域名、清默认停靠记录、写 DNS 解析、签 ECC 真证书与日常 AI 排障做成了零门槛自动化向导。",
    metrics: [
      { value: "0 字节泄露", label: "纯 IP 扫描直接拒绝 TLS 握手" },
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
    stepsTitle: "新手 0 到 5 步照做清单",
    stepsSub: "无需手写任何一条 Nginx 配置或 DNS 解析记录，全程只需按顺序完成 5 个动作：",
    steps: [
      { step: "00", user: "准备一台海外 Ubuntu 20.04+ 或 Debian 11+ 服务器，在云面板安全组放行 TCP 80 与 443", auto: "自动识别 x86_64 / arm64 架构、系统版本与当前网卡公网 IPv4" },
      { step: "01", user: "任选 $1 独立顶级域名（支付宝约 7 元）或准备常用邮箱领 $0 德国基金会免费域名", auto: "从根源上杜绝无域名纯 IP 裸奔与万人共用伪装域名连坐" },
      { step: "02", user: "以 root 身份 SSH 登录服务器，粘贴上方一键安装命令回车", auto: "自动校准服务器 UTC 时间（消除 AEAD 60 秒断联隐患）并开启内核 TCP BBR" },
      { step: "03", user: "按终端提示粘贴域名 API Key，或输一次邮箱并点一下激活邮件链接", auto: "自动清空域名商默认自带的广告停靠 IP、写入 A 记录并签发 ECC P-256 真证书" },
      { step: "04", user: "等待终端自动跑完 11 项全链路验收，确认屏幕打印 11/11 [PASS]", auto: "自动部署纯 IP 握手拒绝、海外真实公共学术库动态反代与 127.0.0.1 内环隧道" },
      { step: "05", user: "用 v2rayNG / v2rayN / 小火箭 / Clash 直接扫终端二维码开机上网", auto: "后台挂载每 15 分钟 systemd 自愈巡检，换 IP 自动同步 DNS，证书到期自动续签" },
    ],
    lanesTitle: "交互式三层流量分流演示：外部扫描器看到的是什么？",
    lanesSub: "点击下方三种真实公网请求类型，查看 Nginx 前置门控的实时响应与证书暴露情况：",
    lanes: [
      {
        id: "scan",
        badge: "通道 01 · 全网扫描器直扫纯 IP",
        tone: "crimson",
        req: "TLS ClientHello -> https://203.0.113.88:443 (无域名 SNI 或伪造 Host)",
        nginx: "匹配 default_server -> 执行 ssl_reject_handshake on",
        resp: "TLS Alert: handshake_failure (连接在握手首包即被掐断，0 证书字节吐出)",
        verdict: "扫描器既拿不到你的域名，也探测不到任何代理响应头",
      },
      {
        id: "censor",
        badge: "通道 02 · 浏览器或审查主动访问域名",
        tone: "cobalt",
        req: "GET https://your-domain.top/ (携带合法域名 SNI 的普通浏览器请求)",
        nginx: "匹配 server_name -> 动态 SNI 反代海外开放获取公共学术文献库",
        resp: "HTTP/2 200 OK · 返回完整真实的海外学术论文检索网页与真实静态资源",
        verdict: "无默认欢迎页、无空白页、无千篇一律的静态假网页模板指纹",
      },
      {
        id: "client",
        badge: "通道 03 · 授权客户端加密隧道连接",
        tone: "emerald",
        req: "GET https://your-domain.top/archive/stream-9f2a1c (TLS 1.3 + Upgrade: websocket + AEAD UUID)",
        nginx: "校验随机秘密路径 + Upgrade 头通过 -> 转发至 127.0.0.1 随机内环端口",
        resp: "HTTP/1.1 101 Switching Protocols · 建立全双工 VMess AEAD + BBR 高速隧道",
        verdict: "V2Ray 核心从头到尾不监听公网网卡，普通 HTTP 试探该路径一律返 404",
      },
    ],
    faqs: [
      {
        q: "为什么服务器跑 v2ray-ctl doctor 显示 11/11 全绿，手机或电脑还是连不上？",
        a: "服务器端 11 项全绿代表 DNS、TLS 1.3 真证书、纯 IP 防扫、学术伪装页和本机内环隧道均已 100% 正常。客户端连不上只需查两处：一是登录 AWS、甲骨文、Google Cloud 或阿里云国际后台，在网页安全组放行入站 TCP 80 与 443；二是在手机或电脑系统设置里点一次“自动同步网络时间”，确保与标准 UTC 时间误差在 60 秒以内。",
      },
      {
        q: "VPS 更换了新的公网 IP 后，需要重装系统或重新买域名吗？",
        a: "完全不需要。只要安装时使用的是方案 A（NameSilo / Cloudflare API）或方案 B（deSEC 免费域名），系统每 15 分钟的后台定时器会自动把域名解析更新到新 IP；你也可以在换完 IP 后 SSH 登录执行一行 v2ray-ctl fix 秒级同步，手机与电脑客户端无需修改任何配置。",
      },
      {
        q: "NameSilo 新买的域名为什么用别的脚本总是签不出证书？",
        a: "NameSilo 新注册域名默认自带 2 到 4 条指向官方广告停靠页的 A 记录。新手手工添加自己的服务器 IP 时若漏删默认停靠记录，Let's Encrypt 验证就会命中广告 IP 导致签发失败。本脚本通过 NameSilo API 自动清空全部旧停靠记录后再写入纯净解析。",
      },
      {
        q: "特殊时期海外直连晚高峰丢包严重，能否开启 Cloudflare CDN 中转？",
        a: "可以无损开启。VMess + WebSocket + TLS 1.3 (443 端口) 原生兼容 Cloudflare CDN。将托管在 Cloudflare 的域名点亮橙色云朵（开启代理），并把 Cloudflare 的 SSL/TLS 模式设为 Full (Strict) 完全严格模式，即可切入 CDN 中转。",
      },
    ],
  },
  en: {
    langLabel: "English",
    switchLabel: "简体中文",
    switchHref: `${BASE_PATH}/`,
    metaTitle: "V2Ray Server One-Click Install & Config Script · Mode 4 Website Camouflage & AI Self-Healing Docs",
    metaDesc:
      "Production V2Ray one-click install and configuration documentation for Ubuntu & Debian Linux: VMess AEAD + WebSocket + Nginx TLS 1.3 + Bare-IP TLS Handshake Reject + Live Academic Website Camouflage + 11-Gate Auto-Heal.",
    kicker: "SPEC // MODE 04 · ANTI-PROBE PRODUCTION CAMOUFLAGE ARCHITECTURE",
    h1Main: "V2Ray One-Click Install Stack",
    h1Accent: "Bare-IP TLS Guard · Auto DNS & ECC Cert · 11-Gate Self-Healing",
    lead:
      "Why do most self-hosted V2Ray servers get their VPS IPs blocked within days while veteran deployments stay online for years? Beginners get stuck on domain and DNS records and fall back to bare-IP proxies or self-signed certs. This project automates domain onboarding, parking-IP cleanup, ECC TLS 1.3 issuance, academic site camouflage, and zero-retention AI repair.",
    metrics: [
      { value: "0 Byte Leak", label: "Bare-IP scans hit ssl_reject_handshake" },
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
    stepsTitle: "0-to-5 Beginner Deployment Checklist",
    stepsSub: "Zero manual Nginx editing or DNS zone configuration required:",
    steps: [
      { step: "00", user: "Provision an Ubuntu 20.04+ or Debian 11+ VPS and open inbound TCP 80 & 443 in your cloud firewall", auto: "Detects x86_64 / arm64 CPU architecture, OS release, and public IPv4" },
      { step: "01", user: "Pick Track A ($1 NameSilo independent domain) or Track B ($0 email-activated deSEC domain)", auto: "Eliminates bare-IP exposure and overcrowded shared SNI fingerprints" },
      { step: "02", user: "SSH into your VPS as root and paste the one-click install command above", auto: "Synchronizes UTC clock (< 60s AEAD tolerance) and activates kernel TCP BBR" },
      { step: "03", user: "Paste your domain API key, or enter your email once and click the confirmation email link", auto: "Purges default registrar parking IPs, writes A record, and issues ECC P-256 TLS cert" },
      { step: "04", user: "Watch the installer run all 11 audit gates until 11/11 [PASS] prints in green", auto: "Configures ssl_reject_handshake, live academic archive proxy, and loopback WebSocket" },
      { step: "05", user: "Scan the terminal QR code in v2rayNG, v2rayN, Shadowrocket, or Clash Meta", auto: "Arms a 15-minute systemd timer for automatic dynamic IP DNS sync and cert renewal" },
    ],
    lanesTitle: "Interactive 3-Lane Traffic Simulator: What Active Scanners See",
    lanesSub: "Select an incoming traffic profile below to inspect how the Nginx front-gate responds:",
    lanes: [
      {
        id: "scan",
        badge: "LANE 01 · AUTOMATED BARE-IP PORT SCANNER",
        tone: "crimson",
        req: "TLS ClientHello -> https://203.0.113.88:443 (missing or mismatched SNI)",
        nginx: "Matches default_server -> enforces ssl_reject_handshake on",
        resp: "TLS Alert: handshake_failure (connection dropped at first packet, 0 cert bytes leaked)",
        verdict: "Scanners cannot discover your domain name or detect any V2Ray header",
      },
      {
        id: "censor",
        badge: "LANE 02 · BROWSER OR ACTIVE CENSOR VISIT",
        tone: "cobalt",
        req: "GET https://your-domain.top/ (valid HTTPS browser request with matching SNI)",
        nginx: "Matches server_name -> live SNI reverse-proxy to open-access academic archive",
        resp: "HTTP/2 200 OK · Serves real, dynamic academic literature HTML and assets",
        verdict: "Zero blank screens, zero default Nginx stubs, zero fingerprinted fake HTML templates",
      },
      {
        id: "client",
        badge: "LANE 03 · AUTHORIZED V2RAY AEAD CLIENT",
        tone: "emerald",
        req: "GET https://your-domain.top/archive/stream-9f2a1c (TLS 1.3 + Upgrade: websocket + AEAD UUID)",
        nginx: "Verifies secret randomized path + WS Upgrade -> forwards to 127.0.0.1 loopback port",
        resp: "HTTP/1.1 101 Switching Protocols · Full-duplex VMess AEAD tunnel + TCP BBR",
        verdict: "V2Ray never binds to public interfaces; plain HTTP probes on the path get 404",
      },
    ],
    faqs: [
      {
        q: "Why do clients time out even when v2ray-ctl doctor reports 11/11 [PASS]?",
        a: "An 11/11 server score confirms DNS, ECC TLS 1.3, bare-IP SNI rejection, academic camouflage, and the local WebSocket tunnel are healthy. Check two external items: open inbound TCP 80 and 443 in your cloud provider web Security Group (AWS, Oracle, GCP, Alibaba Cloud), and re-sync automatic network time on your phone or PC so UTC drift stays under 60 seconds.",
      },
      {
        q: "Do I need to reinstall when my VPS public IPv4 changes?",
        a: "No. Deployments configured with Track A (NameSilo / Cloudflare API) or Track B (deSEC) automatically detect public IPv4 changes every 15 minutes and update your DNS A record. Run v2ray-ctl fix after an IP change for instant DNS synchronization without editing client configs.",
      },
      {
        q: "Why do manual NameSilo setups often fail Let's Encrypt certificate validation?",
        a: "Fresh NameSilo domains ship with 2 to 4 default parking A records pointing to ad pages. Adding your VPS IP without deleting those parking IPs causes ACME HTTP-01 validation to hit parking servers. Our wizard purges all stale parking records via the NameSilo API automatically.",
      },
      {
        q: "Can I enable Cloudflare CDN proxying during heavy network congestion?",
        a: "Yes. VMess + WebSocket + TLS 1.3 on port 443 works natively behind Cloudflare CDN. Switch your Cloudflare DNS record to Proxied (orange cloud) and set Cloudflare SSL/TLS mode to Full (Strict).",
      },
    ],
  },
};

export const GUIDES: GuideArticle[] = [
  // ==================== ZH GUIDES ====================
  {
    slug: "vmess-ws-tls-camouflage",
    lang: "zh",
    code: "GUIDE // 01",
    shortTitle: "真站伪装与纯 IP 防扫原理",
    title: "V2Ray WebSocket + TLS 1.3 真站伪装多年防封架构详解 (ssl_reject_handshake 防扫实战)",
    description:
      "深度解析自建 V2Ray 节点被封 IP 的三大主动探测诱因，拆解 Nginx ssl_reject_handshake 纯 IP 握手拦截、海外开放学术库动态 SNI 反代与 127.0.0.1 内环隔离配置。",
    readingTime: "6 分钟精读",
    updatedAt: "2026-12-11",
    keywords: ["v2ray ws tls 搭建", "v2ray 伪装", "ssl_reject_handshake", "vps ip 被封", "vmess aead"],
    sections: [
      {
        id: "why-ips-get-blocked",
        heading: "1. 为什么常规自建 V2Ray 节点几天就被封 IP？",
        paragraphs: [
          "复核大量被封端口与被封 IP 的自建实例后可以发现，问题极少出在加密算法本身，几乎全部出在握手前置层暴露了明显的代理指纹。",
          "全网自动化探测系统每天都在按网段轮询海外机房 IPv4 的 443 端口。当你的服务器没有绑定独立域名、使用了自签假证书、或者在纯 IP 被扫描时原样吐出了绑定的域名证书，探测系统不需要解密任何数据包就能直接标记该 IP 的用途。",
        ],
        table: {
          headers: ["高危暴露行为", "主动探测器抓到的铁证", "Mode 4 架构的硬件级消除方式"],
          rows: [
            ["纯 IP 裸奔无域名", "无正常 HTTPS SNI 站点语义，端口特征直接裸露", "强制走双轨自动域名向导，零裸奔选项"],
            ["纯 IP:443 吐出真证书", "扫 IP 即泄露你的私有域名与证书签发记录", "default_server 强制开启 ssl_reject_handshake on"],
            ["使用静态假网页模板", "网页哈希与千人一面的伪装模板库直接撞库", "动态 SNI 反代海外真实开放获取公共学术文献站"],
            ["V2Ray 直接监听公网端口", "畸形 HTTP 请求直接触发代理核心特征报错响应", "V2Ray 仅绑定 127.0.0.1，非 Upgrade 请求一律返 404"],
          ],
        },
      },
      {
        id: "bare-ip-tls-rejection",
        heading: "2. 纯 IP 握手硬件级拦截：ssl_reject_handshake",
        paragraphs: [
          "很多教程虽然配了 Nginx + TLS，却漏写了针对未知 Host 与纯 IP 的默认拦截块。导致任何人只要对 https://你的服务器IP:443 发起一次连接，Nginx 就会把你唯一的那张域名证书拱手送出。",
          "本项目的控制面脚本 scripts/v2ray_ctl.py 会自动检测系统 Nginx 版本：在现代 Nginx (1.19.4+) 上直接启用原生 ssl_reject_handshake on，在收到不带正确域名 SNI 的握手首包时直接断开 TLS，连一个字节的证书信息都不会泄露。",
        ],
        code: {
          label: "自动生成的 Nginx 纯 IP 握手拒绝门控 (/etc/nginx/conf.d/v2ray-mode4.conf)",
          lang: "nginx",
          content: `server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
}`,
        },
        callout: {
          tone: "tip",
          title: "如何用一行命令验证你自己的服务器有没有泄露证书？",
          body: "在本机运行 v2ray-ctl doctor，第 07 项 bare_ip_sni_reject 会直接对本机公网 IP 发起无 SNI 探测，确认握手被拒绝才判绿通过。",
        },
      },
      {
        id: "academic-sni-proxy",
        heading: "3. 海外真实开放学术文献库动态反代伪装",
        paragraphs: [
          "静态下载一套小游戏或个人简历 HTML 放在服务器上早已过时，因为静态模板的目录结构与 ETag 指纹极易被批量聚类。",
          "本脚本在初始化时从非 Cloudflare 托管的海外真实开放获取公共学术归档库（如 arxiv.org、gutenberg.org、planetmath.org、openlibrary.org）中选取上游源，通过 proxy_ssl_server_name on 动态反代并改写跳转头。任何人工或爬虫访问你的域名根目录，看到的都是实时更新的真实学术站点。",
        ],
      },
      {
        id: "cloudflare-cdn-rescue",
        heading: "4. 兼容 Cloudflare CDN 橙色云朵中转救急",
        paragraphs: [
          "由于 Mode 4 采用标准 443 端口 HTTPS + WebSocket 协议，平时保持 DNS 直连可享受 BBR 最低延迟；若遇到极端网络波动或机房线路绕路，只需把域名托管在 Cloudflare 并点亮橙色云朵代理，将 SSL/TLS 模式设为 Full (Strict) 完全严格模式，即可平滑切入全球 CDN 节点中转。",
        ],
      },
    ],
    faqs: [
      { q: "反代海外学术站会消耗我自己的服务器日常流量吗？", a: "只有当外部浏览器或扫描器主动访问你的域名网页路径时才会产生极少量网页转发流量，平时你自己的客户端走秘密 WebSocket 隧道完全不触发上游网页请求。" },
    ],
  },
  {
    slug: "domain-and-ssl-setup",
    lang: "zh",
    code: "GUIDE // 02",
    shortTitle: "$1 独立域名与 $0 免费域名教程",
    title: "自建 V2Ray 零门槛域名与 ECC 真证书指南：1 美元 NameSilo 支付宝注册与 0 元德国 deSEC 免 80 端口签发",
    description:
      "手把手图文级拆解 NameSilo 1 美元独立顶级域名支付宝扫码购买、NSCHINA 优惠码立减 $1、API 自动清空默认停靠 IP，以及德国 deSEC 基金会免费域名 60 秒开户全流程。",
    readingTime: "5 分钟实操",
    updatedAt: "2026-12-11",
    keywords: ["namesilo 优惠码", "v2ray 域名解析", "免费域名 v2ray", "desec dedyn.io", "acme.sh ecc 证书"],
    sections: [
      {
        id: "track-a-namesilo",
        heading: "1. 方案 A（主力推荐）：1 美元 NameSilo 独立顶级域名（支付宝约 7 元）",
        paragraphs: [
          "想要一台服务器稳稳当当用上两三年不折腾，最核心的投资就是花 1 美元买一个完全归你自己独享的独立顶级域名。独立域名没有任何陌生邻居共用后缀，信誉度 100% 干净可控。",
          "NameSilo 是老牌 ICANN 认证注册商，默认赠送永久免费 WHOIS 隐私保护（不会公开你的邮箱与姓名），不需要双币信用卡，直接用支付宝扫码就能付，配合专属优惠码首年最低仅需 1 美元：",
        ],
        bullets: [
          "第 1 步：打开 NameSilo 注册入口 https://www.namesilo.com/?rid=041c026wk 搜索任意冷门便宜后缀（如 .top 或 .sbs 首年约 $1.88，.xyz 约 $2.79），点击 Add 加入购物车。",
          "第 2 步：在结账页面 Promo / Coupon Code 输入框填入优惠码 NSCHINA 并点击 Apply，账单立减 $1.00（最低实付 $1.00），支付方式选 Alipay 支付宝完成付款。",
          "第 3 步：打开 NameSilo 后台 API Manager (https://www.namesilo.com/account_api.php)，勾选同意条款并点击 Submit 生成一串 API Key。",
          "第 4 步：在服务器运行一键安装脚本，域名通道选 1，直接粘贴这串 API Key，脚本会在几秒内自动列出你刚买的域名、清空默认广告停靠记录、写入 VPS IP 并签好真证书。",
        ],
        code: {
          label: "NameSilo 结账立减 $1.00 专属优惠码 (点击右侧一键复制)",
          lang: "text",
          content: "NSCHINA",
        },
        callout: {
          tone: "warn",
          title: "为什么不建议新手去 NameSilo 网页后台手动填 A 记录？",
          body: "NameSilo 新域名出厂自带多条指向广告停靠页的默认 A 记录。手工只添新记录而不删旧记录会导致 DNS 轮询返回错误 IP，Let's Encrypt 签证书必败。直接把 API Key 交给本脚本即可全自动清理干净。",
        },
      },
      {
        id: "track-b-desec",
        heading: "2. 方案 B（零成本体验）：德国 deSEC 安全基金会 0 元免费域名",
        paragraphs: [
          "如果你暂时不想买域名，或者想先零成本验证服务器线路质量，千万不要去用早已烂大街的公共伪装域名，直接使用脚本内置的通道 2（德国非营利网络安全基金会 deSEC 运营的 *.dedyn.io）。",
          "deSEC 已正式收录进 Mozilla 公共后缀列表（PSL），意味着每个用户的子域名在浏览器与 Let's Encrypt 眼里都视同独立站点，独享每周 50 张证书签发额度且强制开启 DNSSEC 安全签名。",
        ],
        bullets: [
          "运行一键安装命令后输入 2 选择 deSEC 免费域名通道。",
          "在终端输入一次你的常用邮箱，脚本自动生成干净的学术风子域名并向该邮箱发送确认链接。",
          "手机打开邮件点一下激活链接，脚本每 5 秒自动轮询识别，激活瞬间自动生成永久续期令牌并走 DNS-01 接口签出 ECC 真证书（就算云厂商封了 80 端口也照样一次签出）。",
        ],
      },
      {
        id: "track-c-cloudflare",
        heading: "3. 已有 Cloudflare 托管域名的极速接入",
        paragraphs: [
          "如果你手里已经有托管在 Cloudflare 的域名，在安装向导选 3，填入你在 Cloudflare 后台创建的 Zone DNS -> Edit 权限 API Token 与目标子域名（如 node1.example.com），脚本会自动走 Cloudflare DNS-01 接口 20 秒内签出 ECC P-256 真证书。",
        ],
      },
    ],
    faqs: [
      { q: "NameSilo 优惠码 NSCHINA 每个账号可以用几次？", a: "NameSilo 官方规则为每个新注册账户首单可享受 1 美元立减优惠，续费或管理均自带永久免费 WHOIS 隐私保护。" },
    ],
  },
  {
    slug: "clients-v2rayng-v2rayn-shadowrocket",
    lang: "zh",
    code: "GUIDE // 03",
    shortTitle: "全平台客户端导入与排障",
    title: "2026 全平台客户端导入与分流排障手册：v2rayNG 安卓、v2rayN Windows、Shadowrocket 小火箭与 Clash Meta",
    description:
      "详解 V2Ray Mode 4 部署完成后如何在 Android v2rayNG、Windows v2rayN、iOS Shadowrocket 小火箭、macOS Clash Verge Rev / FlClash 中扫码导入、配置国内外分流与排查 AEAD 60 秒时钟偏移。",
    readingTime: "6 分钟实操",
    updatedAt: "2026-12-11",
    keywords: ["v2rayng 教程", "v2rayn 配置", "shadowrocket 小火箭 vmess", "clash verge rev 导入", "vmess aead 时间同步"],
    sections: [
      {
        id: "export-credentials",
        heading: "1. 随时调出终端二维码与一键导入链接",
        paragraphs: [
          "安装结束时终端会自动打印全套连接信息。日后任何时候添加新手机或新电脑，只需 SSH 登录服务器执行一行命令即可重印二维码、通用 vmess:// 链接以及 Clash Meta (Mihomo) 单行 YAML 配置：",
        ],
        code: {
          label: "在服务器查看二维码与客户端导入配置",
          lang: "bash",
          content: "v2ray-ctl info",
        },
      },
      {
        id: "platform-matrix",
        heading: "2. 四大主流操作系统客户端推荐与设置要点",
        paragraphs: [
          "本脚本采用标准 VMess AEAD (alterId: 0) + WebSocket + TLS 1.3 参数，无需任何私有魔改客户端，主流开源软件开箱即连：",
        ],
        table: {
          headers: ["操作系统", "首选客户端", "安装包架构选择", "导入与分流关键设置"],
          rows: [
            ["Android 安卓", "v2rayNG / FlClash / Karing", "现代手机一律选 arm64-v8a.apk", "右上角 + 号扫终端二维码；设置 -> 预定义规则选“绕过局域网及大陆地址”"],
            ["Windows 电脑", "v2rayN / Clash Verge Rev", "64 位系统选 windows-64 包", "复制 vmess:// 链接在主界面按 Ctrl+V；测速按 Ctrl+R 测真连接延迟，底部开启系统代理"],
            ["iPhone / iPad", "Shadowrocket (小火箭) / Karing", "非国区 Apple ID App Store 获取", "右上角扫码框直接扫终端二维码；首页“全局路由”保持“配置 (Config)”即可自动分流"],
            ["macOS 苹果电脑", "Clash Verge Rev / FlClash / v2rayN", "M1-M4 芯片选 arm64，老款选 x64", "复制 v2ray-ctl info 输出的 Mihomo 单行代理配置或通过订阅转换导入"],
          ],
        },
      },
      {
        id: "clock-skew-and-proxy-cleanup",
        heading: "3. 两大新手高频客户端假故障秒解",
        paragraphs: [
          "第一，VMess AEAD 60 秒时钟校验：为了彻底防御重放攻击，现代 V2Ray v5 核心强制启用 AEAD 认证，要求你的手机或电脑系统时间与标准 UTC 时间误差在 60 秒以内。如果服务器体检 11 项全绿但客户端显示超时，去手机或 Windows 时间设置里点一次“立即同步时间”立刻恢复。",
          "第二，Windows 关掉软件后国内网页打不开：这是非正常强杀代理客户端后，Windows 系统代理开关仍指向已关闭的本地端口所致。进入 Windows 设置 -> 网络和 Internet -> 代理 -> 关闭“使用代理服务器”即可一秒恢复。",
        ],
      },
    ],
    faqs: [
      { q: "为什么在 v2rayN 里点 Ping 延迟显示超时，但实际能正常打开 Google？", a: "许多海外机房默认禁用了 ICMP Ping 响应，传统 Ping 测不出真实连通性。请在 v2rayN 中使用 Ctrl+R（真连接延迟 / Real Delay），它会通过真实的 HTTPS 握手测量可用延迟。" },
    ],
  },
  {
    slug: "self-healing-and-ai-doctor",
    lang: "zh",
    code: "GUIDE // 04",
    shortTitle: "11 项自愈与零留存 AI 检修",
    title: "VPS 换 IP 自动改 DNS 解析与 11 项自愈检修手册 (v2ray-ctl doctor + 美国零留存无审计 AI 排障)",
    description:
      "详解 v2ray-ctl 控制面的 11 项确定性健康门控、每 15 分钟 systemd 换 IP 动态 DNS 自愈机制，以及如何接入美国 AWS 零留存无审计 Morse AI 排障工程师。",
    readingTime: "6 分钟精读",
    updatedAt: "2026-12-11",
    keywords: ["v2ray 连不上 排查", "vps 换ip 自动改解析", "v2ray-ctl doctor", "零留存 ai 排障"],
    sections: [
      {
        id: "deterministic-doctor",
        heading: "1. 告别盲猜日志：11 项确定性全链路体检 (v2ray-ctl doctor)",
        paragraphs: [
          "传统一键脚本出问题后只会让你自己翻几千行 Nginx 与 systemd 日志。本项目内置的 v2ray-ctl doctor 会在 3 秒内对时钟、内核 BBR、公网 DNS 对齐、ECC 证书有效期、本机内环进程、纯 IP 握手拒绝、学术伪装页 HTTP 200、非 WS 路径 404 防护、WebSocket 101 握手与自愈定时器逐项实测打分。",
        ],
        code: {
          label: "常用运维体检与一键自愈命令",
          lang: "bash",
          content: `v2ray-ctl doctor          # 终端彩色输出 11 项体检报告
v2ray-ctl doctor --json   # 输出结构化 JSON 供自动化脚本或桌面 AI 读取
v2ray-ctl fix             # 一键幂等修复异常项（含换公网 IP 后立即更新域名 DNS）`,
        },
      },
      {
        id: "dynamic-ip-sync",
        heading: "2. 动态公网 IP 变动与换 IP 免重装自动同步",
        paragraphs: [
          "使用动态 IP VPS（如部分台湾 Hinet、日本软银或按流量计费可随时更换弹性 IP 的云主机）时，以往每次换 IP 都得登录域名商后台手动改解析。本脚本部署的 v2ray-autoheal.timer 每 15 分钟巡检一次本机网卡公网 IPv4，一旦发现变动即自动调用 NameSilo、deSEC 或 Cloudflare 接口把域名指向新 IP，客户端零感知自动重连。",
        ],
      },
      {
        id: "morse-zero-retention-ai",
        heading: "3. 美国 AWS 零留存无审计中文 AI 排障助手 (v2ray-ctl chat)",
        paragraphs: [
          "许多运维工具推荐用户填写国内大模型官方 API，既强制要求国内手机号实名认证，又会在日志出现 V2Ray、VMess 或端口阻断字样时直接触发审查拒答。",
          "v2ray-ctl chat 专门对接部署在美国 AWS 零日志、零数据留存环境上的 Morse 推理接口（新用户注册即送免费体验额度，无需国内手机号实名）：",
        ],
        bullets: [
          "打开专属注册入口领取免费额度：https://trymorse.ai/r/7umqje95",
          "进入控制台 https://console.trymorse.ai 点击 Create key 生成 sk_morse_ 开头的密钥。",
          "在服务器运行 v2ray-ctl chat 粘贴密钥（本机 0600 权限隔离保存），直接用中文描述故障现象即可。",
          "内置三道本地代码级护栏：第一，发送前本地正则强制抹除 UUID、令牌与私钥路径；第二，仅允许只读诊断与 v2ray-ctl fix 白名单动作；第三，修复后强制重跑 11 项体检，全绿通过才允许汇报修好。",
        ],
      },
    ],
    faqs: [
      { q: "不配置 AI 密钥可以使用 v2ray-ctl doctor 和 v2ray-ctl fix 吗？", a: "完全可以！11 项体检、每 15 分钟后台自愈定时器与换 IP 自动同步 DNS 均为纯本地确定性 Python 代码，无需任何外部 AI 密钥即可独立运行；即使在离线状态下运行 v2ray-ctl chat，也会自动回退到内置离线排障规则库。" },
    ],
  },

  // ==================== EN GUIDES ====================
  {
    slug: "vmess-ws-tls-camouflage",
    lang: "en",
    code: "GUIDE // 01",
    shortTitle: "Mode 4 Camouflage & Bare-IP Guard",
    title: "V2Ray VMess + WebSocket + Nginx TLS 1.3 Website Camouflage Architecture (ssl_reject_handshake Anti-Probe Guide)",
    description:
      "Technical deep dive into why bare-IP V2Ray servers get fingerprinted and how Nginx ssl_reject_handshake, live open-access academic site proxying, and loopback WebSocket isolation protect server reputation for years.",
    readingTime: "6 min read",
    updatedAt: "2026-12-11",
    keywords: ["v2ray ws tls nginx", "v2ray website camouflage", "ssl_reject_handshake", "vmess aead setup"],
    sections: [
      {
        id: "why-ips-get-blocked",
        heading: "1. Why Typical Self-Hosted V2Ray Servers Lose Their IPs Within Days",
        paragraphs: [
          "Auditing blocked VPS deployments reveals a consistent pattern: modern encrypted payloads are rarely broken mathematically; instead, servers expose obvious proxy fingerprints during the initial TCP and TLS handshake.",
          "Automated internet scanners continuously sweep datacenter IPv4 ranges on port 443. When a server runs without a domain, serves a self-signed certificate, or hands over its domain TLS certificate to a raw IPv4 scan, active probers classify the host immediately.",
        ],
        table: {
          headers: ["Common Misconfiguration", "What Active Scanners Observe", "Mode 4 Hardware-Grade Mitigation"],
          rows: [
            ["Bare-IP proxy without domain", "Raw proxy handshake with zero valid HTTPS SNI context", "Mandatory automated dual-track domain onboarding"],
            ["Cert leaked on raw IP:443", "Raw IP scan reveals your private domain certificate", "default_server enforces ssl_reject_handshake on"],
            ["Static fake HTML template", "Identical ETag and DOM fingerprint across thousands of nodes", "Dynamic SNI reverse-proxy to live open-access academic archives"],
            ["Publicly exposed V2Ray port", "Plain HTTP probes trigger identifiable V2Ray error headers", "V2Ray binds strictly to 127.0.0.1; non-WS probes get Nginx 404"],
          ],
        },
      },
      {
        id: "bare-ip-tls-rejection",
        heading: "2. Bare-IP TLS Handshake Rejection via ssl_reject_handshake",
        paragraphs: [
          "Many tutorials configure Nginx TLS for a domain while forgetting to add a catch-all default_server block. As a result, any scanner connecting to https://YOUR_VPS_IP:443 receives your domain's X.509 certificate in plaintext.",
          "Our controller scripts/v2ray_ctl.py inspects the installed Nginx version and configures native ssl_reject_handshake on (with automatic self-discard fallback on legacy Nginx < 1.19.4), terminating unrecognized SNI handshakes at the first packet with zero certificate leakage.",
        ],
        code: {
          label: "Generated Nginx Bare-IP Guard (/etc/nginx/conf.d/v2ray-mode4.conf)",
          lang: "nginx",
          content: `server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
}`,
        },
        callout: {
          tone: "tip",
          title: "Deterministic Verification Gate #07",
          body: "Run v2ray-ctl doctor on your VPS at any time. Gate 07 (bare_ip_sni_reject) performs a live SNI-less probe against your public IPv4 to confirm zero certificate leakage.",
        },
      },
      {
        id: "academic-sni-proxy",
        heading: "3. Live Open-Access Academic Archive Camouflage",
        paragraphs: [
          "Bundled static HTML game templates share identical file hashes that active censors cluster effortlessly. During installation, Mode 4 selects a non-Cloudflare open-access academic repository (such as arxiv.org, gutenberg.org, planetmath.org, or openlibrary.org) and proxies it dynamically with SNI preservation and redirect header rewriting.",
        ],
      },
      {
        id: "cloudflare-cdn-rescue",
        heading: "4. Cloudflare CDN Full (Strict) Rescue Compatibility",
        paragraphs: [
          "Because Mode 4 uses standard HTTPS TLS 1.3 + WebSocket on port 443, you can run DNS-only direct routing for lowest BBR latency during normal operation and toggle Cloudflare orange-cloud proxying with SSL/TLS set to Full (Strict) whenever direct international routes experience packet loss.",
        ],
      },
    ],
    faqs: [
      { q: "Does proxying an academic archive consume extra VPS bandwidth during daily use?", a: "No. Upstream academic pages are fetched only when an external browser or scanner visits your domain root; your V2Ray client traffic travels directly through the secret WebSocket tunnel." },
    ],
  },
  {
    slug: "domain-and-ssl-setup",
    lang: "en",
    code: "GUIDE // 02",
    shortTitle: "$1 NameSilo & $0 deSEC TLS Guide",
    title: "Automated Domain & Let's Encrypt ECC Certificate Guide: $1 NameSilo API & $0 German deSEC DNS-01 Setup",
    description:
      "Step-by-step guide to registering an isolated $1 top-level domain on NameSilo with promo code NSCHINA (automatic parking-IP cleanup) or claiming a $0 deSEC.io subdomain inside your terminal.",
    readingTime: "5 min setup",
    updatedAt: "2026-12-11",
    keywords: ["namesilo promo code", "v2ray domain setup", "free domain v2ray", "desec dedyn.io", "letsencrypt ecc cert"],
    sections: [
      {
        id: "track-a-namesilo",
        heading: "1. Track A (Recommended): $1 Independent Domain via NameSilo API",
        paragraphs: [
          "An independent top-level domain provides completely isolated domain reputation with zero neighbor collateral damage, making it the strongest foundation for multi-year server uptime.",
          "NameSilo is an ICANN-accredited registrar offering free lifetime WHOIS privacy and flexible checkout (Alipay, PayPal, and cards). With the promo code below, first-year registration drops to $1.00:",
        ],
        bullets: [
          "Step 1: Open https://www.namesilo.com/?rid=041c026wk and add an affordable TLD such as .top or .sbs (~$1.88/year) to your cart.",
          "Step 2: Enter promo code NSCHINA at checkout for $1.00 off ($1.00 minimum checkout).",
          "Step 3: Generate an API key in NameSilo API Manager (https://www.namesilo.com/account_api.php).",
          "Step 4: Select option 1 in the terminal installer and paste your API key. The wizard automatically lists your domain, wipes NameSilo's default parking A records, binds your VPS IPv4, and signs an ECC P-256 certificate.",
        ],
        code: {
          label: "NameSilo $1.00 Off Checkout Promo Code",
          lang: "text",
          content: "NSCHINA",
        },
        callout: {
          tone: "warn",
          title: "Why Manual NameSilo DNS Edits Commonly Break ACME Issuance",
          body: "New NameSilo domains ship with 2 to 4 default parking A records. Leaving even one parking IP active causes round-robin ACME validation failures. Passing your API key lets domain_wizard.py purge every parking record cleanly.",
        },
      },
      {
        id: "track-b-desec",
        heading: "2. Track B ($0 Instant Onboarding): German deSEC Foundation (*.dedyn.io)",
        paragraphs: [
          "Need a zero-cost domain in 60 seconds without a credit card? Option 2 connects directly to deSEC.io, operated by a German non-profit cybersecurity foundation and listed on the Mozilla Public Suffix List (dedicated 50 certs/week Let's Encrypt quota + full DNSSEC).",
        ],
        bullets: [
          "Run the installer and select option 2.",
          "Type your email address once in the terminal; the wizard pre-registers a clean academic subdomain and sends an activation email.",
          "Click the email confirmation link; within 5 seconds the terminal mints a permanent token and issues your TLS 1.3 certificate via DNS-01 (works even when port 80 is blocked).",
        ],
      },
      {
        id: "track-c-cloudflare",
        heading: "3. Existing Cloudflare Domains (Option 3)",
        paragraphs: [
          "If you already manage a domain on Cloudflare, choose option 3 and paste a Cloudflare API Token with Zone -> DNS -> Edit permission. The installer writes the A record and signs your ECC certificate over Cloudflare DNS-01 in under 25 seconds.",
        ],
      },
    ],
    faqs: [
      { q: "Does DNS-01 certificate issuance work if my ISP or cloud host blocks port 80?", a: "Yes. Both Track B (deSEC) and Track C (Cloudflare), as well as NameSilo's automatic DNS-01 fallback, complete Let's Encrypt validation purely over HTTPS DNS APIs without requiring inbound port 80." },
    ],
  },
  {
    slug: "clients-v2rayng-v2rayn-shadowrocket",
    lang: "en",
    code: "GUIDE // 03",
    shortTitle: "Client Setup & AEAD Sync Guide",
    title: "Complete V2Ray Client Setup & Troubleshooting Matrix: v2rayNG, v2rayN, Shadowrocket & Clash Meta",
    description:
      "Configure Android v2rayNG, Windows v2rayN, iOS Shadowrocket, and macOS Clash Verge Rev / FlClash with QR codes, Mihomo YAML snippets, split-tunneling rules, and 60-second UTC clock sync.",
    readingTime: "6 min setup",
    updatedAt: "2026-12-11",
    keywords: ["v2rayng setup", "v2rayn windows tutorial", "shadowrocket vmess ws tls", "clash meta vmess", "vmess aead clock sync"],
    sections: [
      {
        id: "export-credentials",
        heading: "1. Viewing QR Codes, vmess:// URIs, and Clash Meta Snippets",
        paragraphs: [
          "Connection credentials are printed automatically at the end of installation. To display the terminal QR code, universal vmess:// URI, and single-line Mihomo / Clash Meta YAML configuration again at any time, run:",
        ],
        code: {
          label: "Print Client Connection Parameters on VPS",
          lang: "bash",
          content: "v2ray-ctl info",
        },
      },
      {
        id: "platform-matrix",
        heading: "2. Recommended Clients & Split-Routing Settings by OS",
        paragraphs: [
          "Mode 4 uses standard VMess AEAD (alterId: 0) over WebSocket + TLS 1.3 for universal compatibility across open-source clients:",
        ],
        table: {
          headers: ["Platform", "Recommended Clients", "Package Architecture", "Import & Routing Best Practices"],
          rows: [
            ["Android", "v2rayNG / FlClash / Karing", "arm64-v8a APK for modern phones", "Tap + -> Scan QR code; set routing rules to Bypass LAN and domestic addresses"],
            ["Windows", "v2rayN / Clash Verge Rev", "windows-64 desktop build", "Copy vmess:// URI and press Ctrl+V; verify latency via Real Delay (Ctrl+R)"],
            ["iOS / iPadOS", "Shadowrocket / Karing", "Non-restricted App Store region", "Scan terminal QR code directly; keep Global Routing set to Config"],
            ["macOS / Linux", "Clash Verge Rev / FlClash / v2rayN", "arm64 (Apple Silicon) or x64", "Import vmess:// URI or paste the single-line Mihomo proxy entry from v2ray-ctl info"],
          ],
        },
      },
      {
        id: "clock-skew-and-proxy-cleanup",
        heading: "3. Solving the Two Most Common Client Issues in 10 Seconds",
        paragraphs: [
          "1. 60-Second UTC Clock Sync (VMess AEAD): Modern V2Ray v5 enforces AEAD replay protection, requiring client and server UTC clocks to match within 60 seconds. If v2ray-ctl doctor passes 11/11 checks while your device times out, re-sync automatic network time on your phone or PC.",
          "2. Browser Offline After Force-Closing Windows Proxy: If force-quitting a Windows client leaves system proxy settings pointing to an inactive local port, open Windows Settings -> Network & Internet -> Proxy and toggle Use a proxy server off.",
        ],
      },
    ],
    faqs: [
      { q: "Why does ICMP Ping fail even though HTTPS websites load fast through the tunnel?", a: "Many cloud datacenters drop inbound ICMP echo packets. Always test proxy availability using Real Delay (Ctrl+R in v2rayN or URL Test in Clash), which performs an actual HTTPS handshake over the WebSocket tunnel." },
    ],
  },
  {
    slug: "self-healing-and-ai-doctor",
    lang: "en",
    code: "GUIDE // 04",
    shortTitle: "11-Gate Auto-Heal & AI Doctor",
    title: "11-Gate Deterministic Self-Healing, Dynamic IP DNS Sync & Zero-Retention Uncensored AI Repair (v2ray-ctl)",
    description:
      "Reference manual for v2ray-ctl doctor, 15-minute systemd dynamic IPv4 DNS synchronization, and US AWS zero-retention uncensored AI troubleshooting via Morse.",
    readingTime: "6 min read",
    updatedAt: "2026-12-11",
    keywords: ["v2ray troubleshooting", "dynamic ip dns sync vps", "v2ray-ctl doctor", "zero retention ai devops"],
    sections: [
      {
        id: "deterministic-doctor",
        heading: "1. Deterministic 11-Gate Verification (v2ray-ctl doctor)",
        paragraphs: [
          "Instead of digging manually through scattered Nginx and journalctl logs, v2ray-ctl doctor audits all 11 critical layers in under 3 seconds: UTC clock drift, kernel BBR, live DNS IPv4 alignment, ECC TLS validity, loopback process isolation, Nginx syntax, bare-IP SNI rejection, live academic HTML response, non-WS 404 guard, WebSocket 101 upgrade, and the systemd timer.",
        ],
        code: {
          label: "Core Health Audit & Idempotent Self-Healing Commands",
          lang: "bash",
          content: `v2ray-ctl doctor          # Human-readable 11-gate terminal audit
v2ray-ctl doctor --json   # Machine-readable JSON report for automation & SSH AI agents
v2ray-ctl fix             # Idempotent auto-repair (including instant DNS IPv4 sync)`,
        },
      },
      {
        id: "dynamic-ip-sync",
        heading: "2. Automatic Dynamic VPS IPv4 DNS Synchronization",
        paragraphs: [
          "When running on dynamic-IP servers or rotating elastic public IPv4 addresses, v2ray-autoheal.timer checks your live public IP every 15 minutes and updates NameSilo, deSEC, or Cloudflare DNS A records automatically. Clients reconnect without changing a single character of configuration.",
        ],
      },
      {
        id: "morse-zero-retention-ai",
        heading: "3. US AWS Zero-Retention Uncensored AI Repair (v2ray-ctl chat)",
        paragraphs: [
          "Sending proxy diagnostics to domestic LLM providers requires phone KYC and frequently hits censorship refusals whenever logs mention V2Ray or firewall blocks. v2ray-ctl chat integrates with Morse on US AWS zero-log, zero-retention infrastructure:",
        ],
        bullets: [
          "Claim free signup credits with no phone KYC: https://trymorse.ai/r/7umqje95",
          "Create an sk_morse_ API key in https://console.trymorse.ai and paste it into v2ray-ctl chat (saved locally with 0600 permissions).",
          "Three local code guardrails enforce safety: automatic local UUID/token redaction before outbound HTTPS calls, a strict read-only + v2ray-ctl fix command allowlist, and mandatory 11/11 post-fix re-verification.",
        ],
      },
    ],
    faqs: [
      { q: "Does v2ray-ctl doctor or v2ray-ctl fix require an AI API key?", a: "No. All 11 health checks, the 15-minute systemd self-healing timer, and dynamic IPv4 DNS updates are 100% deterministic local Python code. Even v2ray-ctl chat includes a built-in offline troubleshooting knowledge base when no key is configured." },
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

export function renderGuideMarkdown(g: GuideArticle): string {
  const lines: string[] = [];
  const url =
    g.lang === "zh"
      ? `${SITE_ORIGIN}${BASE_PATH}/guides/${g.slug}/`
      : `${SITE_ORIGIN}${BASE_PATH}/en/guides/${g.slug}/`;
  lines.push(`# ${g.title}`);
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
  lines.push(`# ${h.metaTitle}`);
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
  lines.push(lang === "zh" ? "## 双轨全自动域名与真证书通道" : "## Dual-Track Automated Domain & ECC TLS Tracks");
  lines.push("");
  if (lang === "zh") {
    lines.push(`1. **方案 A ($1 NameSilo 独立顶级域名)**：注册地址 ${NAMESILO_URL} ，结账输入优惠码 \`${NAMESILO_COUPON}\` 立减 $1.00（支持支付宝，送永久隐私保护），粘贴 API Key 自动清空默认广告停靠 IP 并签发 ECC 真证书。`);
    lines.push("2. **方案 B ($0 德国 deSEC 基金会免费域名)**：安装脚本内选 2 并输入一次常用邮箱，点击激活邮件后自动走 DNS-01 免 80 端口签发真证书。");
    lines.push("");
    lines.push("## 11 项确定性体检与美国零留存无审计 AI 排障");
    lines.push("");
    lines.push(`内置 \`v2ray-ctl doctor\` / \`v2ray-ctl fix\` / \`v2ray-ctl chat\`，AI 排障对接美国 AWS 零日志无审计 Morse 推理接口（免国内手机实名，领取免费额度：${MORSE_URL}）。`);
  } else {
    lines.push(`1. **Track A ($1 NameSilo Independent Domain)**: Register at ${NAMESILO_URL} with checkout promo code \`${NAMESILO_COUPON}\` for $1.00 off (free lifetime WHOIS privacy); paste API key to auto-purge parking IPs and issue ECC TLS 1.3 certs.`);
    lines.push("2. **Track B ($0 German deSEC Foundation Domain)**: Select option 2 in the installer, enter your email once, and click the confirmation link for automated DNS-01 certificate issuance.");
    lines.push("");
    lines.push("## 11-Gate Deterministic Doctor & Zero-Retention AI Repair");
    lines.push("");
    lines.push(`Includes \`v2ray-ctl doctor\`, \`v2ray-ctl fix\`, and \`v2ray-ctl chat\` powered by US AWS zero-retention uncensored Morse inference (free signup credits without phone KYC: ${MORSE_URL}).`);
  }
  lines.push("");
  lines.push(lang === "zh" ? "## 深度专题指南目录" : "## Technical Guides");
  lines.push("");
  for (const g of guides) {
    const gUrl =
      lang === "zh"
        ? `${SITE_ORIGIN}${BASE_PATH}/guides/${g.slug}/`
        : `${SITE_ORIGIN}${BASE_PATH}/en/guides/${g.slug}/`;
    lines.push(`- [${g.title}](${gUrl}): ${g.description}`);
  }
  return lines.join("\n").trim() + "\n";
}
