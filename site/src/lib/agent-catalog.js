// Read-only catalog & MCP tool definitions for v2ray.now (v1.5.2)
export const SITE_ORIGIN = "https://v2ray.now";
export const REPO_URL = "https://github.com/dohwanyeo/V2Ray";
export const RELEASE_TAG = "v1.5.2";
export const ZENODO_DOI = "10.5281/zenodo.25839696";

export const RO_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

export const MCP_TOOLS = [
  {
    name: "v2ray_mode4_search_guides",
    title: "Search V2Ray Mode 4 Setup & Troubleshooting Guides",
    description:
      "Search bilingual Ubuntu/Debian V2Ray Mode 4 (VMess AEAD + WebSocket + Nginx TLS 1.3) server deployment guides, client setup tutorials (v2rayN, v2rayNG, Shadowrocket, Clash Verge, OpenWrt), and 11-gate troubleshooting runbooks.",
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          description:
            "Keyword, client name, or error symptom, e.g. v2rayN, v2rayNG, Shadowrocket, OpenWrt, PassWall, 502, clock, NameSilo, deSEC, cf CLI",
        },
        lang: {
          type: "string",
          description: "Optional language filter: zh, en, or all (default all)",
        },
      },
      required: ["q"],
    },
    annotations: RO_ANNOTATIONS,
  },
  {
    name: "v2ray_mode4_client_matrix",
    title: "Match Client OS to Official V2Ray / Clash / OpenWrt Guide",
    description:
      "Match a target operating system or router platform (windows, android, ios, macos, linux, openwrt, router) to verified official upstream client packages, VMess AEAD + WebSocket + TLS 1.3 transport settings, and step-by-step guide URLs.",
    inputSchema: {
      type: "object",
      properties: {
        platform: {
          type: "string",
          description:
            "Optional platform name: windows, android, ios, macos, linux, openwrt, or router (omit to list all platforms)",
        },
      },
    },
    annotations: RO_ANNOTATIONS,
  },
  {
    name: "v2ray_mode4_doctor_gates",
    title: "Inspect 11-Gate v2ray-ctl Diagnostic Specifications",
    description:
      "Retrieve the 11 deterministic v2ray-ctl doctor verification gates (UTC clock sync <60s, TCP BBR, DNS/Anycast alignment, ECC P-256 TLS, loopback listener, Nginx syntax, ssl_reject_handshake, reverse proxy 200, WS 404 probe guard, WS 101 upgrade, 15m systemd timer) and remediation commands.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Optional gate number (01-11) or diagnostic topic (e.g. clock, bbr, dns, cert, sni, 404, 101, systemd)",
        },
      },
    },
    annotations: RO_ANNOTATIONS,
  },
];

