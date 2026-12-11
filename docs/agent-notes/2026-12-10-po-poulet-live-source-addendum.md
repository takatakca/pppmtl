# Po Poulet — audit correction and live-source addendum

**2026-12-10 16:51 EST**

This addendum supersedes any shorthand that treated the current ON2GO Po Poulet page as 09:00–23:00.

- The current retrieved Po Poulet detail page shows **09:00–21:00 daily**, at 5839 Rue Jean-Talon E, Montréal QC H1S 1M4. It explicitly says “Pas encore sur les applis de livraison : passez au comptoir.” It labels the displayed menu prices as counter prices, taxes extra, and warns delivery-app prices differ. The displayed prices include 3-piece $14.99, 4-piece $17.99, 9-piece $39.99, 15-piece $47.99, 6-piece $13.99, 10-piece $16.99, chicken burger $9.00, Trio #4 and #6 $20.99, coleslaw $2.71.
- ON2GO's broader Saint-Léonard page/index (snapshot dated 2026-12-05) shows **09:00–21:00** in one rendering, but a separately indexed older crawl/detail snapshot reports **09:00–23:00**. These are public directory snapshots, not owner confirmation.
- Structured business listing for the same 5839 address currently reports **11:00–23:00 daily** (and is_open=true at lookup time). The Yelp history in GitHub also recorded 11:00–23:00.
- Therefore the discrepancy is **09:00–21:00 vs 09:00–23:00 vs 11:00–23:00**. Do not update published hours until Matt confirms the actual schedule.
- The detail page's explicit counter-only statement is the strongest current evidence about ON2GO ordering availability: it does not offer Po Poulet online delivery-app ordering. No online order, pickup checkout, card payment, Clover checkout, or refund was attempted or verified.

This is a source addendum only. No code or live listing changes.


## Re-verification — 2026-12-10 18:43 EST

Fresh read-only retrieval of the ON2GO detail page `https://on2go.ca/restaurants/po-poulet/` (opened page, not just search snippet) displays address **5839 Rue Jean-Talon E, Montréal QC H1S 1M4**, hours **09:00–21:00 daily**, and the explicit message **“Pas encore sur les applis de livraison : passez au comptoir.”** The displayed menu prices are counter prices, taxes extra; delivery-app prices differ. The ON2GO homepage crawl from five days ago also shows the Saint-Léonard kitchen as **09:00–21:00** and Po Poulet as **counter only / pickup**.

Conflicting snapshots remain:
- The same detail page in older search indexes and an older Saint-Léonard area page show **09:00–23:00**.
- Current structured business result for the exact 5839 address shows **11:00–23:00** daily; FindOpen's 26 Oct 2026 snapshot also showed 11:00–23:00.
- ON2GO explicitly cautions that its data is a published snapshot and hours/menus/orders must be confirmed with the restaurant.

Therefore current live page evidence leans **09:00–21:00**, but actual operating hours remain **owner-unconfirmed**. No listing or source value changed. No ordering, payment, refund, or delivery checkout was attempted.

Sources: [ON2GO Po Poulet detail](https://on2go.ca/restaurants/po-poulet/); [ON2GO home snapshot](https://on2go.ca/); [older ON2GO detail snapshot](https://on2go.ca/restaurants/po-poulet/); [structured 5839 business listing](https://www.google.com/maps/search/?api=1&query=Po+Poulet%2C+5839+rue+Jean-Talon+E%2C+Montr%C3%A9al).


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
