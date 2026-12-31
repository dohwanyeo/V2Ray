<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-zh-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/hero-zh-light.svg">
  <img alt="V2Ray 一键安装搭建脚本 Mode 4 真站伪装与自愈巡检架构" src=".github/assets/hero-zh-light.svg" width="100%">
</picture>

<br>

[![Official Website](https://img.shields.io/badge/WEBSITE-V2RAY.NOW-111827?style=for-the-badge&logo=cloudflare&logoColor=white)](https://v2ray.now/)
[![Protocol Spec](https://img.shields.io/badge/CLI%20%26%20SPEC-GITHUB.IO-3546DF?style=for-the-badge&logo=readthedocs&logoColor=white)](https://dohwanyeo.github.io/V2Ray/)
[![Software DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25839696-0284C7?style=for-the-badge)](https://doi.org/10.5281/zenodo.25839696)
[![Release](https://img.shields.io/github/v/release/dohwanyeo/V2Ray?style=for-the-badge&label=RELEASE&color=1D4ED8&logo=github&logoColor=white)](https://github.com/dohwanyeo/V2Ray/releases/latest)
[![CI Gate](https://img.shields.io/github/actions/workflow/status/dohwanyeo/V2Ray/ci.yml?branch=main&style=for-the-badge&label=CI%20AUDIT&logo=githubactions&logoColor=white)](https://github.com/dohwanyeo/V2Ray/actions/workflows/ci.yml)
[![V2Ray v5 AEAD](https://img.shields.io/badge/V2RAY%20CORE-V5%20AEAD-0369A1?style=for-the-badge&logo=v2ray&logoColor=white)](#01-三层流量隔离与防封架构)
[![TLS 1.3 ECC](https://img.shields.io/badge/TLS%201.3-ECC%20P256-047857?style=for-the-badge&logo=letsencrypt&logoColor=white)](#02-双轨全自动域名与真证书方案)
[![11-Gate Doctor](https://img.shields.io/badge/AUTO%20HEAL-11%20GATES-0F172A?style=for-the-badge&logo=linux&logoColor=white)](#03-11-项自愈体检与美国零留存-ai-排障)
[![MIT License](https://img.shields.io/badge/LICENSE-MIT-334155?style=for-the-badge)](LICENSE)

<p>
  <strong>简体中文</strong> · <a href="README.en.md"><strong>English Documentation</strong></a> · <a href="https://v2ray.now/"><strong>🌐 官方网站与客户端教程 (v2ray.now) ↗</strong></a> · <a href="https://dohwanyeo.github.io/V2Ray/"><strong>📐 CLI 与防探测技术白皮书 ↗</strong></a>
</p>

<p>
  <a href="#github-源码克隆与安装">⚡ 源码克隆安装</a> ·
  <a href="#00-新手-0-到-5-步照做清单">🧭 0 到 5 步清单</a> ·
  <a href="#01-三层流量隔离与防封架构">🛡️ 三层防封架构</a> ·
  <a href="#02-双轨全自动域名与真证书方案">🌐 双轨自动域名</a> ·
  <a href="#03-11-项自愈体检与美国零留存-ai-排障">🩺 自愈与 AI 检修</a> ·
  <a href="#04-全平台客户端导入指南">📱 客户端导入</a> ·
  <a href="#05-高频排障问答与维护命令">❓ 常见问题</a>
</p>

</div>

---

# V2Ray 一键安装搭建脚本 (Mode 4 真站伪装多年防封 + 自动域名解析 + AI 自愈检修)

为什么同样买一台海外 VPS 自建 V2Ray 节点，新手搭出来的服务器往往几天就被封端口或封 IP，老手部署的节点却能连续稳定跑上好几年？

症结其实非常集中：绝大多数新手卡在买域名与配 DNS 解析这一步，图省事选了纯 IP 裸奔、自签假证书、或者几万人共用的热门伪装域名，全网扫描器一扫就能抓出特征。

本仓库砍掉了所有容易暴雷的裸奔协议，只打磨一套经过多年生产环境验证的黄金架构：**`V2Ray v5 (VMess AEAD) + WebSocket + Nginx TLS 1.2/1.3 真证书 + 纯 IP 握手硬件级拦截 + 海外真实公共学术库动态反代伪装 + TCP BBR 加速`**，并把买域名、清停靠记录、写解析、签证书、日常自愈排障全部做成了交互式自动向导。

---

> **独立开源项目声明**：本仓库（`dohwanyeo/V2Ray`）与在线文档（`v2ray.now`）均为独立第三方 MIT 开源 Linux 配置工具链，与 Project V / V2Fly（`v2fly.org`、`github.com/v2fly/v2ray-core`）及 `2dust` 客户端官方无隶属关系。

---

## GitHub 源码克隆与安装

支持 **Ubuntu 20.04 / 22.04 / 24.04+** 与 **Debian 12 / 13+**（完整兼容 `x86_64` 与甲骨文 `arm64` 架构）。以 `root` 身份 SSH 登录服务器后，推荐先克隆仓库审阅源码再运行：

```bash
git clone https://github.com/dohwanyeo/V2Ray.git && cd V2Ray && bash install.sh
```

GitHub Raw 自动化安装源：

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)
```

> [!IMPORTANT]
> **安装前唯一需要确认的云面板开关**：若使用 AWS Lightsail、Oracle 甲骨文、Google Cloud、阿里云国际或腾讯云国际等自带网页防火墙的主机商，请先在云控制台的“防火墙 / 安全组 (Security Group)”里放行入站 **TCP `80`** 与 **TCP `443`** 端口。

---

## 00. 新手 0 到 5 步照做清单

完全不懂 Linux 命令、没配过 DNS 解析也能一次跑通，全程只需按顺序照做下面 5 小步：

| 步骤 | 你只需要做什么 | 脚本在后台自动替你干了什么 |
| :---: | :--- | :--- |
| **第 0 步** | 准备一台海外 Ubuntu 或 Debian VPS，确认云面板安全组已放行 `80` 与 `443` 端口 | 自动识别 CPU 架构 (`x86_64` / `arm64`)、系统发行版与网卡本机公网 IPv4 |
| **第 1 步** | 任选一种域名方案：**[1 美元买个独立域名](#方案-a1-美元独立顶级域名主力推荐信誉独享稳用多年)** 或 **准备一个常用邮箱领 0 元免费域名** | 彻底阻断无域名纯 IP 裸奔，从根源上消除主动探测特征 |
| **第 2 步** | SSH 登录服务器，粘贴上方的一键安装命令回车 | 自动校准服务器 UTC 时间（消除 AEAD 60 秒断联隐患）并开启内核 TCP BBR 加速 |
| **第 3 步** | 按终端提示粘贴一串域名 API Key（或输入邮箱点一下激活邮件） | 自动清空域名商默认自带的广告停靠 IP、绑定当前服务器 IP、签发 ECC-256 真证书 |
| **第 4 步** | 看着终端自动跑完 **11 项全链路体检**，确认屏幕打出 `11/11 [PASS]` | 自动配置纯 IP 握手拒绝、海外真实公共学术站动态反代、随机 WebSocket 内环隧道 |
| **第 5 步** | 打开手机或电脑客户端，直接扫终端二维码（或复制 `vmess://` 链接）开机上网 | 后台自动挂载每 15 分钟一次的 `systemd` 自愈巡检，证书续期与换 IP 解析同步全托管 |

---

## 01. 三层流量隔离与防封架构

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/arch-zh-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/arch-zh-light.svg">
  <img alt="V2Ray Mode 4 三层流量隔离架构图" src=".github/assets/arch-zh-light.svg" width="100%">
</picture>
</div>

<br>

一台暴露在公网的服务器每天都会遭遇成百上千次全网端口扫描。如果有人直接扫你的服务器纯 IP `443` 端口，你的 Nginx 会不会当场把域名证书吐给对方？

本脚本生成的 Nginx 前置门控将公网流量严格拆分为三条互不干扰的通道：

| 防御维度 | 常见易封自建方案 (纯 IP / 自签证书 / 老旧脚本) | 本项目 Mode 4 真站伪装架构 |
| :--- | :--- | :--- |
| **扫服务器纯 IP:443** | 原样返回你的域名 TLS 证书或代理握手响应，当场暴露真实身份 | 强制开启 `ssl_reject_handshake on`，无合法域名访问直接拒绝 TLS 握手，**零证书信息泄露** |
| **浏览器或审查访问域名** | 空白页、Nginx 默认欢迎页、或早被标记指纹的静态假网页模板 | SNI 动态反代海外真实开放获取学术文献归档库，返回完整真实的学术网站页面 (`HTTP 200`) |
| **试探 WebSocket 路径** | 普通 HTTP GET 请求打到路径上直接暴露 `Bad Request` 等代理响应头 | 非标准 WebSocket `Upgrade` 请求由 Nginx 前置直接返回标准 `404`，V2Ray 进程仅监听 `127.0.0.1` |
| **域名解析与签证书门槛** | 需手工进英文后台删默认记录、填 A 记录、开端口签证书，一步错全盘卡死 | 粘贴 API Key 或输个邮箱即可全自动清停靠记录、写解析、签发 Let's Encrypt ECC 真证书 |
| **换 IP 与长期运维成本** | 机器换 IP 或证书过期后断联，新手看不懂日志只能反复重装系统 | 每 15 分钟后台自愈巡检（公网 IP 变动自动通过 API 改解析）+ 内置美国零留存无审计中文 AI 检修 |

---

## 02. 双轨全自动域名与真证书方案

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/tracks-zh-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/tracks-zh-light.svg">
  <img alt="双轨全自动域名方案对比" src=".github/assets/tracks-zh-light.svg" width="100%">
</picture>
</div>

<br>

安装脚本启动后提供两条全自动域名通道，无需手写任何一条 DNS 记录：

### 方案 A：1 美元独立顶级域名（主力推荐，信誉独享稳用多年）

想要节点连续稳定跑上几年不折腾，最稳妥的办法就是花 1 美元买一个完全属于你自己的冷门独立域名。国内用户无需外币信用卡、无需实名认证，直接用 **NameSilo 支付宝扫码** 约 7 元人民币即可拿下首年独立顶级域名（自带永久免费 WHOIS 隐私保护）：

1. 打开 NameSilo 专属注册页：**[https://www.namesilo.com/?rid=041c026wk](https://www.namesilo.com/?rid=041c026wk)**
2. 搜索任意便宜冷门后缀（例如 `.top`、`.sbs` 首年约 \$1.88，`.xyz` 首年约 \$2.79），点击 **Add** 加入购物车。
3. 在购物车结账页的 **Have a Promo / Coupon Code?** 输入框粘贴下方优惠码并点击提交，**立减 \$1.00**（最低实付 \$1.00，付款方式选 Alipay 支付宝扫码）：

```text
NSCHINA
```

4. 付款完成后打开 **[NameSilo API Manager](https://www.namesilo.com/account_api.php)** 勾选生成一串 API Key。
5. 在服务器安装终端选 `1` 并粘贴这串 API Key，脚本会**自动列出你刚买的域名、自动清掉 NameSilo 默认自带的多条广告停靠 IP、自动绑好服务器 IP 并签好 ECC 真证书**。

> [!TIP]
> **为什么新手手工配 NameSilo 十有八九签不出证书？** NameSilo 新注册的域名默认自带 2 到 4 条指向广告停靠页的官方 A 记录。新手往往只加了自己的 IP 却忘了删掉默认记录，导致轮询解析失败、证书签发报错。本脚本通过官方 API 一次性清空全部旧停靠记录再写入纯净解析，零翻车。如果你已有托管在 **Cloudflare** 的域名，可直接用下方 **Cloudflare 官方 `cf` CLI 一句话免 Token 接入**，或在安装终端选 `3` 自动配完。

### 方案 C：已有 Cloudflare 域名 + 官方 `cf` CLI 一句话 AI 部署与被墙复活（免抠 API Token）

如果你的域名托管在 Cloudflare，无需进英文后台翻找 Zone ID 或手动配置细粒度 API Token。在本机电脑安装一次 Cloudflare 官方 Agent 原生命令行 **`cf` CLI**（`https://developers.cloudflare.com/cf/`）并浏览器登录：

```bash
npm install -g cf && cf auth login
```

登录完成后，直接把下面**一句人话**发给你的桌面 AI 助手（Claude Code / Cursor / Codex / Windsurf），服务器全程零 Cloudflare 密钥落盘即可全自动装好：

```text
帮我给 VPS 203.0.113.88 部署 dohwanyeo/V2Ray 节点：先用本地 cf CLI 在我的 Cloudflare 域名 example.com 下创建灰云直连 A 记录 docs.example.com 指向该 IP（如有冲突记录先清理），然后 SSH 登录克隆 https://github.com/dohwanyeo/V2Ray.git 执行 V2RAY_DOMAIN=docs.example.com bash install.sh 并跑完 11 项体检。
```

**VPS 公网 IP 被阻断时 10 秒原地复活（连 SSH 都不用连）**：当某天直连 IP 突发受阻、连 SSH 都登不上服务器时，直接对本地桌面 AI 说一句：

```text
我的节点 docs.example.com 直连不通了，请用本地 cf CLI 把它在 example.com 下的 A 记录开启橙云代理，同时把该域名的 ssl 设为 strict、websockets 设为 on。
```

你的桌面 AI 会在本地自动执行以下 4 条官方 `cf` CLI 命令（也可在服务器上直接运行 `v2ray-ctl cf-cdn --on` 或 `--print-cmd`），手机和电脑客户端一行配置都不用改即可借 Cloudflare 边缘满血复活，且后台 15 分钟自愈定时器会自动识别并保留橙云代理状态：

```bash
REC_ID=$(cf dns records list --zone example.com --name docs.example.com --type A | jq -r '.[0].id')
cf dns records edit "$REC_ID" --zone example.com --body '{"proxied":true}'
cf zones settings edit ssl --zone example.com --body '{"value":"strict"}'
cf zones settings edit websockets --zone example.com --body '{"value":"on"}'
```

### 方案 B：0 元 1 分钟免费域名（德国 deSEC 安全基金会，免绑卡即开即用）

想先不花一分钱快速体验完整真站伪装架构？脚本原生集成了德国网络安全非营利基金会 **deSEC (`*.dedyn.io`)** 官方接口（已正式收录于 Mozilla 公共后缀列表 PSL，每个子域独立享有每周 50 张 Let's Encrypt 真证书额度并默认开启基金会级 DNSSEC）：

1. 运行一键安装命令后，域名方案选 `2`。
2. 在终端里**输入一次你的常用邮箱**，脚本会自动在后台为你预注册随机学术风子域名并发出确认邮件。
3. 手机或电脑打开收件箱，点击邮件里的激活链接完成一次确认；终端每 5 秒自动轮询，识别激活瞬间全自动签发永久续期令牌、写入 VPS IP，并直接走 **DNS-01 接口**签出真证书（就算你的 VPS 商家封死了 80 端口也照样能成功签发证书）。

---

## 03. 11 项自愈体检与美国零留存 AI 排障

<div align="center">
<img alt="v2ray-ctl doctor 11项体检与美国零留存AI检修终端实况" src=".github/assets/doctor-zh.svg" width="100%">
</div>

<br>

部署完成后，系统全局内置 `v2ray-ctl` 命令行管家与每 15 分钟自动巡检一次的 `systemd` 自愈定时器。日常维护只需记住三条命令：

```bash
v2ray-ctl doctor    # 执行 11 项确定性体检 (时钟误差 / BBR / DNS 对齐 / 证书余量 / 纯 IP 防扫 / 伪装页 / WS 握手)
v2ray-ctl fix       # 免 AI 一键幂等自愈 (校准时间、重挂 BBR、换 IP 后自动改 DNS 解析、续签证书、拉起服务)
v2ray-ctl chat      # 启动内置中文 AI 排障工程师，用大白话提问即可自动查日志并执行修复
```

### 为什么内置 AI 检修专门对接美国零留存无审计接口？

如果在海外 VPS 上接入国内大模型官方接口排障，一方面需要绑定国内实名手机号（带来不必要的身份关联顾虑），另一方面只要日志里出现 `V2Ray`、`VMess` 或防火墙阻断字样，国内接口往往直接触发内容审查拒答。

为此，`v2ray-ctl chat` 专门对接运行在 **美国 AWS 零日志零数据留存环境** 的 **Morse 推理平台**：

1. 打开专属链接注册账号并领取赠送免费额度：**[https://trymorse.ai/r/7umqje95](https://trymorse.ai/r/7umqje95)**
2. 全程免国内手机号实名，登录控制台 `https://console.trymorse.ai` 点击 **Create key** 复制 `sk_morse_` 开头的 API 密钥。
3. 在服务器运行 `v2ray-ctl chat` 粘贴密钥（仅以 `0600` 严格权限保存在你的服务器本地）。助手默认调用无审计高速排障模型 `deepseek/deepseek-v4.1-flash-1017-abliterated`，并受三道本地代码级护栏约束：
   - **护栏一（本地敏感信息强制脱敏）**：任何配置文件与日志在发往接口前，本地自动抹除 UUID、API 令牌、私钥路径与密码；
   - **护栏二（严格只读与修复白名单）**：AI 仅被允许读取体检快照、系统状态日志以及触发幂等 `v2ray-ctl fix`，无法执行任意破坏性 Shell 命令；
   - **护栏三（修完必过 11 项复验门控）**：每次执行修复动作后，程序强制重跑 11 项全链路体检，只有 `11/11 [PASS]` 全绿才允许回报修复成功。

---

## 04. 全平台客户端导入指南

脚本默认启用现代 **VMess AEAD (`alterId: 0`) + WebSocket + TLS 1.3** 标准，任何时候在服务器执行 `v2ray-ctl info` 均可重印终端二维码、`vmess://` 导入链接、Clash Meta 配置行与 JSON 配置：

| 设备平台 | 推荐客户端软件 | 扫码导入与路由分流建议 |
| :--- | :--- | :--- |
| **Android 安卓手机** | **v2rayNG** / **FlClash** / **Karing** | 现代安卓手机选择 `arm64-v8a` 安装包，点右上角 `+` 扫描终端二维码；分流模式选“绕过局域网及大陆地址”。 |
| **Windows 电脑** | **v2rayN** / **Clash Verge Rev** / **FlClash** | 复制终端打印的 `vmess://` 链接，打开 v2rayN 按 `Ctrl+V` 直接导入；测速请按 `Ctrl+R` 测“真连接延迟”。 |
| **iPhone / iPad** | **Shadowrocket (小火箭)** / **Karing** | 使用非国区 Apple ID 下载后直接扫终端二维码导入，首页“全局路由”建议设为“配置 (Config)”。 |
| **macOS / Linux** | **Clash Verge Rev** / **FlClash** / **v2rayN** | 苹果电脑区分 Apple Silicon (`arm64`) 与 Intel (`x64`) 安装包，直接导入 `vmess://` 或单行 Mihomo 配置。 |
| **路由器插件** | 梅林 / OpenWrt 各类科学上网插件 | 能贴链接的填 `vmess://`；勾选了“使用 json 配置”的框只认 JSON，整段复制 `v2ray-ctl info` 打印的 JSON 配置。 |

### 在线分平台图文配置指南 (`v2ray.now`)

- **[v2rayN Windows 客户端下载安装与真连接分流配置教程](https://v2ray.now/v2rayn-windows/)**
- **[v2rayNG 安卓手机 APK 架构选择与扫码分流配置指南](https://v2ray.now/v2rayng-android/)**
- **[iPhone / iPad 小火箭 Shadowrocket 与 macOS 客户端配置教程](https://v2ray.now/v2ray-ios-mac/)**
- **[Linux 桌面客户端 (v2rayA) 与 OpenWrt 软路由透明网关配置指南](https://v2ray.now/v2ray-linux-openwrt/)**
- **[V2Ray 配置文件 (config.json) 与 Nginx 纯 IP 防扫伪装完整模板](https://v2ray.now/v2ray-config/)**
- **[0 元免费自建独享 V2Ray 节点与 1 美元独立域名签证书教程](https://v2ray.now/free-v2ray-server/)**
- **[V2Ray 连不上、超时与 VPS 换 IP 自动改 DNS 解析排障手册](https://v2ray.now/v2ray-troubleshooting/)**

### 底层协议规范与 CLI 工程白皮书 (`dohwanyeo.github.io/V2Ray`)

- **[V2Ray Mode 4 四层防探测拓扑与 11 项确定性不变量白皮书](https://dohwanyeo.github.io/V2Ray/)**
- **[v2ray-ctl CLI 子命令退出码与 doctor --json 遥测结构字典](https://dohwanyeo.github.io/V2Ray/cli-reference/)**
- **[Nginx ssl_reject_handshake 主动探测与 SNI 证书防泄露协议拆解](https://dohwanyeo.github.io/V2Ray/sni-probe-defense/)**
- **[ACME ECC P-256 真证书签发与 15 分钟动态 IPv4 DDNS 状态机规范](https://dohwanyeo.github.io/V2Ray/acme-dns01-spec/)**
- **[Zenodo 永久软件归档 (`v1.5.2` DOI: `10.5281/zenodo.25839696`)](https://doi.org/10.5281/zenodo.25839696)**
- **[公开只读 Streamable HTTP MCP 检索服务 (`v2ray.now/mcp`)](https://v2ray.now/.well-known/mcp/server-card.json)**：向 AI 编程助手公开 `v2ray_mode4_search_guides`、`v2ray_mode4_client_matrix` 与 `v2ray_mode4_doctor_gates` 三个免认证只读工具。

> [!WARNING]
> **60 秒系统时间同步提醒**：VMess AEAD 认证协议要求你的手机或电脑与服务器的 UTC 标准时间误差不超过 **60 秒**。安装脚本已自动锁死服务器时钟同步；若 `v2ray-ctl doctor` 显示 11 项全绿而客户端连不上，请先在手机或电脑系统设置里关闭再重开一次“自动设置时间”。

### 桌面 AI 编程助手远程 SSH 排障与 `cf` CLI 接管指令 (Claude Code / Cursor / Codex / Windsurf)

如果你平时使用本地桌面 AI 助手管理服务器与 Cloudflare，可直接复制下方安全指令交给你的桌面 AI：

```text
Audit or rescue my authorized Linux V2Ray Mode 4 server safely:
1. Over SSH, execute `v2ray-ctl doctor --json` first to inspect all 11 deterministic health checks (UTC clock drift, BBR, DNS or Cloudflare Anycast alignment, ECC TLS validity, V2Ray loopback listener, Nginx syntax, bare-IP TLS handshake rejection, academic camouflage HTTP 200, non-WebSocket 404 probe guard, WebSocket 101 upgrade, and autoheal systemd timer).
2. Never print or expose raw UUIDs, TLS private keys, or API tokens from `/etc/v2ray-mode4/` in chat output.
3. If any server check fails, run `v2ray-ctl fix` and re-run `v2ray-ctl doctor --json` to confirm 11/11 checks pass.
4. If all 11 server checks pass (or SSH itself times out because the direct VPS IPv4 is blocked) and the domain is on Cloudflare, use my local `cf` CLI to enable Orange Cloud CDN rescue: look up the A record via `cf dns records list --zone <zone> --name <fqdn> --type A`, set `{"proxied":true}` via `cf dns records edit`, and enforce `cf zones settings edit ssl --zone <zone> --body '{"value":"strict"}'` plus `cf zones settings edit websockets --zone <zone> --body '{"value":"on"}'`.
```

---

## 05. 高频排障问答与维护命令

### 常用运维命令速查表

| 终端命令 | 功能说明 |
| :--- | :--- |
| `v2ray-ctl info` | 重新打印当前节点参数、`vmess://` 导入链接（域名版与 IP 直连版）、Clash Meta 单行配置、JSON 配置（新旧内核各一段）与终端二维码 |
| `v2ray-ctl doctor` | 运行 11 项全链路连通与防扫伪装体检（追加 `--json` 输出机器可读 JSON 报告） |
| `v2ray-ctl fix` | 执行一键幂等自愈修复（换公网 IP 后执行此命令可自动把域名解析更新到新 IP 并保留橙云开关） |
| `v2ray-ctl compat on` | 让老路由器插件、旧版客户端也能连，新旧客户端同时可用（`off` 恢复默认，`status` 查看当前状态） |
| `v2ray-ctl cf-cdn --on` | 一键通过 `cf` CLI 或本地凭据开启 Cloudflare 橙云 CDN + `Full (Strict)` + WebSocket 复活（`--off` 切回灰云直连，`--print-cmd` 打印本地复活命令） |
| `v2ray-ctl chat` | 启动美国零留存无审计中文 AI 排障对话（未配置密钥时亦支持离线内置规则库诊断） |
| `v2ray-ctl set-morse-key` | 配置或更换 Morse `sk_morse_` API 密钥 |
| `bash install.sh --uninstall` | 干净卸载节点配置、Nginx 伪装站点与 `systemd` 定时自愈服务 |

### 高频问题折叠解答 (点击展开)

<details>
<summary><strong>1. 为什么服务器跑 v2ray-ctl doctor 显示 11/11 全绿，手机或电脑还是连不上？</strong></summary>
<br>

服务器端 11 项全绿说明你的域名解析、TLS 1.3 真证书、纯 IP 握手拦截、学术伪装页和本机 WebSocket 隧道已 100% 正常工作。客户端连不上通常只有两个外部原因：
1. **云厂商网页安全组未放行 443 端口**：登录你的 VPS 云控制台（尤其是 AWS、甲骨文、Google Cloud、阿里云国际），检查实例绑定的安全组是否已放行入站 `TCP 80` 和 `TCP 443`。
2. **手机或电脑本机时间慢了超过 60 秒**：打开手机或电脑系统时间设置，点一次“立即同步网络时间”后再重连。

</details>

<details>
<summary><strong>2. 给 VPS 更换了新的公网 IP 之后，需要重装系统或重新买域名吗？</strong></summary>
<br>

完全不需要！只要你是通过方案 A（NameSilo / Cloudflare API）或方案 B（deSEC 免费域名）安装的，系统里的 15 分钟自愈定时器会自动检测新公网 IP 并调用 DNS 接口把你的域名改指到新 IP；你也可以在换完 IP 后直接 SSH 登录执行一行 `v2ray-ctl fix` 立即同步，手机和电脑客户端里的配置一行字都不用改即可恢复连接。

</details>

<details>
<summary><strong>3. Windows 电脑关掉代理软件后，为什么国内浏览器突然打不开任何网页了？</strong></summary>
<br>

这是因为直接强杀或未正常退出 Windows 代理客户端时，Windows 系统的局域网代理开关还停留在本地端口。重新打开 v2rayN 或 Clash 点一次“清除系统代理”，或者进入 Windows `设置 -> 网络和 Internet -> 代理`，把“使用代理服务器”开关关掉即可秒恢复。

</details>

<details>
<summary><strong>4. 特殊时期海外直连线路晚高峰丢包或 IP 被墙，怎么用 Cloudflare `cf` CLI 一句话救活？</strong></summary>
<br>

本项目的 `VMess + WebSocket + TLS 1.3 (443 端口)` 架构天生兼容 Cloudflare CDN。平时保持灰色云朵直连跑满 BBR 带宽；一旦直连丢包或 IP 被阻断（甚至连 SSH 都登不上 VPS 时），无需进网页后台点开关，直接在本地电脑让桌面 AI 调用官方 `cf` CLI 打开该 A 记录的 `proxied: true`，同时把 `ssl` 锁定为 `strict`（防止默认 `Flexible` 造成无限重定向死循环）并开启 `websockets: on`，10 秒即可借 CDN 边缘原地复活，也可在服务器上执行 `v2ray-ctl cf-cdn --on`。

</details>

<details>
<summary><strong>5. 路由器老插件（例如梅林老版科学上网）连不上，手机电脑却正常，怎么办？</strong></summary>
<br>

老插件内置的 V2Ray 核心低于 v4.28，发出的是旧式 VMess 认证头，地址填 IP 时也不带域名，默认都会被服务器拒绝。在服务器上运行一条命令，新旧客户端就能同时用，节点参数不变、不用重新导入：

```bash
v2ray-ctl compat on
```

安装时脚本也会问一次，直接选 `y` 即可；无人值守安装用 `V2RAY_LEGACY_CLIENT=1`。代价是直接扫服务器 IP 会看到一张 `localhost` 自签证书（不含你的域名），默认模式下是直接拒绝握手，所以只有新客户端时不必开启。

</details>

<details>
<summary><strong>6. 服务器上原本跑着别的 Docker 或网站，卸载脚本会误删我的其他数据吗？</strong></summary>
<br>

不会。`bash install.sh --uninstall` 只会精准移除本脚本独立创建的 `/etc/v2ray-mode4/`、`/etc/nginx/conf.d/v2ray-mode4.conf`、`v2ray-autoheal.timer` 与 `/usr/local/bin/v2ray-ctl`，绝不触碰你服务器上原有的其他 Nginx 站点或业务数据。

</details>

---

## 隐私与零默认遥测说明

默认零后台遥测；仅交互式终端执行失败时提供可选的 8 字段脱敏错误码上报（默认 `N` 关闭，支持 `--no-report` 或 `V2RAY_NO_REPORT=1` 永久关闭），详见 [docs/PRIVACY.md](docs/PRIVACY.md)。

---

遇到安装或连接故障？请通过 [结构化故障诊断表单](https://github.com/dohwanyeo/V2Ray/issues/new/choose) 提交脱敏 `v2ray-ctl doctor` 输出。

---

## 开源许可

本项目基于 [MIT License](LICENSE) 开源发布，全部一键部署脚本、双轨自动域名向导与 11 项确定性自愈源码均公开可审计。
