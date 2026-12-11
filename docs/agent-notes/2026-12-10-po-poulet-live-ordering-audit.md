# Po Poulet Saint-Léonard — live ordering and access audit

**Date:** 2026-12-10 02:45 EST (America/Toronto)  
**Status:** BLOCKED — NOT FINALIZED  
**Scope:** Po Poulet at 5839 rue Jean-Talon E, Saint-Léonard. Read-only audit; no code, listing, order, payment, or customer-facing change.

## Sources and governing rules reviewed

Reviewed the repository instructions and current work-log head; relevant current sections of `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md`; plus `docs/brands.md`, `COMPANY-INFORMATION.md`, `docs/agent-notes/2026-11-14-rapport-yelp-po-poulet.md`, `owner-gates-checklists-2026-10-29.md`, `takatak-dev-unlock-note-2026-10-29.md`, `src/config/brands.ts`, and `src/lib/brand/__tests__/brands.test.ts`.

Repository rules: do not invent business facts; when location facts conflict, stop and ask Matt; do not reactivate/edit a DoorDash store without Matt's decision; do not describe a real restaurant as virtual/ghost/delivery-only; preserve Lovable history; do not claim a feature is live without production evidence.

## GitHub identity and PR reconciliation

- Repository confirmed: `takatakca/pppmtl`, public, default branch `main`; connected GitHub account has admin/push permissions.
- PR #36 is **not** a Po Poulet implementation PR. It is `PPP Express — favorites and repeat orders`, branch `feat/ppp-express-20261207`, head `31862cfecce7826e3205d14517d93f5964e6f54b`, base `main` at `1d368f1499d6cfc79580dfa879ba2acb037a6e18`; OPEN / DRAFT / UNMERGED, mergeable=false.
- PR #38 is a separate PPP/ON2GO domain audit. No open PR titled or scoped to Po Poulet was found.
- No code changes, merges, rebases, deployments, or marketplace writes were made.

## Public live checks

1. `https://popoulet.ca/` currently says the new website is coming soon and links visitors to ON2GO for the menu/order destination. It is not a functioning Po Poulet checkout site at this time.
2. The public ON2GO Po Poulet page identifies **5839 Rue Jean-Talon E, Montréal QC H1S 1M4**. At the time of this audit it displays **9 h–21 h daily** and explicitly says the restaurant is **not yet on delivery apps; visit the counter**. It displays menu information and counter prices, not an active online order/payment flow. ON2GO itself warns that hours, menus and orders must be confirmed with the restaurant.
3. The public ON2GO page displays these counter prices (taxes extra): 3-piece meal $14.99; 4-piece meal $17.99; 9-piece meal $39.99; 15-piece meal $47.99; 6-piece wings/nuggets $13.99; 10-piece wings/nuggets $16.99; chicken burger $9.00; Trio #4 $20.99; Trio #6 $20.99; coleslaw $2.71. These are published listing values, not a verified transaction quote.
4. DoorDash search indexing exposes a page titled “Po Poulet” for store `32501399`, labelled **Virtual Brand**, with a broad PPP-like menu and displayed hours 16:30–02:55. The page could not be opened directly in this audit. A separate previously retrieved DoorDash profile showed 5837 Jean-Talon E, whereas the restaurant's canonical Saint-Léonard address is 5839. This DoorDash result is not accepted as proof that the real Po Poulet kitchen is connected or taking orders.

## Important code/data mismatch — do not silently repair

- `docs/brands.md` and the comment above the `popoulet` brand say Po Poulet is Saint-Léonard only and DoorDash store `27982486` must never appear.
- `src/config/brands.ts` currently defines Po Poulet at Saint-Léonard but also includes a Hochelaga kitchen entry; the test `brands.test.ts` expects `["st-leonard", "hochelaga"]`. This conflicts with the written “Saint-Léonard only” brand rule and needs Matt's explicit ruling before a code edit.
- The `popoulet` configuration lists DoorDash store `34494017` as `live: false`, with a note that it was a former/inactive Hochelaga store to become the Jean-Talon Po Poulet store. The separate `pouletpoulet` configuration associates store `32501399` with “Poulet Express, Active (closed)”. Therefore the indexed DoorDash page `32501399` must not be treated as the approved Po Poulet Saint-Léonard storefront.
- Store `27982486` is explicitly excluded by the repository rule. No DoorDash store was activated or edited.

## Hours conflict — owner confirmation required

