# PPP — successor finalization checkpoint
Date: 2026-12-13 23:25 HNE
Scope: PPP Pizzeria / pppmtl.com only. Documentation checkpoint; no application source changes.

## Source-of-truth re-read
- Repository: https://github.com/takatakca/pppmtl
- Current main verified through GitHub API: `7cc84e276b8323e09517a9ecbb91cae1c931620d`.
- Read `AGENTS.md`, top of `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md`.
- Latest Drive technical journal read: [PPPMTL — Relève technique menu, Clover, CI et déploiement](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit), including its latest 23:23 HNE point-of-decision addendum.
- Canonical release candidate remains PR #92. PR #93 is a duplicate and closed/unmerged; do not resume it.

## Candidate state — accepted in isolation, not released
- PR #92: OPEN / DRAFT / UNMERGED; branch `candidate/ppp-catalog-location-20261213`.
- Exact candidate SHA: `5c3206dbd1df72c3c75a0d4749d833c7f88d71be`.
- Single parent: main `7cc84e276b8323e09517a9ecbb91cae1c931620d`; tree `bafe436f6b434ab9b92117234d233052aae228f4`.
- Recursive comparison verified 13/13 application source blobs exactly from #88 (7) + #91 (6), no overlap and no unrelated application delta.
- Exact-head CI run [49210343693](https://github.com/takatakca/pppmtl/actions/runs/49210343693): completed SUCCESS 2/2; 347 general Vitest tests + 34 ephemeral PostgreSQL tests, plus Node suites.
- Combined acceptance job [151389050655](https://github.com/takatakca/pppmtl/actions/runs/49210563619/job/151389050655): SUCCESS on the exact local candidate; loopback-only; browser 78/78 (24 item, 36 location, 18 cross-location); 108/108 location-label checks; combined catalogue checks 4/4; candidate vs snapshot and both public Clover captures 173/173.
- PR #92 reviews list is empty. The latest Drive note and PR conversation contain no explicit approval to publish this exact SHA.

## Production — reachable, but behind and not certified
- Read-only public probe [49210563517 / job 151389049222](https://github.com/takatakca/pppmtl/actions/runs/49210563517/job/151389049222) captured both apex and www.
- All 16/16 GET requests returned HTTP 200 across the two hosts.
- Both hosts served `ae555f102112fd0a69e0fa07660c889e158552e5`, not current main `7cc84e276b8323e09517a9ecbb91cae1c931620d` and not candidate `5c3206d`.
- Live catalogue: Clover 195 items / 18 categories / 226 groups; expected mapped offers 173; mobile 174 / 17 categories; exact parity 173/174. The only detected mismatch is `service-traiteur-noel`: absent from public Clover but still offered in mobile. The audit job failed on this expected parity assertion, not on HTTP availability.
- Direct web-reader access to `/healthz` was unavailable; the GitHub Actions GET-only job is the evidence source.
- A rerun attempt was refused with HTTP 403 because GitHub reported the workflow run as already running. No second run or production action was triggered.
- No Coolify tool/native operator context is available in this session. The required redacted active image/revision/SHA/readiness/volume/backup/rollback snapshot for resource `r13hz1mmbi4eeoc6ssxbvxnv` was not supplied.

## Competitor check — Pizza Pizza
Official App Store / Google Play / website materials were checked:
- App Store: https://apps.apple.com/ca/app/pizza-pizza/id425026119
- Google Play: https://play.google.com/store/apps/details?id=com.pizzapizza.production
- Website: https://www.pizzapizza.ca/
Published capabilities include postal-code restaurant selection, saved profile/addresses, repeat-last-order, future pickup/delivery orders, delivery-time tracking, restaurant map/hours, online payment and pizza customization. Local business lookup returned Pizza Pizza at 6669 Rue Jean-Talon E (Saint-Léonard) and 5504 Rue Sherbrooke O (NDG).
PPP reinforcement: keep location-aware routing, location-specific marketplace links, and unavailable-item/cart parity as first priority (already covered by #92). Repeat orders, saved addresses and tracking should wait until durable identity/order/event persistence is production-certified. No feature was added solely to imitate the competitor.

## P0 security observation — path metadata only
The GitHub repository is public. A recursive tree-only check found confidential-looking business document paths under `QUADRO-HOLDINGS` (email-message and supplier-invoice files). No file contents were opened. No repository visibility change, file deletion, history rewrite or credential rotation was performed. This requires a separate owner/security decision and review; do not silently purge or rewrite history.

## Production operational gates — 0/6
1. Production PostgreSQL migrations, runtime role/RLS and backup/authorized restore proof.
2. Durable real Clover order/payment and reconciliation.
3. Production signed webhook/HMAC, idempotency and restart/replay evidence.
4. Authorized refund/reconciliation evidence (no real refund in this mandate).
5. Kitchen worker/outbox/printer exactly-once and recovery evidence.
6. Existing redacted SMTP receipt delivery evidence (no email may be sent in this task).

## Actions in this session
- No application code changed.
- No PR merged; no deployment, restart or fallback deployment.
- No order, checkout, payment, refund, merchant write, email, external customer communication, purchase, secret/DNS change or reset.
- Competitor findings recorded; production and security blockers remain explicit.

## Exact next steps
1. Matt/owner: provide explicit release approval for exact candidate SHA `5c3206d` (or decline/modify scope).
2. Coolify operator: provide a redacted, read-only snapshot of active image/revision/SHA, container readiness, volumes, backup and rollback for `r13hz1mmbi4eeoc6ssxbvxnv`. No restart/deploy is needed to provide this.
3. After both prerequisites, perform only the authorized reversible release path; then verify exact served SHA on apex and www, repeat production catalogue parity (173/173), run authorized live browser checks, and obtain all six operational proofs.
4. Owner/security lead: decide repository restriction/classification and conduct the confidential-document exposure response separately. No history rewrite or visibility change without authorization.

**Verdict: PPP is NOT 100% LIVE.** The isolated candidate is accepted; production remains on the older SHA, catalogue parity is 173/174, and operational certification is 0/6.