export const CLIENT_MATRIX = [
  {
    platform: "windows",
    recommended_clients: ["v2rayN (2dust)", "Clash Verge Rev", "FlClash"],
    upstream_repo: "https://github.com/2dust/v2rayN/releases",
    import_method: "Copy vmess:// URI from `v2ray-ctl info` and press Ctrl+V; verify via Real Delay (Ctrl+R)",
    routing_mode: "Bypass LAN and Mainland China (TUN or System Proxy)",
    zh_guide: `${SITE_ORIGIN}/v2rayn-windows/`,
    en_guide: `${SITE_ORIGIN}/en/v2rayn-windows/`,
  },
  {
    platform: "android",
    recommended_clients: ["v2rayNG (2dust)", "FlClash", "Karing"],
    upstream_repo: "https://github.com/2dust/v2rayNG/releases",
    import_method: "Install arm64-v8a APK from official 2dust GitHub release and scan terminal QR code",
    routing_mode: "Bypass LAN & Mainland addresses; exclude domestic banking/IM apps in Per-App Proxy if needed",
    zh_guide: `${SITE_ORIGIN}/v2rayng-android/`,
    en_guide: `${SITE_ORIGIN}/en/v2rayng-android/`,
  },
  {
    platform: "ios",
    recommended_clients: ["Shadowrocket", "Karing"],
    upstream_repo: "https://github.com/KaringX/karing/releases",
    import_method: "Download with non-CN App Store ID, scan terminal QR code, set Global Routing to Config",
    routing_mode: "Config rule-based split routing with WebSocket TLS 1.3 SNI verified",
    zh_guide: `${SITE_ORIGIN}/v2ray-ios-mac/`,
    en_guide: `${SITE_ORIGIN}/en/v2ray-ios-mac/`,
  },
  {
    platform: "macos",
    recommended_clients: ["Clash Verge Rev", "FlClash", "Karing", "v2rayN"],
    upstream_repo: "https://github.com/KaringX/karing/releases",
    import_method: "Choose Apple Silicon (arm64) or Intel (x64) build; import vmess:// URI or Mihomo YAML line",
    routing_mode: "Rule mode with TUN virtual interface enabled for terminal CLI apps",
    zh_guide: `${SITE_ORIGIN}/v2ray-ios-mac/`,
    en_guide: `${SITE_ORIGIN}/en/v2ray-ios-mac/`,
  },
  {
    platform: "linux",
    recommended_clients: ["v2rayA", "v2ray-core systemd", "sing-box"],
    upstream_repo: "https://github.com/v2rayA/v2rayA/releases",
    import_method: "Import vmess:// URI in v2rayA WebUI (localhost:2017) or use client JSON from `v2ray-ctl info`",
    routing_mode: "tproxy / RoutingA split-routing with anti-DNS-leak domestic/remote split",
    zh_guide: `${SITE_ORIGIN}/v2ray-linux-openwrt/`,
    en_guide: `${SITE_ORIGIN}/en/v2ray-linux-openwrt/`,
  },
  {
    platform: "openwrt",
    recommended_clients: ["OpenWrt PassWall", "SSR Plus+", "HomeProxy", "Router JSON Plugins"],
    upstream_repo: "https://github.com/v2fly/v2ray-core",
    import_method:
      "Paste vmess:// URI in URI import, or paste outbound JSON from `v2ray-ctl info` into JSON-only boxes; run `v2ray-ctl compat on` for legacy <v4.28 router cores",
    routing_mode: "GFWList or Mainland China Whitelist LAN transparent gateway with remote TCP DNS",
    zh_guide: `${SITE_ORIGIN}/v2ray-linux-openwrt/`,
    en_guide: `${SITE_ORIGIN}/en/v2ray-linux-openwrt/`,
  },
];

