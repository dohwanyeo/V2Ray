# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `v1.1.x` | Yes |
| `< v1.1.0` | Upgrade to latest release |

## Built-In Security Architecture

1. **Loopback Isolation**: The V2Ray process binds exclusively to `127.0.0.1` on a randomized high port and is never exposed directly to public interfaces.
2. **Bare-IP Certificate Protection**: Default Nginx TLS server blocks enforce `ssl_reject_handshake on` (or invalid self-discard fallback on legacy Nginx `< 1.19.4`) so raw IPv4 port scans leak zero SNI or certificate metadata.
3. **Local Credential Protection**: Runtime state, TLS private keys, and optional API tokens under `/etc/v2ray-mode4/` are created with strict `0700` directory and `0600` file permissions.
4. **Mandatory Diagnostic Redaction**: `v2ray-ctl chat` strips UUIDs, tokens, and credentials locally before transmitting any diagnostic snapshot over HTTPS, restricts operations to a deterministic read-only + `v2ray-ctl fix` allowlist, and requires a fresh `11/11` health verification pass after any repair.

## Reporting a Vulnerability

Please report security issues via [GitHub Issues](https://github.com/dohwanyeo/V2Ray/issues) without posting live server IP addresses, private keys, UUIDs, or active API tokens.