The sources disagree:
- Current public ON2GO Po Poulet page: 09:00–21:00.
- Earlier ON2GO published snapshot: 09:00–23:00.
- Company master / Yelp Saint-Léonard record: 11:00–23:00.
- FindOpen (updated 2026-10-26) also shows 11:00–23:00.

The 11:00–23:00 value is the recorded reference for Saint-Léonard, but the current ON2GO page now says 09:00–21:00. No value is certified as the actual current kitchen schedule. Do not change any listing or source value until Matt confirms the opening and closing times for every day.

## Historical platform notes (not a fresh live verification)

The 2026-11-14 Yelp report recorded the Saint-Léonard listing as claimed, with 11:00–23:00 hours and popoulet.ca; profile completion was 91%, with Yelp moderation still pending for changes. The menu had 0 of 198 items entered; Yelp's web business editor did not support per-item menu entry, so the report left this for the owner's Yelp for Business mobile app or an unblocked network. This historical report is not proof of today's public Yelp state.

## Access blockers

- **GitHub:** restored and working; repository read/write permissions verified. This audit is being filed on a documentation-only branch/PR.
- **Google Drive:** still `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`; Library searches for Po Poulet/PPP notes returned no results. Canonical Drive notes could not be read or updated. Administrator must re-enable the Drive connector.
- **Gmail:** connector is not installed/connected (`not_installed`); no email was sent. Connect Gmail before any later closeout email.
- **Merchant/browser access:** no authenticated DoorDash Merchant Portal, Yelp Business, Clover merchant, or isolated live checkout/payment session was available for this audit.

## Completion gates — not yet passed

1. Matt confirms Po Poulet's exact current daily hours and resolves any location/address discrepancy (5837 corporate address vs 5839 restaurant address; the public restaurant address remains 5839).
2. Matt confirms the exact DoorDash merchant/store ID for Po Poulet Saint-Léonard and authorizes any activation. Do not use 32501399 or 27982486 by assumption; verify the merchant account and address in DoorDash Merchant Portal first.
3. Matt resolves whether the Po Poulet brand is Saint-Léonard only or also Hochelaga; align `docs/brands.md`, source and tests only after approval.
4. Admin restores Google Drive; then read the canonical Po Poulet Drive master and sync this audit there.
5. Owner completes the Yelp app/menu-entry steps or supplies authorized access for a fresh status check.
6. Provide an authorized merchant sandbox/test environment and explicit approval for any controlled order/payment/refund test. No real order or payment was attempted here.
7. Re-test the exact customer order path end-to-end, including correct store, pickup/delivery eligibility, final fees/tax/total, checkout, payment authorization, webhook/order persistence, and refund/void handling. A public menu page is not proof of these functions.

**No code changes, no DoorDash activation, no listing edits, no order, no payment, no refund, no deployment, and no external email were performed.**

**Next exact action:** Matt must confirm hours, location scope, and DoorDash merchant ID; administrator must restore Drive; owner must connect Gmail for a future closeout. Only then resume live merchant verification. Do not mark TERMINÉ until all gates are independently passed.


## 2026-12-10 18:43 EST — continuation verification

- PR #45 rechecked: OPEN / DRAFT / UNMERGED; head remains `7fb6d05bca540c3f5f4294da8c9c6a894c72ee99`; no combined status checks are attached to this documentation-only head. Existing open PR list confirms #45 remains alongside unrelated PPP work. Do not merge.
- ON2GO detail page was reopened and now visibly displays 09:00–21:00 daily, 5839 Rue Jean-Talon E, and “not yet on delivery apps; come to the counter.” The ON2GO home snapshot from five days ago also reports 09:00–21:00 and counter-only pickup. Older indexed detail/area pages still report 09:00–23:00. The structured local business result for the exact address reports 11:00–23:00; FindOpen's 26 Oct snapshot also reports 11:00–23:00. Treat 09:00–21:00 as the current published ON2GO display, not as owner-confirmed hours.
- popoulet.ca was reopened today: heading Po Poulet, “Notre nouveau site arrive bientôt”, with CTA to ON2GO; no native ordering path.
- Drive Library search repeated for “Po Poulet Saint-Léonard 5839 Jean-Talon master notes hours ordering DoorDash” and “Po Poulet Saint-Léonard fiche maîtresse Drive”; zero results. Plugin directory still reports Google Drive DISABLED_BY_ADMIN / installation NOT_AVAILABLE. No Drive note read or written.
- Gmail connection is FOUND/installed with granted gmail.modify + profile scopes; no message sent because the project is not 100% LIVE-verified.
- No DoorDash activation or merchant portal mutation; no orders, payments or refunds. Current public ON2GO page says counter-only and not on delivery apps.
- Next non-owner work: preserve this source evidence and keep the draft PR current. Owner/admin gates: Matt confirms real daily hours, brand kitchen scope and DoorDash merchant ID; administrator enables Drive. Sandbox/merchant E2E order/payment/refund testing requires explicit owner authorization.
- Status remains BLOCKED — NOT FINALIZED.