export const DOCTOR_GATES = [
  {
    id: "01",
    key: "utc_clock_sync",
    invariant: "Server UTC clock drift < 60 seconds (required by VMess AEAD replay window)",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/`,
  },
  {
    id: "02",
    key: "tcp_bbr_congestion",
    invariant: "Linux kernel net.ipv4.tcp_congestion_control=bbr and default_qdisc=fq active",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-config/`,
  },
  {
    id: "03",
    key: "dns_ipv4_alignment",
    invariant: "Public DNS A record matches live VPS public IPv4 or Cloudflare Orange Cloud Anycast CIDR",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/free-v2ray-server/`,
  },
  {
    id: "04",
    key: "tls_ecc_certificate",
    invariant: "Let's Encrypt ECDSA P-256 certificate matches domain and has valid renewal margin",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/free-v2ray-server/`,
  },
  {
    id: "05",
    key: "v2ray_loopback_proc",
    invariant: "V2Ray v5 daemon listens exclusively on 127.0.0.1 randomized high loopback port",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-config/`,
  },
  {
    id: "06",
    key: "nginx_config_syntax",
    invariant: "Nginx configuration passes `nginx -t` and listens on TCP 80 and 443",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-config/`,
  },
  {
    id: "07",
    key: "bare_ip_sni_reject",
    invariant: "Direct TLS ClientHello to bare VPS IPv4:443 is rejected via `ssl_reject_handshake on` with zero certificate leak",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-config/`,
  },
  {
    id: "08",
    key: "reverse_proxy_root",
    invariant: "HTTPS GET / with valid domain SNI returns live open-access academic HTML (HTTP 200)",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-config/`,
  },
  {
    id: "09",
    key: "ws_path_probe_guard",
    invariant: "Unauthenticated plain HTTP GET to secret WebSocket path returns clean Nginx 404",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-config/`,
  },
  {
    id: "10",
    key: "websocket_upgrade",
    invariant: "Valid WebSocket Upgrade handshake over TLS 1.3 returns HTTP 101 Switching Protocols",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/`,
  },
  {
    id: "11",
    key: "systemd_autoheal",
    invariant: "15-minute `v2ray-autoheal.timer` systemd unit is active (`waiting` or `running`)",
    fix_command: "v2ray-ctl fix",
    guide_url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/`,
  },
];

export const GUIDE_CATALOG = [
  {
    slug: "",
    lang: "zh",
    title: "V2Ray Mode 4 服务端配置与 VPS 部署文档 (Nginx TLS 1.3 分流)",
    summary:
      "Ubuntu 20.04-24.04 与 Debian 12-13 开源 V2Ray Mode 4 部署总览：VMess AEAD + WebSocket + Nginx TLS 1.3 前置分流、ssl_reject_handshake 纯 IP 防扫、$0/$1 自动域名签 ECC 证书、TCP BBR 与 11 项自愈巡检。",
    keywords: "v2ray install ubuntu debian vmess websocket nginx tls 1.3 bbr namesilo desec cf cli v1.5.2",
    url: `${SITE_ORIGIN}/`,
    md_url: `${SITE_ORIGIN}/index.md`,
  },
  {
    slug: "",
    lang: "en",
    title: "V2Ray Mode 4 Docs: Ubuntu & Debian Nginx TLS 1.3 Server Setup",
    summary:
      "Independent MIT open-source V2Ray v5 server deployment guide for Ubuntu 20.04+ and Debian 12+: VMess AEAD + WebSocket + Nginx TLS 1.3 front-gate, bare-IP handshake rejection, $0 deSEC / $1 NameSilo DNS automation, and 11-gate self-healing.",
    keywords: "v2ray server setup linux ubuntu debian vmess websocket tls 1.3 nginx bbr namesilo desec cf cli v1.5.2",
    url: `${SITE_ORIGIN}/en/`,
    md_url: `${SITE_ORIGIN}/en/index.md`,
  },
  {
    slug: "v2rayn-windows",
    lang: "zh",
    title: "v2rayN Windows 客户端配置教程 (2dust 官方包选择/真连接测速/分流)",
    summary: "Windows 10/11 下载 2dust/v2rayN SelfContained 包、剪贴板导入 vmess:// 链接、Ctrl+R 真连接延迟测试、TUN 模式与绕过大陆分流设置。",
    keywords: "v2rayn windows 10 11 2dust tun mode wsl2 alterid split tunneling real delay clear system proxy",
    url: `${SITE_ORIGIN}/v2rayn-windows/`,
    md_url: `${SITE_ORIGIN}/v2rayn-windows/index.md`,
  },
  {
    slug: "v2rayn-windows",
    lang: "en",
    title: "v2rayN for Windows 10/11 Setup Guide: Official Build, TUN & Split Routing",
    summary: "Install official 2dust/v2rayN on Windows 10/11, import VMess WebSocket TLS 1.3 URIs, run Ctrl+R Real Delay checks, and configure TUN split-routing.",
    keywords: "v2rayn windows download setup 2dust tun mode vmess tls 1.3 split routing",
    url: `${SITE_ORIGIN}/en/v2rayn-windows/`,
    md_url: `${SITE_ORIGIN}/en/v2rayn-windows/index.md`,
  },
  {
    slug: "v2rayng-android",
    lang: "zh",
    title: "v2rayNG 安卓扫码配置教程 (2dust 官方 APK 架构选择与分应用代理)",
    summary: "安卓手机识别 arm64-v8a 官方 APK、扫描终端二维码接入 VMess TLS 1.3、绕过大陆路由与电池后台保活配置。",
    keywords: "v2rayng android apk arm64-v8a qr code subscription update failed io exception per-app proxy split routing 2dust",
    url: `${SITE_ORIGIN}/v2rayng-android/`,
    md_url: `${SITE_ORIGIN}/v2rayng-android/index.md`,
  },
  {
    slug: "v2rayng-android",
    lang: "en",
    title: "v2rayNG Android Setup Guide: Official arm64 APK, QR Import & Split Routing",
    summary: "Select the official 2dust/v2rayNG arm64-v8a APK, scan terminal VMess TLS 1.3 QR codes, and configure per-app VPN split routing on Android.",
    keywords: "v2rayng android apk arm64 qr code setup vmess websocket tls 1.3",
    url: `${SITE_ORIGIN}/en/v2rayng-android/`,
    md_url: `${SITE_ORIGIN}/en/v2rayng-android/index.md`,
  },
  {
    slug: "v2ray-ios-mac",
    lang: "zh",
    title: "V2Ray 苹果 iOS 小火箭 Shadowrocket 与 macOS 客户端配置教程",
    summary: "iPhone/iPad 使用 Shadowrocket 或 Karing 扫码连接 VMess WebSocket TLS 1.3，以及 macOS Apple Silicon 配置 Clash Verge Rev / FlClash 分流。",
    keywords: "shadowrocket ios iphone ipad karing macos clash verge rev flclash apple silicon vmess tls",
    url: `${SITE_ORIGIN}/v2ray-ios-mac/`,
    md_url: `${SITE_ORIGIN}/v2ray-ios-mac/index.md`,
  },
  {
    slug: "v2ray-ios-mac",
    lang: "en",
    title: "V2Ray on iOS & macOS: Shadowrocket, Karing & Clash Verge Setup Guide",
    summary: "Configure V2Ray VMess WebSocket TLS 1.3 on iPhone/iPad with Shadowrocket or Karing, and on Apple Silicon macOS with Clash Verge Rev.",
    keywords: "v2ray ios shadowrocket karing macos clash verge rev apple silicon setup",
    url: `${SITE_ORIGIN}/en/v2ray-ios-mac/`,
    md_url: `${SITE_ORIGIN}/en/v2ray-ios-mac/index.md`,
  },
  {
    slug: "v2ray-linux-openwrt",
    lang: "zh",
    title: "V2Ray Linux 客户端与 OpenWrt 软路由透明代理配置指南 (PassWall / JSON)",
    summary: "Ubuntu/Arch Linux 部署 v2rayA 透明代理、OpenWrt 软路由 PassWall / SSR Plus 局域网接管、路由器 JSON 配置框导入与老插件 v2ray-ctl compat on 兼容方案。",
    keywords: "v2ray linux openwrt passwall ssr plus v2raya transparent proxy router json xray 26.12 flat vnext compat on",
    url: `${SITE_ORIGIN}/v2ray-linux-openwrt/`,
    md_url: `${SITE_ORIGIN}/v2ray-linux-openwrt/index.md`,
  },
  {
    slug: "v2ray-linux-openwrt",
    lang: "en",
    title: "V2Ray on Linux & OpenWrt Routers: v2rayA, PassWall & Router JSON Config",
    summary: "Set up V2Ray transparent gateways on Linux (v2rayA) and OpenWrt (PassWall / SSR Plus), import client JSON from v2ray-ctl info, or enable legacy router compatibility.",
    keywords: "openwrt v2ray passwall linux v2raya transparent proxy router json compat",
    url: `${SITE_ORIGIN}/en/v2ray-linux-openwrt/`,
    md_url: `${SITE_ORIGIN}/en/v2ray-linux-openwrt/index.md`,
  },
  {
    slug: "v2ray-config",
    lang: "zh",
    title: "V2Ray 配置文件详解：VMess + WebSocket + Nginx TLS 1.3 前置分流模板",
    summary: "完整生产级 V2Ray v5 服务端 config.json、客户端出站 JSON 模板（新旧 Xray 内核双格式）与 Nginx ssl_reject_handshake 纯 IP 防扫反向代理配置。",
    keywords: "v2ray config.json vmess aead websocket nginx tls 1.3 ssl_reject_handshake outbound json",
    url: `${SITE_ORIGIN}/v2ray-config/`,
    md_url: `${SITE_ORIGIN}/v2ray-config/index.md`,
  },
  {
    slug: "v2ray-config",
    lang: "en",
    title: "V2Ray Config Guide: Annotated VMess + WebSocket + Nginx TLS 1.3 JSON",
    summary: "Production V2Ray v5 server config.json, client outbound JSON templates, and Nginx TLS 1.3 ssl_reject_handshake reverse-proxy configuration.",
    keywords: "v2ray config json vmess websocket tls 1.3 nginx ssl_reject_handshake template",
    url: `${SITE_ORIGIN}/en/v2ray-config/`,
    md_url: `${SITE_ORIGIN}/en/v2ray-config/index.md`,
  },
  {
    slug: "free-v2ray-server",
    lang: "zh",
    title: "0 元免费自建 V2Ray 独享节点教程 ($0 deSEC 域名 / $1 NameSilo 独立域名)",
    summary: "利用 Oracle Cloud 等免费层 VPS 搭配德国 deSEC 基金会免费域名 (*.dedyn.io)、$1 NameSilo 独立域名或 Cloudflare cf CLI 自动签发 ECC 真证书。",
    keywords: "free v2ray server oracle cloud arm64 iptables vcn firewall desec dedyn.io namesilo nschina cloudflare cf cli acme ecc",
    url: `${SITE_ORIGIN}/free-v2ray-server/`,
    md_url: `${SITE_ORIGIN}/free-v2ray-server/index.md`,
  },
  {
    slug: "free-v2ray-server",
    lang: "en",
    title: "How to Build a Free V2Ray Server ($0 deSEC Domain, $1 NameSilo & Free VPS)",
    summary: "Deploy a private V2Ray TLS 1.3 server on free-tier cloud VPS instances with $0 deSEC.io DNS-01 certificates, $1 NameSilo domains, or Cloudflare cf CLI.",
    keywords: "free v2ray server oracle cloud desec namesilo cloudflare cf cli ecc tls",
    url: `${SITE_ORIGIN}/en/free-v2ray-server/`,
    md_url: `${SITE_ORIGIN}/en/free-v2ray-server/index.md`,
  },
  {
    slug: "v2ray-troubleshooting",
    lang: "zh",
    title: "V2Ray 连不上与 IP 被封排障手册 (11 项体检 / 60s 时钟同步 / 橙云复活)",
    summary: "系统排查 VMess AEAD 60 秒时钟漂移、云安全组 80/443 未放行、WebSocket 400/502 报错、动态换 IP 自动改 DNS 及 Cloudflare cf CLI 10 秒橙云复活。",
    keywords: "v2ray troubleshooting timeout 400 403 forbidden umask 502 bad gateway err_too_many_redirects clock skew 60s blocked ip cloudflare cdn rescue v2ray-ctl doctor fix",
    url: `${SITE_ORIGIN}/v2ray-troubleshooting/`,
    md_url: `${SITE_ORIGIN}/v2ray-troubleshooting/index.md`,
  },
  {
    slug: "v2ray-troubleshooting",
    lang: "en",
    title: "V2Ray Troubleshooting Guide: Fix Timeouts, 60s Clock Skew & Blocked IPs",
    summary: "Diagnose VMess AEAD 60s clock drift, cloud firewall blocks, WebSocket 400/502 errors, dynamic IP DDNS sync, and 10-second Cloudflare Orange Cloud rescue.",
    keywords: "v2ray troubleshooting not working timeout 502 clock skew blocked ip cloudflare rescue doctor",
    url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/`,
    md_url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/index.md`,
  },
];

export function searchGuidesCatalog(rawQ, rawLang = "all") {
  const q = String(rawQ || "").trim();
  const langFilter = String(rawLang || "all").trim().toLowerCase();
  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);

  const guideMatches = GUIDE_CATALOG.filter((g) => {
    if (langFilter === "zh" || langFilter === "en") {
      if (g.lang !== langFilter) return false;
    }
    if (!tokens.length) return true;
    const hay = `${g.slug} ${g.title} ${g.summary} ${g.keywords}`.toLowerCase();
    return tokens.some((t) => hay.includes(t));
  }).sort((a, b) => {
    const score = (item) => {
      const hay = `${item.slug} ${item.title} ${item.summary} ${item.keywords}`.toLowerCase();
      return tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
    };
    return score(b) - score(a);
  });

  const gateMatches = DOCTOR_GATES.filter((gt) => {
    if (!tokens.length) return false;
    const hay = `${gt.id} ${gt.key} ${gt.invariant}`.toLowerCase();
    return tokens.some((t) => hay.includes(t));
  });

  return {
    query: q,
    version: RELEASE_TAG,
    zenodo_doi: ZENODO_DOI,
    count: guideMatches.length + gateMatches.length,
    guides: guideMatches.slice(0, 12),
    doctor_gates: gateMatches,
    repository_url: REPO_URL,
    source_url: `${SITE_ORIGIN}/`,
  };
}

export function queryClientMatrix(rawPlatform) {
  const p = String(rawPlatform || "").trim().toLowerCase();
  if (!p) {
    return {
      ok: true,
      data: {
        version: RELEASE_TAG,
        protocol_stack: "VMess AEAD (alterId: 0) + WebSocket + Nginx TLS 1.3",
        platforms: CLIENT_MATRIX,
        source_url: `${SITE_ORIGIN}/`,
      },
    };
  }
  const normalized = p === "router" || p === "merlin" ? "openwrt" : p === "mac" || p === "osx" ? "macos" : p === "iphone" || p === "ipad" ? "ios" : p;
  const matches = CLIENT_MATRIX.filter(
    (c) => c.platform === normalized || c.recommended_clients.join(" ").toLowerCase().includes(p),
  );
  if (!matches.length) {
    return {
      ok: false,
      error: {
        error: "unknown_platform",
        platform: p,
        allowed: CLIENT_MATRIX.map((c) => c.platform),
        source_url: `${SITE_ORIGIN}/`,
      },
    };
  }
  return {
    ok: true,
    data: {
      version: RELEASE_TAG,
      query: p,
      matches,
      source_url: `${SITE_ORIGIN}/`,
    },
  };
}

export function queryDoctorGates(rawQuery) {
  const q = String(rawQuery || "").trim().toLowerCase();
  if (!q) {
    return {
      version: RELEASE_TAG,
      cli_command: "v2ray-ctl doctor --json",
      auto_repair_command: "v2ray-ctl fix",
      count: DOCTOR_GATES.length,
      gates: DOCTOR_GATES,
      source_url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/`,
    };
  }
  const padded = q.length === 1 && /^[1-9]$/.test(q) ? `0${q}` : q;
  const matches = DOCTOR_GATES.filter((g) => {
    const hay = `${g.id} ${g.key} ${g.invariant}`.toLowerCase();
    return g.id === padded || hay.includes(q);
  });
  return {
    version: RELEASE_TAG,
    query: rawQuery,
    count: matches.length,
    gates: matches,
    cli_command: "v2ray-ctl doctor --json",
    auto_repair_command: "v2ray-ctl fix",
    source_url: `${SITE_ORIGIN}/en/v2ray-troubleshooting/`,
  };
}
