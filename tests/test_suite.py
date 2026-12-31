#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Automated unit test suite for V2Ray Mode 4 installer & control plane."""

import base64
import datetime
import json
import os
import shutil
import sys
import time
import tempfile
import unittest

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS_DIR = os.path.join(REPO_ROOT, "scripts")
sys.path.insert(0, SCRIPTS_DIR)

import domain_wizard as dw  # noqa: E402
import v2ray_ctl as vc      # noqa: E402


class TestDomainWizard(unittest.TestCase):
    def test_parse_namesilo_domains_xml(self) -> None:
        sample = """<?xml version="1.0"?>
        <namesilo>
          <request><operation>listDomains</operation></request>
          <reply>
            <code>300</code>
            <detail>success</detail>
            <domains>
              <domain>Example.TOP</domain>
              <domain>archive-test.sbs</domain>
            </domains>
          </reply>
        </namesilo>"""
        code, detail, doms = dw.parse_namesilo_domains_xml(sample)
        self.assertEqual(code, 300)
        self.assertEqual(detail, "success")
        self.assertEqual(doms, ["example.top", "archive-test.sbs"])

    def test_parse_namesilo_records_xml(self) -> None:
        sample = """<?xml version="1.0"?>
        <namesilo>
          <reply>
            <code>300</code>
            <detail>success</detail>
            <resource_record>
              <record_id>rec1</record_id>
              <type>A</type>
              <host>example.top</host>
              <value>162.210.196.167</value>
              <ttl>7207</ttl>
            </resource_record>
            <resource_record>
              <record_id>rec2</record_id>
              <type>CNAME</type>
              <host>www.example.top</host>
              <value>parking.namesilo.com</value>
              <ttl>7207</ttl>
            </resource_record>
          </reply>
        </namesilo>"""
        code, _, recs = dw.parse_namesilo_records_xml(sample)
        self.assertEqual(code, 300)
        self.assertEqual(len(recs), 2)
        self.assertEqual(recs[0]["record_id"], "rec1")
        self.assertEqual(recs[0]["type"], "A")
        self.assertEqual(recs[1]["type"], "CNAME")

    def test_academic_dedyn_generator(self) -> None:
        dom = dw.generate_academic_dedyn_name()
        self.assertTrue(dom.endswith(".dedyn.io"))
        self.assertNotIn("v2ray", dom)
        self.assertNotIn("vpn", dom)
        pwd = dw.generate_strong_password()
        self.assertEqual(len(pwd), 22)

    def test_cloudflare_anycast_and_root_zone(self) -> None:
        self.assertTrue(dw.is_cloudflare_anycast_ipv4("104.21.32.10"))
        self.assertTrue(dw.is_cloudflare_anycast_ipv4("172.67.150.5"))
        self.assertFalse(dw.is_cloudflare_anycast_ipv4("203.0.113.88"))
        self.assertFalse(dw.is_cloudflare_anycast_ipv4("not-an-ip"))
        self.assertEqual(dw.infer_root_zone("docs.example.com"), "example.com")
        self.assertEqual(dw.infer_root_zone("archive.lab.co.uk"), "lab.co.uk")
        self.assertEqual(dw.infer_root_zone("example.top"), "example.top")