## Main source re-check — 2026-12-10 18:49 EST

The current `main` ref was re-read at `e702685501316304b17375675988c60799dac4c0`. This confirms the source/docs scope conflict has not been resolved:

- Current `src/config/brands.ts` blob `ae454bdfd41b8e4680a61993d49ed923ea8ce504`: the code comment says Po Poulet is “Saint-Léonard only”, but its `popoulet.kitchens` array contains both `st-leonard` and `hochelaga`.
- The Po Poulet block contains DoorDash store `34494017` with `live: false` and note “Po Poulet Hochelaga, inactive, to become Po Poulet (Jean-Talon)”.
- The separate `pouletpoulet` block contains store `32501399` with `live: true` and note “Poulet Express, Active (closed)”; it also lists `28719392` and `33597093` as inactive. The `popoulet` block does not contain `32501399`.
- Current `src/lib/brand/__tests__/brands.test.ts` blob `a98ed20a7066a7f36b300758aa319171a9630b92` expects `popoulet.kitchens` to equal `["st-leonard", "hochelaga"]`, while `docs/brands.md` still says Po Poulet = Saint-Léonard only and says DoorDash `27982486` must never appear.
- A fresh public DoorDash search in this continuation returned no results for the exact `32501399` / Po Poulet queries. This does not verify current merchant state. The older DoorDash indexed page remains historical only.

This is a genuine owner decision gate. Do not edit brand scope, tests, or any DoorDash `live` flag until Matt confirms the operating locations and exact merchant/store assignment. No source file or marketplace state was changed.


## 2026-12-10 — fresh ON2GO, GitHub and access recheck

