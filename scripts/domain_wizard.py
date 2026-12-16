#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
V2Ray Mode 4 Domain & DNS Automation Engine (stdlib-only Python 3.8+).
Supports:
  1. NameSilo API (1 USD independent domain via NSCHINA coupon, auto-clears default parking IPs)
  2. deSEC.io API (0 USD instant PSL domain *.dedyn.io via 1-step email activation + permanent token)
  3. Official Cloudflare `cf` CLI (zero-token OAuth session) & Cloudflare API Token (zone discovery + A record + Full Strict CDN rescue)
  4. Pre-pointed / Desktop-AI `cf` CLI domain preflight check (noninteractive `--domain` + DoH + Cloudflare Anycast awareness)
"""

import argparse
import ipaddress
import json
import os
import random
import re
import secrets
import shutil
import socket
import ssl
import string
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from typing import Any, Dict, List, Optional, Tuple

STATE_DIR = os.environ.get("V2RAY_MODE4_DIR", "/etc/v2ray-mode4")
DNS_SECRET_FILE = os.path.join(STATE_DIR, "dns_secret.json")

ACADEMIC_PREFIXES = [
    "archive", "papers", "notes", "journal", "digest",
    "preprint", "metrics", "reader", "corpus", "index",
]

# Official Cloudflare IPv4 Anycast edge blocks (https://www.cloudflare.com/ips-v4/)
CF_IPV4_NETS = [
    ipaddress.ip_network(cidr)
    for cidr in (
        "173.245.48.0/20",
        "103.21.244.0/22",
        "103.22.200.0/22",
        "103.31.4.0/22",
        "141.101.64.0/18",
        "108.162.192.0/18",
        "190.93.240.0/20",
        "188.114.96.0/20",
        "197.234.240.0/22",
        "198.41.128.0/17",
        "162.158.0.0/15",
        "104.16.0.0/13",
        "104.24.0.0/14",
        "172.64.0.0/13",
        "131.0.72.0/22",
    )
]

MULTI_LABEL_SUFFIXES = (
    ".co.uk", ".org.uk", ".ac.uk", ".com.au", ".net.au",
    ".co.jp", ".ne.jp", ".com.hk", ".com.tw", ".com.sg", ".com.cn",
)


def is_cloudflare_anycast_ipv4(ip_str: str) -> bool:
    try:
        addr = ipaddress.ip_address(ip_str.strip())
        if addr.version != 4:
            return False
        return any(addr in net for net in CF_IPV4_NETS)
    except ValueError:
        return False


def infer_root_zone(fqdn: str) -> str:
    clean = fqdn.strip().lower().strip(".")
    parts = [p for p in clean.split(".") if p]
    if len(parts) <= 2:
        return clean
    for suf in MULTI_LABEL_SUFFIXES:
        if clean.endswith(suf) and len(parts) >= 3:
            return ".".join(parts[-3:])
    return ".".join(parts[-2:])


def eprint(msg: str) -> None:
    sys.stderr.write(msg + "\n")
    sys.stderr.flush()


def http_json(
    method: str,
    url: str,
    payload: Optional[object] = None,
    headers: Optional[Dict[str, str]] = None,
    timeout: int = 20,
) -> Tuple[int, object]:
    hdrs = {
        "User-Agent": "V2Ray-Mode4-DomainWizard/1.0",
        "Accept": "application/json",
    }
    if headers:
        hdrs.update(headers)
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        hdrs["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return resp.status, (json.loads(raw) if raw.strip() else {})
    except urllib.error.HTTPError as err:
        raw = err.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(raw) if raw.strip() else {}
        except Exception:
            parsed = {"raw": raw}
        return err.code, parsed


def http_text(url: str, headers: Optional[Dict[str, str]] = None, timeout: int = 20) -> Tuple[int, str]:
    hdrs = {"User-Agent": "V2Ray-Mode4-DomainWizard/1.0"}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs, method="GET")
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            return resp.status, resp.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as err:
        return err.code, err.read().decode("utf-8", errors="replace")


def detect_public_ipv4() -> str:
    endpoints = [
        "https://api.ipify.org",
        "https://ipv4.icanhazip.com",
        "https://v4.ident.me",
        "https://checkipv4.dedyn.io",
    ]
    for ep in endpoints:
        try:
            st, body = http_text(ep, timeout=6)
            ip = body.strip()
            if st == 200 and re.match(r"^(?:\d{1,3}\.){3}\d{1,3}$", ip):
                return ip
        except Exception:
            continue
    raise RuntimeError("无法自动检测本机公网 IPv4，请检查服务器外网连通性。")


def doh_resolve(domain: str, rrtype: str = "A") -> List[str]:
    results: List[str] = []
    doh_urls = [
        f"https://cloudflare-dns.com/dns-query?name={urllib.parse.quote(domain)}&type={rrtype}",
        f"https://dns.google/resolve?name={urllib.parse.quote(domain)}&type={rrtype}",
    ]
    type_code = 1 if rrtype == "A" else (28 if rrtype == "AAAA" else None)
    for u in doh_urls:
        try:
            st, obj = http_json("GET", u, headers={"Accept": "application/dns-json"}, timeout=8)
            if st == 200 and isinstance(obj, dict):
                for ans in obj.get("Answer") or []:
                    if type_code is None or ans.get("type") == type_code:
                        val = str(ans.get("data", "")).strip()
                        if val and val not in results:
                            results.append(val)
                if results:
                    return results
        except Exception:
            continue
    try:
        fam = socket.AF_INET if rrtype == "A" else socket.AF_INET6
        for info in socket.getaddrinfo(domain, 443, fam):
            addr = info[4][0]
            if addr not in results:
                results.append(addr)
    except Exception:
        pass
    return results


def save_dns_secret(data: Dict[str, object]) -> None:
    os.makedirs(STATE_DIR, mode=0o700, exist_ok=True)
    tmp_path = DNS_SECRET_FILE + ".tmp"
    fd = os.open(tmp_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp_path, DNS_SECRET_FILE)
    os.chmod(DNS_SECRET_FILE, 0o600)


def generate_academic_dedyn_name() -> str:
    prefix = random.choice(ACADEMIC_PREFIXES)
    suffix = "".join(secrets.choice(string.ascii_lowercase + string.digits) for _ in range(7))
    return f"{prefix}-{suffix}.dedyn.io"


def generate_strong_password(length: int = 22) -> str:
    alphabet = string.ascii_letters + string.digits
    return "".join(secrets.choice(alphabet) for _ in range(length))


# =====================================================================
# 1. NameSilo API Implementation
# =====================================================================

def parse_namesilo_domains_xml(xml_text: str) -> Tuple[int, str, List[str]]:
    root = ET.fromstring(xml_text)
    reply = root.find("reply")
    if reply is None:
        return 0, "Invalid XML reply", []
    code = int((reply.findtext("code") or "0").strip())
    detail = (reply.findtext("detail") or "").strip()
    domains: List[str] = []
    dom_node = reply.find("domains")
    if dom_node is not None:
        for d in dom_node.findall("domain"):
            if d.text and d.text.strip():
                domains.append(d.text.strip().lower())
    return code, detail, domains


def parse_namesilo_records_xml(xml_text: str) -> Tuple[int, str, List[Dict[str, str]]]:
    root = ET.fromstring(xml_text)
    reply = root.find("reply")
    if reply is None:
        return 0, "Invalid XML reply", []
    code = int((reply.findtext("code") or "0").strip())
    detail = (reply.findtext("detail") or "").strip()
    records: List[Dict[str, str]] = []
    for rr in reply.findall("resource_record"):
        records.append({
            "record_id": (rr.findtext("record_id") or "").strip(),
            "type": (rr.findtext("type") or "").strip().upper(),
            "host": (rr.findtext("host") or "").strip().lower(),
            "value": (rr.findtext("value") or "").strip(),
            "ttl": (rr.findtext("ttl") or "").strip(),
        })
    return code, detail, records


def namesilo_call(api_key: str, operation: str, params: Optional[Dict[str, str]] = None) -> str:
    q = {"version": "1", "type": "xml", "key": api_key}
    if params:
        q.update(params)
    url = f"https://www.namesilo.com/api/{operation}?" + urllib.parse.urlencode(q)
    st, body = http_text(url, timeout=25)
    if st != 200:
        raise RuntimeError(f"NameSilo API HTTP {st}: {body[:200]}")
    return body


def namesilo_upsert_a_record(api_key: str, root_domain: str, subhost: str, ipv4: str) -> None:
    root_domain = root_domain.lower().strip(".")
    subhost = subhost.lower().strip(".")
    fqdn = root_domain if not subhost else f"{subhost}.{root_domain}"

    xml_list = namesilo_call(api_key, "dnsListRecords", {"domain": root_domain})
    code, detail, records = parse_namesilo_records_xml(xml_list)
    if code != 300:
        raise RuntimeError(f"NameSilo dnsListRecords 失败 ({code}): {detail}")

    already_matched = False
    for rr in records:
        rr_host = rr["host"]
        is_same_host = (rr_host == fqdn) or (not subhost and rr_host in ("", "@", root_domain)) or (rr_host == subhost)
        if not is_same_host:
            continue
        if rr["type"] == "A" and rr["value"] == ipv4 and not already_matched:
            already_matched = True
            continue
        if rr["type"] in ("A", "AAAA", "CNAME") and rr["record_id"]:
            eprint(f"[NameSilo] 自动清理冲突或默认广告停靠记录: {rr['type']} {rr_host} -> {rr['value']}")
            namesilo_call(api_key, "dnsDeleteRecord", {"domain": root_domain, "rrid": rr["record_id"]})

    if not already_matched:
        xml_add = namesilo_call(api_key, "dnsAddRecord", {
            "domain": root_domain,
            "rrtype": "A",
            "rrhost": subhost,
            "rrvalue": ipv4,
            "rrttl": "3600",
        })
        add_root = ET.fromstring(xml_add)
        reply = add_root.find("reply")
        acode = int((reply.findtext("code") or "0").strip()) if reply is not None else 0
        adetail = (reply.findtext("detail") or "").strip() if reply is not None else ""
        if acode != 300:
            raise RuntimeError(f"NameSilo dnsAddRecord 失败 ({acode}): {adetail}")
        eprint(f"[NameSilo] 已写入解析记录: {fqdn} -> {ipv4}")
    else:
        eprint(f"[NameSilo] 解析记录已精确指向本机: {fqdn} -> {ipv4}")


def interactive_namesilo(ipv4: str) -> Dict[str, object]:
    eprint("\n========================================================")
    eprint("  [首推方案] NameSilo 独立域名 (支付宝约 7 元/年，独享信誉多年防封)")
    eprint("  1. 打开购买入口: https://www.namesilo.com/?rid=041c026wk")
    eprint("  2. 任选便宜后缀 (.top / .sbs / .xyz 等)，结账输入优惠码: NSCHINA (立减 $1)")
    eprint("  3. 支付宝扫码付款后，进入后台 API Manager 生成 API Key")
    eprint("     直达地址: https://www.namesilo.com/account_api.php")
    eprint("========================================================")

    api_key = input("请粘贴你的 NameSilo API Key: ").strip()
    if not api_key:
        raise RuntimeError("未输入 NameSilo API Key。")

    xml_doms = namesilo_call(api_key, "listDomains")
    code, detail, domains = parse_namesilo_domains_xml(xml_doms)
    if code != 300:
        raise RuntimeError(f"NameSilo API Key 校验失败 ({code}): {detail}")
    if not domains:
        raise RuntimeError("该 NameSilo 账号下暂无已生效域名，请先完成购买后再试。")

    eprint("\n检测到你账号下的域名:")
    for idx, d in enumerate(domains, 1):
        eprint(f"  {idx}) {d}")

    if len(domains) == 1:
        root_domain = domains[0]
        eprint(f"自动选中唯一域名: {root_domain}")
    else:
        choice = input(f"请输入序号选择域名 [1-{len(domains)}，默认 1]: ").strip() or "1"
        idx = int(choice) - 1
        if idx < 0 or idx >= len(domains):
            raise RuntimeError("域名序号超出范围。")
        root_domain = domains[idx]

    default_sub = random.choice(["docs", "portal", "archive", "papers", "notes"])
    sub = input(f"请输入子域名前缀 [直接回车默认使用 {default_sub}.{root_domain}，输入 @ 使用根域名]: ").strip().lower()
    if not sub:
        sub = default_sub
    elif sub == "@":
        sub = ""
    elif sub.endswith("." + root_domain):
        sub = sub[: -(len(root_domain) + 1)]

    fqdn = root_domain if not sub else f"{sub}.{root_domain}"
    namesilo_upsert_a_record(api_key, root_domain, sub, ipv4)

    eprint(f"[NameSilo] 正在等待全球 DNS 生效 ({fqdn} -> {ipv4})，NameSilo 推送通常需 1 至 8 分钟...")
    resolved = wait_for_dns(fqdn, ipv4, max_wait_sec=240)
    acme_mode = "http_or_namesilo" if resolved else "dns_namesilo"

    state = {
        "provider": "namesilo",
        "domain": fqdn,
        "root_domain": root_domain,
        "subhost": sub,
        "ipv4": ipv4,
        "namesilo_key": api_key,
        "acme_dns_plugin": "dns_namesilo",
        "acme_env": {"Namesilo_Key": api_key},
        "dns_ready": resolved,
        "acme_mode": acme_mode,
    }
    save_dns_secret(state)
    return state


# =====================================================================
# 2. deSEC.io Zero-Cost Registration & Permanent Token Implementation
# =====================================================================

def desec_upsert_a_record(token: str, domain: str, ipv4: str) -> None:
    payload = [
        {"subname": "", "type": "A", "ttl": 3600, "records": [ipv4]},
    ]
    st, res = http_json(
        "PUT",
        f"https://desec.io/api/v1/domains/{domain}/rrsets/",
        payload=payload,
        headers={"Authorization": f"Token {token}"},
    )
    if st not in (200, 201):
        raise RuntimeError(f"deSEC 写入 A 记录失败 (HTTP {st}): {res}")
    eprint(f"[deSEC] 已绑定解析: {domain} -> {ipv4}")


def desec_create_permanent_token(login_token: str) -> str:
    st, res = http_json(
        "POST",
        "https://desec.io/api/v1/auth/tokens/",
        payload={
            "name": "v2ray-mode4-auto-heal",
            "max_age": None,
            "max_unused_period": None,
            "perm_create_domain": True,
            "perm_manage_tokens": False,
        },
        headers={"Authorization": f"Token {login_token}"},
    )
    if st == 201 and isinstance(res, dict) and res.get("token"):
        return str(res["token"])
    raise RuntimeError(f"deSEC 创建长期续签 Token 失败 (HTTP {st}): {res}")


def interactive_desec(ipv4: str) -> Dict[str, object]:
    eprint("\n========================================================")
    eprint("  [零元极速方案] 德国 deSEC 安全基金会免费域名 (*.dedyn.io)")
    eprint("  自动支持 DNSSEC 与 Let's Encrypt 独立真证书额度")
    eprint("  1) 全新邮箱一键注册 (只需输邮箱 + 点一下激活邮件)")
    eprint("  2) 已有 deSEC API Token 直接粘贴 (重装或第二台服务器)")
    eprint("========================================================")

    sub_mode = input("请选择 [1/2，直接回车默认 1]: ").strip() or "1"

    if sub_mode == "2":
        perm_token = input("请粘贴已有的 deSEC API Token: ").strip()
        if not perm_token:
            raise RuntimeError("未输入 deSEC Token。")
        st_l, dom_list = http_json(
            "GET",
            "https://desec.io/api/v1/domains/",
            headers={"Authorization": f"Token {perm_token}"},
        )
        if st_l != 200 or not isinstance(dom_list, list):
            raise RuntimeError(f"deSEC Token 无效 (HTTP {st_l}): {dom_list}")

        dedyn_doms = [d["name"] for d in dom_list if isinstance(d, dict) and str(d.get("name", "")).endswith(".dedyn.io")]
        domain = ""
        if dedyn_doms:
            eprint("检测到账号下已有免费域名:")
            for i, dn in enumerate(dedyn_doms, 1):
                eprint(f"  {i}) {dn}")
            eprint(f"  {len(dedyn_doms)+1}) 新建一个随机子域名 (用于多台服务器并存)")
            c = input("请选择序号 [默认 1]: ").strip() or "1"
            ci = int(c) - 1
            if 0 <= ci < len(dedyn_doms):
                domain = dedyn_doms[ci]

        if not domain:
            domain = generate_academic_dedyn_name()
            st_c, res_c = http_json(
                "POST",
                "https://desec.io/api/v1/domains/",
                payload={"name": domain},
                headers={"Authorization": f"Token {perm_token}"},
            )
            if st_c != 201:
                raise RuntimeError(f"deSEC 新建域名失败 (HTTP {st_c}，请确认该 Token 开启了 perm_create_domain): {res_c}")
            eprint(f"[deSEC] 已新建免费域名: {domain}")
    else:
        email = input("请输入你的常用邮箱 (用于接收 deSEC 激活链接): ").strip()
        if not email or "@" not in email:
            raise RuntimeError("邮箱格式不正确。")
        password = generate_strong_password()
        domain = generate_academic_dedyn_name()

        eprint(f"[deSEC] 正在向官方接口提交注册并预占域名: {domain} ...")
        st_r, res_r = http_json(
            "POST",
            "https://desec.io/api/v1/auth/",
            payload={
                "email": email,
                "password": password,
                "domain": domain,
                "outreach_preference": False,
            },
        )
        if st_r not in (200, 201, 202):
            raise RuntimeError(f"deSEC 注册请求被拒绝 (HTTP {st_r}): {res_r}")

        eprint("\n--------------------------------------------------------")
        eprint(f"  激活邮件已发送至: {email}")
        eprint(f"  你的免费域名:     {domain}")
        eprint(f"  自动生成账号密码: {password}  (脚本将加密存盘，建议顺手备存)")
        eprint("  请现在打开手机或电脑邮箱，点击 deSEC 发来的激活链接完成确认！")
        eprint("  (如果该邮箱以前注册过 deSEC，不会收到新激活信，请按 Ctrl+C 后重跑选 2 粘贴旧 Token)")
        eprint("  终端正在每 5 秒自动检测激活状态，点完激活链接无需操作即可自动继续...")
        eprint("--------------------------------------------------------")

        login_token = ""
        deadline = time.time() + 900
        while time.time() < deadline:
            time.sleep(5)
            st_lg, res_lg = http_json(
                "POST",
                "https://desec.io/api/v1/auth/login/",
                payload={"email": email, "password": password},
            )
            if st_lg == 200 and isinstance(res_lg, dict) and res_lg.get("token"):
                login_token = str(res_lg["token"])
                eprint("[deSEC] 检测到邮箱已激活成功！正在签发永久自动续签 Token...")
                break
        if not login_token:
            raise RuntimeError("等待邮箱激活超时 (15 分钟)，激活后可重新运行脚本。")

        perm_token = desec_create_permanent_token(login_token)
        # Ensure domain exists (if registration created it, GET returns 200; otherwise POST creates it)
        st_g, _ = http_json(
            "GET",
            f"https://desec.io/api/v1/domains/{domain}/",
            headers={"Authorization": f"Token {perm_token}"},
        )
        if st_g == 404:
            st_cd, res_cd = http_json(
                "POST",
                "https://desec.io/api/v1/domains/",
                payload={"name": domain},
                headers={"Authorization": f"Token {perm_token}"},
            )
            if st_cd != 201:
                raise RuntimeError(f"deSEC 创建域名失败 (HTTP {st_cd}): {res_cd}")
        # Cleanly invalidate short-lived login token
        http_json("POST", "https://desec.io/api/v1/auth/logout/", headers={"Authorization": f"Token {login_token}"})

    desec_upsert_a_record(perm_token, domain, ipv4)
    wait_for_dns(domain, ipv4, max_wait_sec=60)

    state = {
        "provider": "desec",
        "domain": domain,
        "ipv4": ipv4,
        "desec_token": perm_token,
        "acme_dns_plugin": "dns_desec",
        "acme_env": {"DEDYN_TOKEN": perm_token},
        "dns_ready": True,
        "acme_mode": "dns_desec",
    }
    save_dns_secret(state)
    return state


# =====================================================================
# 3. Official Cloudflare `cf` CLI & API Token Implementation
# =====================================================================

def has_cf_cli() -> bool:
    return shutil.which("cf") is not None


def cf_cli_run_json(args: List[str], timeout: int = 30) -> Any:
    cf_bin = shutil.which("cf")
    if not cf_bin:
        raise RuntimeError("本机未检测到 Cloudflare 官方 `cf` CLI (可通过 `npm install -g cf && cf auth login` 安装登录)。")
    proc = subprocess.run([cf_bin] + args, capture_output=True, text=True, timeout=timeout)
    if proc.returncode != 0:
        detail = (proc.stderr or proc.stdout or "").strip()[:300]
        raise RuntimeError(f"`cf {' '.join(args[:3])}` 执行失败 (exit={proc.returncode}): {detail}")
    raw = (proc.stdout or "").strip()
    return json.loads(raw) if raw else {}


def cf_cli_list_active_zones() -> List[Dict[str, Any]]:
    res = cf_cli_run_json(["zones", "list"])
    if not isinstance(res, list):
        return []
    return [z for z in res if isinstance(z, dict) and z.get("status") == "active" and z.get("name")]


def cf_cli_find_zone(fqdn: str) -> Optional[Dict[str, Any]]:
    clean = fqdn.lower().strip(".")
    zones = cf_cli_list_active_zones()
    matches = [z for z in zones if clean == z["name"].lower() or clean.endswith("." + z["name"].lower())]
    if not matches:
        return None
    matches.sort(key=lambda z: len(str(z["name"])), reverse=True)
    return matches[0]


def cf_cli_upsert_a_record(zone_name: str, fqdn: str, ipv4: str, proxied: Optional[bool] = False) -> Tuple[bool, bool]:
    """Upsert A record via official `cf` CLI. Returns (changed, effective_proxied)."""
    recs = cf_cli_run_json(["dns", "records", "list", "--zone", zone_name, "--name", fqdn])
    if not isinstance(recs, list):
        recs = []

    existing_a: Optional[Dict[str, Any]] = None
    for rec in recs:
        rtype = rec.get("type")
        rid = rec.get("id")
        if rtype == "A" and existing_a is None:
            existing_a = rec
        elif rtype in ("A", "AAAA", "CNAME") and rid:
            cf_cli_run_json(["dns", "records", "delete", str(rid), "--zone", zone_name, "--force"])

    effective_proxied = bool(existing_a.get("proxied", False)) if (proxied is None and existing_a) else bool(proxied)
    if existing_a and existing_a.get("content") == ipv4 and bool(existing_a.get("proxied", False)) == effective_proxied:
        return False, effective_proxied

    body = json.dumps({"type": "A", "name": fqdn, "content": ipv4, "ttl": 1, "proxied": effective_proxied})
    if existing_a and existing_a.get("id"):
        cf_cli_run_json(["dns", "records", "edit", str(existing_a["id"]), "--zone", zone_name, "--body", body])
    else:
        cf_cli_run_json(["dns", "records", "create", "--zone", zone_name, "--body", body])
    eprint(f"[cf CLI] 已写入解析记录: {fqdn} -> {ipv4} (橙云代理={'开启' if effective_proxied else '关闭直连'})")
    return True, effective_proxied


def cf_cli_set_cdn_mode(zone_name: str, fqdn: str, enable_cdn: bool, fallback_ipv4: Optional[str] = None) -> Dict[str, Any]:
    recs = cf_cli_run_json(["dns", "records", "list", "--zone", zone_name, "--name", fqdn, "--type", "A"])
    rec = recs[0] if isinstance(recs, list) and recs else None
    if rec and rec.get("id"):
        cf_cli_run_json([
            "dns", "records", "edit", str(rec["id"]),
            "--zone", zone_name,
            "--body", json.dumps({"proxied": bool(enable_cdn)}),
        ])
        target_ip = str(rec.get("content", fallback_ipv4 or ""))
    elif fallback_ipv4:
        cf_cli_run_json([
            "dns", "records", "create",
            "--zone", zone_name,
            "--body", json.dumps({"type": "A", "name": fqdn, "content": fallback_ipv4, "ttl": 1, "proxied": bool(enable_cdn)}),
        ])
        target_ip = fallback_ipv4
    else:
        raise RuntimeError(f"在 Cloudflare 域名 {zone_name} 下未找到 {fqdn} 的 A 记录。")

    if enable_cdn:
        cf_cli_run_json(["zones", "settings", "edit", "ssl", "--zone", zone_name, "--body", json.dumps({"value": "strict"})])
        cf_cli_run_json(["zones", "settings", "edit", "websockets", "--zone", zone_name, "--body", json.dumps({"value": "on"})])

    return {
        "via": "cf_cli",
        "zone": zone_name,
        "domain": fqdn,
        "origin_ipv4": target_ip,
        "proxied": bool(enable_cdn),
        "ssl": "strict" if enable_cdn else "unchanged",
        "websockets": "on" if enable_cdn else "unchanged",
    }


def cf_upsert_a_record(cf_token: str, zone_id: str, fqdn: str, ipv4: str, proxied: Optional[bool] = False) -> Tuple[bool, bool]:
    """Upsert A record via Cloudflare REST API. When proxied is None, preserves current proxied flag."""
    hdrs = {"Authorization": f"Bearer {cf_token}"}
    st, res = http_json(
        "GET",
        f"https://api.cloudflare.com/client/v4/zones/{zone_id}/dns_records?name={urllib.parse.quote(fqdn)}",
        headers=hdrs,
    )
    if st != 200 or not isinstance(res, dict) or not res.get("success"):
        raise RuntimeError(f"Cloudflare 查询记录失败: {res}")

    existing_a = None
    for rec in res.get("result") or []:
        rtype = rec.get("type")
        rid = rec.get("id")
        if rtype == "A" and existing_a is None:
            existing_a = rec
        elif rtype in ("A", "AAAA", "CNAME") and rid:
            http_json("DELETE", f"https://api.cloudflare.com/client/v4/zones/{zone_id}/dns_records/{rid}", headers=hdrs)

    effective_proxied = bool(existing_a.get("proxied", False)) if (proxied is None and existing_a) else bool(proxied)
    if existing_a and existing_a.get("content") == ipv4 and bool(existing_a.get("proxied", False)) == effective_proxied:
        return False, effective_proxied

    body = {"type": "A", "name": fqdn, "content": ipv4, "ttl": 1, "proxied": effective_proxied}
    if existing_a:
        st_u, res_u = http_json(
            "PUT",
            f"https://api.cloudflare.com/client/v4/zones/{zone_id}/dns_records/{existing_a['id']}",
            payload=body,
            headers=hdrs,
        )
    else:
        st_u, res_u = http_json(
            "POST",
            f"https://api.cloudflare.com/client/v4/zones/{zone_id}/dns_records",
            payload=body,
            headers=hdrs,
        )
    if st_u not in (200, 201) or not isinstance(res_u, dict) or not res_u.get("success"):
        raise RuntimeError(f"Cloudflare 写入 A 记录失败: {res_u}")
    eprint(f"[Cloudflare] 已写入解析记录: {fqdn} -> {ipv4} (橙云代理={'开启' if effective_proxied else '关闭直连'})")
    return True, effective_proxied


def cf_api_set_cdn_mode(cf_token: str, zone_id: str, fqdn: str, enable_cdn: bool, fallback_ipv4: Optional[str] = None) -> Dict[str, Any]:
    hdrs = {"Authorization": f"Bearer {cf_token}"}
    st, res = http_json(
        "GET",
        f"https://api.cloudflare.com/client/v4/zones/{zone_id}/dns_records?type=A&name={urllib.parse.quote(fqdn)}",
        headers=hdrs,
    )
    if st != 200 or not isinstance(res, dict) or not res.get("success"):
        raise RuntimeError(f"Cloudflare 查询记录失败: {res}")
    recs = res.get("result") or []
    rec = recs[0] if recs else None
    if rec and rec.get("id"):
        target_ip = str(rec.get("content", fallback_ipv4 or ""))
        st_u, res_u = http_json(
            "PATCH",
            f"https://api.cloudflare.com/client/v4/zones/{zone_id}/dns_records/{rec['id']}",
            payload={"proxied": bool(enable_cdn)},
            headers=hdrs,
        )
        if st_u != 200 or not isinstance(res_u, dict) or not res_u.get("success"):
            raise RuntimeError(f"Cloudflare 更新代理状态失败: {res_u}")
    elif fallback_ipv4:
        target_ip = fallback_ipv4
        cf_upsert_a_record(cf_token, zone_id, fqdn, fallback_ipv4, proxied=bool(enable_cdn))
    else:
        raise RuntimeError(f"在 Cloudflare Zone {zone_id} 下未找到 {fqdn} 的 A 记录。")

    if enable_cdn:
        for setting_id, val in (("ssl", "strict"), ("websockets", "on")):
            st_s, res_s = http_json(
                "PATCH",
                f"https://api.cloudflare.com/client/v4/zones/{zone_id}/settings/{setting_id}",
                payload={"value": val},
                headers=hdrs,
            )
            if st_s != 200 or not isinstance(res_s, dict) or not res_s.get("success"):
                raise RuntimeError(f"Cloudflare 设置 {setting_id}={val} 失败: {res_s}")

    return {
        "via": "cf_api",
        "zone_id": zone_id,
        "domain": fqdn,
        "origin_ipv4": target_ip,
        "proxied": bool(enable_cdn),
        "ssl": "strict" if enable_cdn else "unchanged",
        "websockets": "on" if enable_cdn else "unchanged",
    }


def interactive_cloudflare(ipv4: str) -> Dict[str, object]:
    if has_cf_cli():
        try:
            zones = cf_cli_list_active_zones()
        except Exception:
            zones = []
        if zones:
            eprint("\n[cf CLI] 已检测到本机已登录 Cloudflare 官方 `cf` CLI，免粘贴 Token 直接接管:")
            for idx, z in enumerate(zones, 1):
                eprint(f"  {idx}) {z['name']}")
            if len(zones) == 1:
                zone = zones[0]
            else:
                c = input(f"请选择域名序号 [1-{len(zones)}，默认 1]: ").strip() or "1"
                zone = zones[int(c) - 1]
            zname = str(zone["name"])
            zid = str(zone.get("id", zname))
            default_sub = random.choice(["docs", "archive", "papers", "notes"])
            sub = input(f"请输入子域名前缀 [回车默认 {default_sub}.{zname}，输入 @ 使用根域名]: ").strip().lower()
            if not sub:
                sub = default_sub
            fqdn = zname if sub == "@" else (sub if sub.endswith("." + zname) else f"{sub}.{zname}")
            cf_cli_upsert_a_record(zname, fqdn, ipv4, proxied=False)
            wait_for_dns(fqdn, ipv4, max_wait_sec=45)
            state: Dict[str, object] = {
                "provider": "cloudflare",
                "cf_mode": "cf_cli",
                "domain": fqdn,
                "zone_id": zid,
                "zone_name": zname,
                "ipv4": ipv4,
                "acme_dns_plugin": "",
                "acme_env": {},
                "dns_ready": True,
                "acme_mode": "http",
            }
            save_dns_secret(state)
            return state

    cf_token = input("请粘贴 Cloudflare API Token (需具备 Zone DNS Edit 权限): ").strip()
    if not cf_token:
        raise RuntimeError("未输入 Cloudflare API Token。")
    hdrs = {"Authorization": f"Bearer {cf_token}"}
    st, res = http_json("GET", "https://api.cloudflare.com/client/v4/zones?status=active&per_page=50", headers=hdrs)
    if st != 200 or not isinstance(res, dict) or not res.get("success"):
        raise RuntimeError(f"Cloudflare Token 校验失败: {res}")
    zones = res.get("result") or []
    if not zones:
        raise RuntimeError("该 Cloudflare Token 下未查到任何已激活域名。")

    eprint("\n检测到 Cloudflare 账号下的域名:")
    for idx, z in enumerate(zones, 1):
        eprint(f"  {idx}) {z['name']}")
    if len(zones) == 1:
        zone = zones[0]
    else:
        c = input(f"请选择域名序号 [1-{len(zones)}，默认 1]: ").strip() or "1"
        zone = zones[int(c) - 1]

    zname = zone["name"]
    zid = zone["id"]
    default_sub = random.choice(["docs", "archive", "papers", "notes"])
    sub = input(f"请输入子域名前缀 [回车默认 {default_sub}.{zname}，输入 @ 使用根域名]: ").strip().lower()
    if not sub:
        sub = default_sub
    fqdn = zname if sub == "@" else (sub if sub.endswith("." + zname) else f"{sub}.{zname}")

    cf_upsert_a_record(cf_token, zid, fqdn, ipv4, proxied=False)
    wait_for_dns(fqdn, ipv4, max_wait_sec=45)

    state = {
        "provider": "cloudflare",
        "cf_mode": "cf_token",
        "domain": fqdn,
        "zone_id": zid,
        "zone_name": zname,
        "ipv4": ipv4,
        "cf_token": cf_token,
        "acme_dns_plugin": "dns_cf",
        "acme_env": {"CF_Token": cf_token, "CF_Zone_ID": zid},
        "dns_ready": True,
        "acme_mode": "dns_cf",
    }
    save_dns_secret(state)
    return state


# =====================================================================
# 4. Pre-Pointed / Desktop-AI `cf` CLI Domain Check & Sync Helpers
# =====================================================================

def noninteractive_domain_setup(
    ipv4: str,
    domain: str,
    use_cf_cli: bool = False,
    cf_token: str = "",
    proxied: bool = False,
) -> Dict[str, object]:
    fqdn = domain.strip().lower().rstrip(".")
    if not fqdn or "." not in fqdn:
        raise RuntimeError(f"无效的域名参数: {domain}")

    if use_cf_cli:
        zone = cf_cli_find_zone(fqdn)
        if not zone:
            raise RuntimeError(f"`cf` CLI 未在当前账号下找到匹配 {fqdn} 的激活域名。")
        zname = str(zone["name"])
        zid = str(zone.get("id", zname))
        cf_cli_upsert_a_record(zname, fqdn, ipv4, proxied=proxied)
        if proxied:
            cf_cli_set_cdn_mode(zname, fqdn, True, fallback_ipv4=ipv4)
        wait_for_dns(fqdn, ipv4, max_wait_sec=45, allow_cf_anycast=proxied)
        state: Dict[str, object] = {
            "provider": "cloudflare",
            "cf_mode": "cf_cli",
            "domain": fqdn,
            "zone_id": zid,
            "zone_name": zname,
            "ipv4": ipv4,
            "acme_dns_plugin": "",
            "acme_env": {},
            "dns_ready": True,
            "acme_mode": "http",
        }
        save_dns_secret(state)
        return state

    if cf_token:
        hdrs = {"Authorization": f"Bearer {cf_token}"}
        st, res = http_json("GET", "https://api.cloudflare.com/client/v4/zones?status=active&per_page=50", headers=hdrs)
        if st != 200 or not isinstance(res, dict) or not res.get("success"):
            raise RuntimeError(f"Cloudflare Token 校验失败: {res}")
        zones = [
            z for z in (res.get("result") or [])
            if fqdn == z["name"].lower() or fqdn.endswith("." + z["name"].lower())
        ]
        if not zones:
            raise RuntimeError(f"该 Cloudflare Token 下未找到匹配 {fqdn} 的域名。")
        zones.sort(key=lambda z: len(str(z["name"])), reverse=True)
        zone = zones[0]
        zid = str(zone["id"])
        zname = str(zone["name"])
        cf_upsert_a_record(cf_token, zid, fqdn, ipv4, proxied=proxied)
        if proxied:
            cf_api_set_cdn_mode(cf_token, zid, fqdn, True, fallback_ipv4=ipv4)
        wait_for_dns(fqdn, ipv4, max_wait_sec=45, allow_cf_anycast=proxied)
        state = {
            "provider": "cloudflare",
            "cf_mode": "cf_token",
            "domain": fqdn,
            "zone_id": zid,
            "zone_name": zname,
            "ipv4": ipv4,
            "cf_token": cf_token,
            "acme_dns_plugin": "dns_cf",
            "acme_env": {"CF_Token": cf_token, "CF_Zone_ID": zid},
            "dns_ready": True,
            "acme_mode": "dns_cf",
        }
        save_dns_secret(state)
        return state

    eprint(f"[非交互预检] 正在核对 {fqdn} 的全球 DNS 解析 (本机公网 IPv4: {ipv4})...")
    ok = wait_for_dns(fqdn, ipv4, max_wait_sec=60, allow_cf_anycast=True)
    if not ok:
        raise RuntimeError(
            f"域名 {fqdn} 当前解析尚未指向本机 IPv4 ({ipv4})。"
            f"请先在本地用 `cf dns records create --zone {infer_root_zone(fqdn)}` 写入 A 记录后再试。"
        )
    state = {
        "provider": "manual",
        "domain": fqdn,
        "ipv4": ipv4,
        "acme_dns_plugin": "",
        "acme_env": {},
        "dns_ready": True,
        "acme_mode": "http",
    }
    save_dns_secret(state)
    return state


def interactive_manual(ipv4: str) -> Dict[str, object]:
    fqdn = input("请输入你已解析到本机 IP 的完整域名 (例如 docs.example.com): ").strip().lower().rstrip(".")
    if not fqdn or "." not in fqdn:
        raise RuntimeError("域名格式无效。")
    eprint(f"[预检] 正在核对 {fqdn} 的全球 DNS 记录 (本机公网 IPv4: {ipv4})...")
    ok = wait_for_dns(fqdn, ipv4, max_wait_sec=30, allow_cf_anycast=True)
    aaaa = doh_resolve(fqdn, "AAAA")
    if aaaa:
        eprint(f"[注意] 检测到该域名存在 AAAA (IPv6) 记录: {aaaa}。若该 IPv6 非本机所有且未走 Cloudflare 代理，请删除 AAAA 以免签发证书失败。")
    if not ok:
        ans = input(f"当前解析尚未匹配本机 IP ({ipv4})，是否仍强制继续签发证书？[y/N]: ").strip().lower()
        if ans != "y":
            raise RuntimeError("请先将域名 A 记录指向本机 IPv4 后重试。")

    state = {
        "provider": "manual",
        "domain": fqdn,
        "ipv4": ipv4,
        "acme_dns_plugin": "",
        "acme_env": {},
        "dns_ready": ok,
        "acme_mode": "http",
    }
    save_dns_secret(state)
    return state


def wait_for_dns(domain: str, expected_ipv4: str, max_wait_sec: int = 120, allow_cf_anycast: bool = False) -> bool:
    deadline = time.time() + max_wait_sec
    while time.time() < deadline:
        ips = doh_resolve(domain, "A")
        if expected_ipv4 in ips:
            eprint(f"[DNS] 解析核验通过: {domain} -> {ips}")
            return True
        if allow_cf_anycast and ips and all(is_cloudflare_anycast_ipv4(ip) for ip in ips):
            eprint(f"[DNS] 检测到 Cloudflare 橙云 Anycast 解析生效: {domain} -> {ips}")
            return True
        time.sleep(6)
    return False


def sync_ip_if_needed() -> Tuple[bool, str]:
    if not os.path.exists(DNS_SECRET_FILE):
        return False, "未找到 DNS 凭据文件，跳过动态 IP 同步。"
    with open(DNS_SECRET_FILE, "r", encoding="utf-8") as f:
        st = json.load(f)
    cur_ip = detect_public_ipv4()
    domain = str(st.get("domain", ""))
    provider = str(st.get("provider", "manual"))
    live_ips = doh_resolve(domain, "A") if domain else []
    cf_anycast_active = bool(live_ips) and all(is_cloudflare_anycast_ipv4(ip) for ip in live_ips)

    if cur_ip in live_ips and st.get("ipv4") == cur_ip:
        return True, f"公网 IP 与 DNS 解析一致 ({domain} -> {cur_ip})。"

    if cf_anycast_active and st.get("ipv4") == cur_ip:
        return True, f"Cloudflare 橙云 CDN 代理生效中，源站公网 IP 未变更 ({domain} -> 源站 {cur_ip})。"

    if provider == "namesilo":
        namesilo_upsert_a_record(str(st["namesilo_key"]), str(st["root_domain"]), str(st.get("subhost", "")), cur_ip)
    elif provider == "desec":
        desec_upsert_a_record(str(st["desec_token"]), domain, cur_ip)
    elif provider == "cloudflare":
        if st.get("cf_mode") == "cf_cli" and has_cf_cli():
            zname = str(st.get("zone_name") or infer_root_zone(domain))
            _, kept_proxy = cf_cli_upsert_a_record(zname, domain, cur_ip, proxied=None)
        elif st.get("cf_token") and st.get("zone_id"):
            _, kept_proxy = cf_upsert_a_record(str(st["cf_token"]), str(st["zone_id"]), domain, cur_ip, proxied=None)
        else:
            return False, f"检测到公网 IP 变更 ({cur_ip})，但未找到可用 Cloudflare `cf` CLI 会话或 API Token。"
        st["ipv4"] = cur_ip
        save_dns_secret(st)
        mode_note = "保留橙云 CDN 代理" if kept_proxy else "直连模式"
        return True, f"已自动将 {domain} 的源站 A 记录同步至新公网 IP: {cur_ip} ({mode_note})"
    else:
        if cf_anycast_active:
            return False, (
                f"检测到本机公网 IP 已变更为 {cur_ip} (当前走 Cloudflare 橙云代理)，"
                f"请在本地用 `cf dns records list --zone {infer_root_zone(domain)} --name {domain}` 更新源站 IP。"
            )
        return False, f"检测到公网 IP 变更 ({cur_ip})，但当前为预解析模式，请更新 {domain} 的 A 记录。"

    st["ipv4"] = cur_ip
    save_dns_secret(st)
    return True, f"已自动将 {domain} 的 A 记录同步至新公网 IP: {cur_ip}"


def run_interactive_wizard(choice_override: Optional[str] = None) -> Dict[str, object]:
    ipv4 = detect_public_ipv4()
    if not choice_override:
        cf_hint = "检测到本机 `cf` CLI 已安装，免粘贴 Token" if has_cf_cli() else "支持官方 `cf` CLI 或粘贴 API Token"
        eprint("\n========================================================")
        eprint(f"  本机公网 IPv4: {ipv4}")
        eprint("  请选择真站伪装域名配置方式 (严禁无域名裸奔，彻底杜绝秒封 IP):")
        eprint("  1) [强烈推荐] NameSilo 独立域名 ($1/年 支付宝扫码，用优惠码 NSCHINA 立减 $1)")
        eprint("  2) [零元体验] deSEC 免费域名 (0 元免绑卡，输入邮箱点激活信全自动配置)")
        eprint(f"  3) [已有 Cloudflare] 自动写解析 ({cf_hint})")
        eprint("  4) [桌面 AI / 已解析] 本地已用 `cf` CLI 或域名面板将 A 记录指向本机 IP")
        eprint("========================================================")
        choice = input("请输入选项 [1-4，回车默认 1]: ").strip() or "1"
    else:
        choice = choice_override

    if choice == "1":
        return interactive_namesilo(ipv4)
    if choice == "2":
        return interactive_desec(ipv4)
    if choice == "3":
        return interactive_cloudflare(ipv4)
    if choice == "4":
        return interactive_manual(ipv4)
    raise RuntimeError(f"未知选项: {choice}")


def main() -> int:
    parser = argparse.ArgumentParser(description="V2Ray Mode 4 Domain & DNS Wizard")
    sub = parser.add_subparsers(dest="cmd")

    p_wiz = sub.add_parser("wizard", help="Interactive or non-interactive domain setup wizard")
    p_wiz.add_argument("--choice", choices=["1", "2", "3", "4"], default=None)
    p_wiz.add_argument("--domain", default="", help="Non-interactive target FQDN (pre-pointed via local `cf` CLI or managed)")
    p_wiz.add_argument("--cf-cli", action="store_true", help="Use local authenticated Cloudflare `cf` CLI to upsert DNS")
    p_wiz.add_argument("--cf-token", default="", help="Use Cloudflare API token non-interactively to upsert DNS")
    p_wiz.add_argument("--proxied", action="store_true", help="Enable Cloudflare Orange Cloud + SSL Full (Strict) + WebSockets")
    p_wiz.add_argument("--out-env", default="", help="Write shell-safe env summary file")

    sub.add_parser("sync-ip", help="Check public IPv4 and auto-update DNS A record if changed")
    sub.add_parser("public-ip", help="Print detected public IPv4")

    args = parser.parse_args()
    try:
        if args.cmd == "public-ip":
            print(detect_public_ipv4())
            return 0
        if args.cmd == "sync-ip":
            ok, msg = sync_ip_if_needed()
            print(msg)
            return 0 if ok else 1

        if getattr(args, "domain", "").strip():
            ipv4 = detect_public_ipv4()
            state = noninteractive_domain_setup(
                ipv4=ipv4,
                domain=args.domain.strip(),
                use_cf_cli=bool(getattr(args, "cf_cli", False)),
                cf_token=str(getattr(args, "cf_token", "")).strip(),
                proxied=bool(getattr(args, "proxied", False)),
            )
        else:
            state = run_interactive_wizard(getattr(args, "choice", None))
        if getattr(args, "out_env", ""):
            lines = [
                f"DOMAIN='{state['domain']}'",
                f"PUBLIC_IPV4='{state['ipv4']}'",
                f"DNS_PROVIDER='{state['provider']}'",
                f"ACME_MODE='{state['acme_mode']}'",
                f"ACME_DNS_PLUGIN='{state.get('acme_dns_plugin', '')}'",
            ]
            for k, v in (state.get("acme_env") or {}).items():
                safe_v = str(v).replace("'", "'\"'\"'")
                lines.append(f"export {k}='{safe_v}'")
            fd = os.open(args.out_env, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                f.write("\n".join(lines) + "\n")
        else:
            print(json.dumps({"domain": state["domain"], "provider": state["provider"], "ipv4": state["ipv4"]}))
        return 0
    except KeyboardInterrupt:
        eprint("\n已取消操作。")
        return 130
    except Exception as exc:
        eprint(f"\n[错误] {exc}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
