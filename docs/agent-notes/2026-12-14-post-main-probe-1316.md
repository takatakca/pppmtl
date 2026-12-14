# PPPMTL — exact main recheck after Coolify diagnostic push

Date: 14 December 2026, 08:16 HNE (UTC 13:16)
Audit branch: audit/ppp-live-hydrated-browser-20261214
Purpose: run the existing anonymous DNS/TLS, health SHA, mobile catalog and hydrated UI checks against the *current* main branch after the additional safe configuration-diagnostic workflow was merged.

Current main at branch update: 82214f34a0491590fec4139082927f15d5aa9605.
Previous app release merge: e3681d5881a2e3fa691f45988eda38ff341c79b9.
Previous exact production runtime from post-merge probe: ae555f102112fd0a69e0fa07660c889e158552e5.
Previous exact post-merge audit: run 49291803262, expected e368 but served ae555f on both hosts and Noel remained orderable at $434.88.

This branch update contains no app source, secret, domain, DNS, merchant, order or payment change. It only triggers the existing read-only Playwright and transport audit on the latest public main SHA. The transport script resolves main dynamically at run time and requires exact /healthz SHA plus absence of stale mobile catalogue IDs. Playwright exercises only anonymous public GET/HEAD and local browser interaction; no add/checkout click, POST, mutation or credentials.

Expected evidence on completion:
- resolved main SHA 82214f34a0491590fec4139082927f15d5aa9605;
- exact /healthz commit on apex and www;
- no stale mobile catalog IDs clean-water, cheesecake-chocolat-chips, service-traiteur-noel;
- live hydrated browser 48/48, with 7UP positive control;
- DNS A/AAAA/CNAME/NS/SOA/MX/CAA/DS/DNSKEY; TLS chain/SAN/validity; redirects, robots.txt and sitemap.xml.

Do not claim production release from branch CI, a healthy 200 alone, or the prior local candidate QA. A stale SHA, any stale catalogue ID or any live Add control is a NO-GO.