### ON2GO current page vs indexed snapshots
- Opened [Po Poulet detail](https://on2go.ca/restaurants/po-poulet/): **5839 Rue Jean-Talon E, Montréal QC H1S 1M4**, **09:00–21:00 daily**, with the explicit statement **“Pas encore sur les applis de livraison : passez au comptoir.”** The page states prices are counter prices, taxes extra, and delivery-app prices differ. Its data date is 10 December 2026; it warns that hours, menus and orders must be confirmed with the restaurant.
- Opened [ON2GO homepage / Saint-Léonard section](https://on2go.ca/): **09:00–21:00**, with Po Poulet marked **counter only / pickup**; directory data date 10 December 2026.
- Older indexed ON2GO Po Poulet detail and Saint-Léonard area pages still show **09:00–23:00**. Historical third-party records in the prior audit show **11:00–23:00**.
- Freshest directly opened ON2GO detail + homepage agree on **09:00–21:00**, while older indexed ON2GO snapshots show **09:00–23:00** and historical third-party records show **11:00–23:00**. Treat 09:00–21:00 as the latest published directory display only, not verified actual kitchen hours. No hours were edited.
- No delivery-app ordering is represented by the current ON2GO Po Poulet page; it explicitly directs customers to the counter. No checkout, order, payment, refund or delivery was attempted.

### Current main source/brand rule re-read
Current main at `a7d601adf51d77f7c58c6f7aef56e0bc88de1458` still has an unresolved scope mismatch:
- `src/config/brands.ts` comment says Po Poulet is **Saint-Léonard only**, but `popoulet.kitchens` includes both `st-leonard` and `hochelaga`.
- `src/lib/brand/__tests__/brands.test.ts` expects both kitchens; `docs/brands.md` says Saint-Léonard only and prohibits DoorDash store `27982486`.
- Po Poulet store `34494017` remains `live: false`; separate Poulet Poulet configuration lists `32501399` as `live: true` with note **“Poulet Express, Active (closed)”**. Do not infer either ID is the approved Po Poulet storefront.
- No source, test, brand scope or marketplace setting was changed. Matt must confirm location scope and exact merchant/store ID first.

### PR and CI recheck
- PR #45 is OPEN / DRAFT / UNMERGED. Prior head `bb67eaa10e6b04b135a50346f69ab25213ce459c` has exact-head CI run [48675880249](https://github.com/takatakca/pppmtl/actions/runs/48675880249): **2/2 successful** (PostgreSQL schema/tenant isolation; typecheck/lint/tests/server build).
- Current main advanced to `a7d601adf51d77f7c58c6f7aef56e0bc88de1458`; compare `main...PR-head` showed **8 commits ahead / 12 behind** and five branch-only documentation paths. PR metadata still reports base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52`, 111 changed files and 77 commits, inconsistent with direct comparison against the current main ref. Do not merge until the base/diff is refreshed and rechecked.
- The branch is reconciled with current main using a non-rewriting two-parent merge commit. No force-push, rebase, amend, squash, or source overwrite.

### Drive/Gmail
- Current main `docs/PROJECT_STATUS.md` says Google Drive is `DISABLED_BY_ADMIN / NOT_AVAILABLE` and explicitly says **do not retry**. The plugin directory still reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; Library searches in this continuation returned no files. No canonical Drive note could be read or written; stop retrying until an administrator restores access.
- Gmail is connected with `gmail.modify`; no completion email sent because Po Poulet is not 100% LIVE-verified.
- No DoorDash activation, listing edit, order, payment, refund, deployment or external email.

**Status: BLOCKED — NOT FINALIZED.** Owner gates: Matt confirms actual daily hours, Saint-Léonard vs Hochelaga scope, and exact DoorDash merchant ID. Administrator gate: restore Drive if canonical Drive sync is required. Merchant gate: owner-authorized sandbox/merchant E2E proof for ordering/payment/refund before any completion claim.


## 2026-12-10 — fresh ON2GO, GitHub and access recheck

- Opened [Po Poulet ON2GO detail](https://on2go.ca/restaurants/po-poulet/): **5839 Rue Jean-Talon E, Montréal QC H1S 1M4**, **09:00–21:00 daily**, explicitly **“Pas encore sur les applis de livraison : passez au comptoir.”** Menu prices are counter prices, taxes extra; delivery-app prices differ. Page data date is 10 Dec 2026 and it warns hours/menu/orders must be confirmed with the restaurant.
- Opened [ON2GO homepage / Saint-Léonard](https://on2go.ca/): **09:00–21:00** and Po Poulet marked **counter only / pickup**; directory data date 10 Dec 2026.
- Older indexed ON2GO detail and Saint-Léonard area pages show **09:00–23:00**; historical third-party records in prior audit show **11:00–23:00**. Freshest directly opened ON2GO pages agree on 09:00–21:00, but actual kitchen hours remain owner-unconfirmed. No hours edited.
- No delivery-app ordering is represented on the current Po Poulet ON2GO page; it explicitly directs customers to the counter. No checkout/order/payment/refund/delivery attempted.

Current main at `84cb2f461e51fa232c97e0a03db181f88c236e1a` still contains the scope/merchant mismatch:
- `src/config/brands.ts` comment says Po Poulet is Saint-Léonard only, but `popoulet.kitchens` includes `st-leonard` and `hochelaga`.
- `src/lib/brand/__tests__/brands.test.ts` expects both kitchens; `docs/brands.md` says Saint-Léonard only and prohibits DoorDash `27982486`.
- Po Poulet store `34494017` is `live:false`; separate Poulet Poulet config has `32501399` `live:true` with note “Poulet Express, Active (closed)”. Do not infer either is the approved Po Poulet store.
- No source, test, brand scope or marketplace setting changed. Matt must confirm location scope and exact merchant ID.

PR #45: prior head `74a420ad0d5cf32ed4b6a335208639b304332b65` had CI run 48682413391 in progress when rechecked. Current main had advanced to `84cb2f461e51fa232c97e0a03db181f88c236e1a`; compare showed 9 branch commits ahead / 7 main commits ahead, with six branch-only documentation paths. The branch is now reconciled with current main using a non-rewriting two-parent merge. PR API still reports base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52`, 117 changed files and 90 commits, inconsistent with direct comparison; keep PR OPEN/DRAFT/UNMERGED until direct diff and new-head CI are confirmed.

Drive: current main `docs/PROJECT_STATUS.md` says `DISABLED_BY_ADMIN / NOT_AVAILABLE` and explicitly **do not retry**. Plugin directory confirms disabled/admin-not-available; Library search returned no file results. No canonical Drive note read/write; stop retries until admin restores access. Gmail connected (`gmail.modify`), no completion email sent. No DoorDash activation, listing edit, order, payment, refund, deployment or external email.

**Status: BLOCKED — NOT FINALIZED.** Owner gates: Matt confirms actual daily hours, Saint-Léonard vs Hochelaga scope, and exact DoorDash merchant ID. Admin gate: restore Drive if sync is required. Merchant gate: owner-authorized sandbox/merchant E2E order/payment/refund proof.
