#!/usr/bin/env python3
"""Read-only public transport audit for PPPMTL. Anonymous DNS + GET/HEAD only."""
from __future__ import annotations

import json
import socket
import ssl
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener

HOSTS = ("pppmtl.com", "www.pppmtl.com")
DNS_TYPES = {"A": 1, "AAAA": 28, "CNAME": 5, "NS": 2, "MX": 15, "CAA": 257, "SOA": 6, "DS": 43, "DNSKEY": 48}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


OPENER = build_opener(NoRedirect())
UA = "PPPMTL-readonly-transport-audit/1.0"


def emit(kind: str, **values) -> None:
    print(json.dumps({"kind": kind, **values}, ensure_ascii=False, sort_keys=True), flush=True)


def dns_query(name: str, record: str) -> None:
    params = urlencode({"name": name, "type": DNS_TYPES[record], "do": "true"})
    request = Request(
        "https://dns.google/resolve?" + params,
        headers={"Accept": "application/dns-json", "User-Agent": UA},
        method="GET",
    )
    try:
        with OPENER.open(request, timeout=15) as response:
            payload = json.loads(response.read(1_000_000))
        answers = payload.get("Answer", [])
        emit(
            "dns",
            name=name,
            type=record,
            status=payload.get("Status"),
            authenticated_data=payload.get("AD"),
            recursion_available=payload.get("RA"),
            answers=[{"name": a.get("name"), "type": a.get("type"), "ttl": a.get("TTL"), "data": a.get("data")} for a in answers],
            authority=payload.get("Authority", []),
        )
    except HTTPError as exc:
        emit("dns_error", name=name, type=record, status=exc.code, reason=str(exc.reason))
    except (URLError, TimeoutError, OSError, ValueError, json.JSONDecodeError) as exc:
        emit("dns_error", name=name, type=record, error=f"{type(exc).__name__}: {exc}")


def local_dns(name: str) -> None:
    try:
        records = sorted({entry[4][0] for entry in socket.getaddrinfo(name, 443, type=socket.SOCK_STREAM)})
        emit("resolver", name=name, addresses=records)
    except OSError as exc:
        emit("resolver_error", name=name, error=f"{type(exc).__name__}: {exc}")


def flatten_name(name_parts) -> str:
    return ", ".join("=".join(part) for group in name_parts for part in group)


def tls_probe(host: str) -> None:
    context = ssl.create_default_context()
    try:
        with socket.create_connection((host, 443), timeout=15) as raw:
            with context.wrap_socket(raw, server_hostname=host) as tls:
                cert = tls.getpeercert()
                not_after = cert.get("notAfter")
                days_left = None
                if not_after:
                    expiry = datetime.fromtimestamp(ssl.cert_time_to_seconds(not_after), timezone.utc)
                    days_left = (expiry - datetime.now(timezone.utc)).total_seconds() / 86400
                san = [value for kind, value in cert.get("subjectAltName", []) if kind == "DNS"]
                emit(
                    "tls",
                    host=host,
                    verified=True,
                    tls_version=tls.version(),
                    cipher=tls.cipher(),
                    subject=flatten_name(cert.get("subject", ())),
                    issuer=flatten_name(cert.get("issuer", ())),
                    not_before=cert.get("notBefore"),
                    not_after=not_after,
                    days_until_expiry=round(days_left, 2) if days_left is not None else None,
                    subject_alt_names=san,
                    hostname_listed=(host in san or any(pattern.startswith("*.") and host.endswith(pattern[1:]) and host.count(".") == pattern.count(".") for pattern in san)),
                )
    except (OSError, ssl.SSLError, TimeoutError) as exc:
        emit("tls_error", host=host, verified=False, error=f"{type(exc).__name__}: {exc}")


def http_probe(url: str, method: str, read_body: bool = False) -> None:
    request = Request(url, headers={"User-Agent": UA, "Accept": "*/*"}, method=method)
    try:
        with OPENER.open(request, timeout=20) as response:
            headers = response.headers
            body = response.read(2_000_000) if read_body else b""
            emit(
                "http",
                url=url,
                method=method,
                status=response.status,
                final_url=response.geturl(),
                location=headers.get("Location"),
                content_type=headers.get("Content-Type"),
                content_length=headers.get("Content-Length"),
                cache_control=headers.get("Cache-Control"),
                strict_transport_security=headers.get("Strict-Transport-Security"),
                x_content_type_options=headers.get("X-Content-Type-Options"),
                body_bytes=len(body),
                body_preview=body[:1200].decode("utf-8", errors="replace") if read_body else None,
            )
    except HTTPError as exc:
        headers = exc.headers
        body = exc.read(2_000_000) if read_body else b""
        emit(
            "http",
            url=url,
            method=method,
            status=exc.code,
            final_url=url,
            location=headers.get("Location") if headers else None,
            content_type=headers.get("Content-Type") if headers else None,
            content_length=headers.get("Content-Length") if headers else None,
            cache_control=headers.get("Cache-Control") if headers else None,
            strict_transport_security=headers.get("Strict-Transport-Security") if headers else None,
            x_content_type_options=headers.get("X-Content-Type-Options") if headers else None,
            body_bytes=len(body),
            body_preview=body[:1200].decode("utf-8", errors="replace") if read_body else None,
        )
    except (URLError, TimeoutError, OSError) as exc:
        emit("http_error", url=url, method=method, error=f"{type(exc).__name__}: {exc}")


def main() -> None:
    emit("start", utc=datetime.now(timezone.utc).isoformat(), scope="anonymous_public_only")
    for host in HOSTS:
        local_dns(host)
        for record in ("A", "AAAA", "CNAME"):
            dns_query(host, record)
        tls_probe(host)
        http_probe(f"http://{host}/", "HEAD")
        http_probe(f"https://{host}/", "HEAD")
        http_probe(f"https://{host}/healthz", "GET", read_body=True)
        http_probe(f"https://{host}/robots.txt", "GET", read_body=True)
        http_probe(f"https://{host}/sitemap.xml", "GET", read_body=True)
    for record in ("NS", "SOA", "MX", "CAA", "DS", "DNSKEY"):
        dns_query("pppmtl.com", record)
    emit("complete", utc=datetime.now(timezone.utc).isoformat())


if __name__ == "__main__":
    main()