class TestV2RayController(unittest.TestCase):
    def setUp(self) -> None:
        self.sample_state = {
            "domain": "docs.example.top",
            "external_port": 443,
            "internal_port": 31415,
            "uuid": "123e4567-e89b-12d3-a456-426614174000",
            "ws_path": "/papers/sync-a1b2c3d4e5",
            "proxy_url": "https://arxiv.org/",
            "cert_path": "/etc/v2ray-mode4/certs/fullchain.pem",
            "key_path": "/etc/v2ray-mode4/certs/privkey.pem",
        }

    def test_v2ray_v5_config(self) -> None:
        cfg = vc.build_v2ray_config(self.sample_state)
        inb = cfg["inbounds"][0]
        self.assertEqual(inb["listen"], "127.0.0.1")
        self.assertEqual(inb["port"], 31415)
        self.assertEqual(inb["protocol"], "vmess")
        self.assertEqual(inb["settings"]["clients"][0]["alterId"], 0)
        self.assertEqual(inb["streamSettings"]["wsSettings"]["path"], "/papers/sync-a1b2c3d4e5")

    def test_nginx_config_versions(self) -> None:
        # Nginx 1.26.0 -> ssl_reject_handshake on + http2 on
        ng26 = vc.build_nginx_config(self.sample_state, (1, 26, 0))
        self.assertIn("ssl_reject_handshake on;", ng26)
        self.assertIn("http2 on;", ng26)
        self.assertIn('if ($http_upgrade != "websocket")', ng26)
        self.assertIn("proxy_ssl_server_name on;", ng26)
        self.assertIn('sub_filter "arxiv.org" "docs.example.top";', ng26)

        # Nginx 1.22.1 -> ssl_reject_handshake on + listen 443 ssl http2
        ng22 = vc.build_nginx_config(self.sample_state, (1, 22, 1))
        self.assertIn("ssl_reject_handshake on;", ng22)
        self.assertIn("listen 443 ssl http2;", ng22)

        # Nginx 1.18.0 -> dummy cert fallback + return 444
        ng18 = vc.build_nginx_config(
            self.sample_state,
            (1, 18, 0),
            dummy_paths=("/tmp/dummy.crt", "/tmp/dummy.key"),
        )
        self.assertNotIn("ssl_reject_handshake", ng18)
        self.assertIn("ssl_certificate /tmp/dummy.crt;", ng18)
        self.assertIn("return 444;", ng18)

    def test_legacy_client_compat(self) -> None:
        st = dict(self.sample_state, legacy_client_compat=True)
        ng = vc.build_nginx_config(st, (1, 24, 0), dummy_paths=("/tmp/dummy.crt", "/tmp/dummy.key"))
        self.assertNotIn("ssl_reject_handshake", ng)
        self.assertIn("ssl_certificate /tmp/dummy.crt;", ng)
        self.assertIn("return 444;", ng)
        for off in ({}, {"legacy_client_compat": False}, {"legacy_client_compat": "false"}):
            self.assertIn("ssl_reject_handshake on;", vc.build_nginx_config(dict(self.sample_state, **off), (1, 24, 0)))

    def test_legacy_dropin_sync(self) -> None:
        calls = []
        old_path, old_run = vc.LEGACY_DROPIN_PATH, vc.run_cmd
        with tempfile.TemporaryDirectory() as tmp:
            vc.LEGACY_DROPIN_PATH = os.path.join(tmp, "v2ray.service.d", "20-legacy-client.conf")
            vc.run_cmd = lambda cmd, timeout=20: (calls.append(cmd), (0, "", ""))[1]
            try:
                vc.sync_legacy_dropin(False)
                self.assertEqual(calls, [])
                vc.sync_legacy_dropin(True)
                with open(vc.LEGACY_DROPIN_PATH, "r", encoding="utf-8") as f:
                    body = f.read()
                self.assertIn('Environment="V2RAY_VMESS_AEAD_FORCED=false"', body)
                vc.sync_legacy_dropin(True)
                self.assertEqual(len(calls), 1)
                vc.sync_legacy_dropin(False)
                self.assertFalse(os.path.exists(vc.LEGACY_DROPIN_PATH))
                self.assertEqual(len(calls), 2)
            finally:
                vc.LEGACY_DROPIN_PATH, vc.run_cmd = old_path, old_run

    def test_camouflage_upstream_must_be_reachable(self) -> None:
        old = vc.upstream_reachable
        try:
            vc.upstream_reachable = lambda url: url == "https://planetmath.org/"
            for _ in range(20):
                self.assertEqual(vc.pick_camouflage_upstream(), "https://planetmath.org/")
            vc.upstream_reachable = lambda url: False
            for _ in range(20):
                pick = vc.pick_camouflage_upstream(exclude="https://arxiv.org/")
                self.assertIn(pick, vc.PUBLIC_CAMOUFLAGE_POOL)
                self.assertNotEqual(pick, "https://arxiv.org/")
        finally:
            vc.upstream_reachable = old

    def test_timer_that_never_fires_again_fails_the_check(self) -> None:
        src = open(os.path.join(REPO_ROOT, "scripts", "v2ray_ctl.py"), "r", encoding="utf-8").read()
        self.assertIn('out_tm in ("waiting", "running")', src)
        installer = open(os.path.join(REPO_ROOT, "install.sh"), "r", encoding="utf-8").read()
        self.assertIn("OnCalendar=*:0/15", installer)
        self.assertNotIn("OnUnitActiveSec", installer)

    def test_certificate_for_another_domain_is_rejected(self) -> None:
        old = vc.run_cmd
        exp = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=60)).strftime("%b %d %H:%M:%S %Y GMT")

        def fake(cmd, timeout=20):
            if "-checkhost" in cmd:
                return 0, "Hostname x does " + ("match" if cmd[-1] == "docs.example.top" else "NOT match") + " certificate", ""
            return 0, "notAfter=" + exp, ""

        with tempfile.NamedTemporaryFile() as f:
            vc.run_cmd = fake
            try:
                self.assertTrue(vc.check_cert_days(f.name, "docs.example.top")[0])
                self.assertFalse(vc.check_cert_days(f.name, "other.example.top")[0])
            finally:
                vc.run_cmd = old

    def test_no_ipv6_listeners_without_ipv6(self) -> None:
        for ver in ((1, 18, 0), (1, 24, 0), (1, 26, 0)):
            ng = vc.build_nginx_config(self.sample_state, ver, dummy_paths=("/tmp/dummy.crt", "/tmp/dummy.key"))
            self.assertEqual(ng.count("listen [::]:"), 4)
            slim = vc.drop_ipv6_listeners(ng)
            self.assertNotIn("[::]", slim)
            self.assertEqual(slim.count("listen "), 4)

    def test_log_dir_handed_to_service_user(self) -> None:
        owned = []
        old = vc.V2RAY_LOG_DIR, vc.run_cmd, vc.shutil.chown
        with tempfile.TemporaryDirectory() as tmp:
            vc.V2RAY_LOG_DIR = os.path.join(tmp, "v2ray")
            vc.run_cmd = lambda cmd, timeout=20: (0, "nobody", "")
            vc.shutil.chown = lambda path, user=None, group=None: owned.append((os.path.basename(path), user))
            try:
                vc.ensure_log_dir()
                open(os.path.join(vc.V2RAY_LOG_DIR, "access.log"), "w").close()
                vc.ensure_log_dir()
            finally:
                vc.V2RAY_LOG_DIR, vc.run_cmd, vc.shutil.chown = old
        self.assertEqual(owned, [("v2ray", "nobody"), ("v2ray", "nobody"), ("access.log", "nobody")])

    def test_vmess_uri_direct_ip(self) -> None:
        uri = vc.build_vmess_uri(self.sample_state, "203.0.113.88")
        decoded = json.loads(base64.b64decode(uri[len("vmess://"):]).decode("utf-8"))
        self.assertEqual(decoded["add"], "203.0.113.88")
        for field in ("ps", "host", "sni"):
            self.assertEqual(decoded[field], "docs.example.top")

    def test_client_json_layouts(self) -> None:
        classic = json.loads(vc.build_client_json(self.sample_state, "203.0.113.88"))["outbounds"][0]
        flat = json.loads(vc.build_client_json(self.sample_state, "203.0.113.88", flat=True))["outbounds"][0]
        server = classic["settings"]["vnext"][0]
        self.assertEqual((server["address"], server["port"]), ("203.0.113.88", 443))
        self.assertEqual(server["users"][0]["id"], self.sample_state["uuid"])
        # Xray 26.12.22 stops at startup when it sees vnext, even next to the flat fields
        self.assertNotIn("vnext", flat["settings"])
        self.assertEqual((flat["settings"]["address"], flat["settings"]["port"], flat["settings"]["id"]),
                         ("203.0.113.88", 443, self.sample_state["uuid"]))
        self.assertEqual(classic["streamSettings"]["wsSettings"]["headers"]["Host"], "docs.example.top")
        self.assertEqual(flat["streamSettings"]["wsSettings"]["host"], "docs.example.top")
        for ob in (classic, flat):
            self.assertEqual(ob["streamSettings"]["tlsSettings"]["serverName"], "docs.example.top")
            self.assertEqual(ob["streamSettings"]["wsSettings"]["path"], self.sample_state["ws_path"])
        by_domain = json.loads(vc.build_client_json(self.sample_state))["outbounds"][0]
        self.assertEqual(by_domain["settings"]["vnext"][0]["address"], "docs.example.top")

    def test_vmess_uri_roundtrip(self) -> None:
        uri = vc.build_vmess_uri(self.sample_state)
        self.assertTrue(uri.startswith("vmess://"))
        decoded = json.loads(base64.b64decode(uri[len("vmess://"):]).decode("utf-8"))
        self.assertEqual(decoded["add"], "docs.example.top")
        self.assertEqual(decoded["ps"], "docs.example.top")
        self.assertEqual(decoded["port"], "443")
        self.assertEqual(decoded["aid"], "0")
        self.assertEqual(decoded["net"], "ws")
        self.assertEqual(decoded["tls"], "tls")
        self.assertEqual(decoded["path"], "/papers/sync-a1b2c3d4e5")

    def test_secret_redaction_gate(self) -> None:
        raw = (
            "Key is sk_morse_AbCdEfGhIjKlMnOpQrStUv123456 and "
            "uuid 123e4567-e89b-12d3-a456-426614174000 and custom_secret_xyz98765"
        )
        cleaned = vc.redact_secrets(raw, ["custom_secret_xyz98765"])
        self.assertNotIn("AbCdEfGhIjKlMnOpQrStUv123456", cleaned)
        self.assertNotIn("123e4567-e89b-12d3-a456-426614174000", cleaned)
        self.assertNotIn("custom_secret_xyz98765", cleaned)
        self.assertIn("sk_morse_[REDACTED]", cleaned)
        self.assertIn("[UUID_REDACTED]", cleaned)

    def test_builtin_kb_search(self) -> None:
        ans = vc.search_builtin_kb("手机时间不同步 AEAD 连不上")
        self.assertIn("60 秒", ans)
        ans_blocked = vc.search_builtin_kb("怀疑 IP 被封 443 超时")
        self.assertIn("Cloudflare", ans_blocked)
        self.assertIn("cf", ans_blocked)
        self.assertIn("v2ray-ctl compat on", vc.search_builtin_kb("梅林路由器插件连不上"))

    def test_cf_cli_rescue_bundle(self) -> None:
        bundle = vc.build_cf_cli_rescue_bundle("docs.example.com", "203.0.113.88")
        self.assertEqual(bundle["zone"], "example.com")
        self.assertEqual(bundle["domain"], "docs.example.com")
        joined = "\n".join(bundle["commands_enable_cdn"])
        self.assertIn("cf dns records list --zone example.com --name docs.example.com --type A", joined)
        self.assertIn("cf dns records edit", joined)
        self.assertIn("cf zones settings edit ssl --zone example.com", joined)
        self.assertIn("cf zones settings edit websockets --zone example.com", joined)


    def test_failure_hook_non_tty_zero_network(self) -> None:
        sent = []
        with tempfile.NamedTemporaryFile("w+", encoding="utf-8", delete=False) as tf:
            tf.write("y\n")
            fake_tty = tf.name
        try:
            # 1) Non-TTY stdin -> 0 calls even if fake tty answers 'y'
            self.assertFalse(
                vc.maybe_prompt_and_send_failure_report(
                    "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", "port 443 failed",
                    tty_path=fake_tty, stdin_isatty=False, stdout_isatty=True,
                    http_sender=lambda u, b: sent.append((u, b)),
                )
            )
            # 2) Non-TTY stdout -> 0 calls
            self.assertFalse(
                vc.maybe_prompt_and_send_failure_report(
                    "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", "port 443 failed",
                    tty_path=fake_tty, stdin_isatty=True, stdout_isatty=False,
                    http_sender=lambda u, b: sent.append((u, b)),
                )
            )
            # 3) --no-report & V2RAY_NO_REPORT=1 -> 0 calls
            self.assertFalse(
                vc.maybe_prompt_and_send_failure_report(
                    "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", "port 443 failed",
                    no_report=True, tty_path=fake_tty, stdin_isatty=True, stdout_isatty=True,
                    http_sender=lambda u, b: sent.append((u, b)),
                )
            )
            old_env = os.environ.get("V2RAY_NO_REPORT")
            os.environ["V2RAY_NO_REPORT"] = "1"
            try:
                self.assertFalse(
                    vc.maybe_prompt_and_send_failure_report(
                        "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", "port 443 failed",
                        tty_path=fake_tty, stdin_isatty=True, stdout_isatty=True,
                        http_sender=lambda u, b: sent.append((u, b)),
                    )
                )
            finally:
                if old_env is None:
                    os.environ.pop("V2RAY_NO_REPORT", None)
                else:
                    os.environ["V2RAY_NO_REPORT"] = old_env
            self.assertEqual(sent, [])
        finally:
            os.unlink(fake_tty)

    def test_failure_hook_sanitization_zero_leak(self) -> None:
        dirty = (
            "Failed on 198.51.100.88 and 2001:db8:85a3::1 host node1.secret-domain.org "
            "uuid 550e8400-e29b-41d4-a716-446655440000 vmess://eyJhZGQiOiIxLjEuMS4xIn0= "
            "vless://abc@1.1.1.1:443 ss://abcd@1.2.3.4:8388 trojan://pw@a.com:443 "
            "Bearer eyJhbGciOiJSUzI1NiJ9 sk_test_SecretKey123456 https://sub.secret.net/api"
        )
        sent = []

        # Default Enter (N) -> prints JSON first, sends ZERO requests
        with tempfile.NamedTemporaryFile("w+", encoding="utf-8", delete=False) as tf_n:
            tf_n.write("\n")
            tty_n = tf_n.name
        try:
            res_n = vc.maybe_prompt_and_send_failure_report(
                "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", dirty,
                tty_path=tty_n, stdin_isatty=True, stdout_isatty=True,
                http_sender=lambda u, b: sent.append((u, b)),
            )
            self.assertFalse(res_n)
            self.assertEqual(sent, [])
            printed_n = open(tty_n, "r", encoding="utf-8").read()
            self.assertIn('"schema_version": "1.0"', printed_n)
        finally:
            os.unlink(tty_n)

        # Explicit 'y' -> sends exact 8-field sanitized JSON with ZERO sensitive tokens
        with tempfile.NamedTemporaryFile("w+", encoding="utf-8", delete=False) as tf_y:
            tf_y.write("y\n")
            tty_y = tf_y.name
        try:
            res_y = vc.maybe_prompt_and_send_failure_report(
                "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", dirty,
                tty_path=tty_y, stdin_isatty=True, stdout_isatty=True,
                http_sender=lambda u, b: sent.append((u, b)),
            )
            self.assertTrue(res_y)
            self.assertEqual(len(sent), 1)
            raw_json = sent[0][1].decode("utf-8")
            obj = json.loads(raw_json)
            self.assertEqual(
                sorted(obj.keys()),
                sorted(["schema_version", "project", "version", "platform_or_distro", "arch", "step_code", "error_class", "error_line_normalized"]),
            )
            for forbidden in (
                "198.51.100.88", "2001:db8", "secret-domain.org", "550e8400-e29b",
                "vmess://", "vless://", "ss://", "trojan://", "Bearer ", "sk_test_", "https://",
            ):
                self.assertNotIn(forbidden, raw_json)
        finally:
            os.unlink(tty_y)


    def test_failure_hook_timeout_and_v2ray_domain_skip(self) -> None:
        sent = []
        # 1) V2RAY_DOMAIN set -> skips immediately without even opening tty_path!
        old_dom = os.environ.get("V2RAY_DOMAIN")
        os.environ["V2RAY_DOMAIN"] = "agent-deploy.example.com"
        try:
            self.assertFalse(
                vc.maybe_prompt_and_send_failure_report(
                    "CERT_ACME_80_FAIL", "DOCTOR_GATE_FAIL", "acme failed",
                    tty_path="/nonexistent/tty/must_not_open",
                    stdin_isatty=True, stdout_isatty=True,
                    http_sender=lambda u, b: sent.append((u, b)),
                )
            )
            self.assertEqual(sent, [])
        finally:
            if old_dom is None:
                os.environ.pop("V2RAY_DOMAIN", None)
            else:
                os.environ["V2RAY_DOMAIN"] = old_dom

        # 2) Read timeout (POSIX FIFO with open writer sending nothing) -> returns False (default N) after timeout with ZERO network calls!
        if hasattr(os, "mkfifo"):
            fifo_dir = tempfile.mkdtemp(prefix="v2ray_fifo_")
            fifo_path = os.path.join(fifo_dir, "tty_in_fifo")
            out_path = os.path.join(fifo_dir, "tty_out_screen")
            os.mkfifo(fifo_path)
            rw_fd = os.open(fifo_path, os.O_RDWR | os.O_NONBLOCK)
            try:
                t_start = time.monotonic()
                res_tmo = vc.maybe_prompt_and_send_failure_report(
                    "EXT_TLS_443_TIMEOUT", "DOCTOR_GATE_FAIL", "timeout test",
                    tty_path=out_path, tty_in_path=fifo_path,
                    stdin_isatty=True, stdout_isatty=True,
                    http_sender=lambda u, b: sent.append((u, b)),
                    timeout_sec=1.1,
                )
                elapsed = time.monotonic() - t_start
                self.assertFalse(res_tmo)
                self.assertEqual(sent, [])
                self.assertGreaterEqual(elapsed, 0.95)
                self.assertLess(elapsed, 4.0)
            finally:
                os.close(rw_fd)
                shutil.rmtree(fifo_dir, ignore_errors=True)


if __name__ == "__main__":
    unittest.main(verbosity=2)
