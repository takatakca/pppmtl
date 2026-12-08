## 2026-12-08 16:53 EST — fresh finalization status (supersedes older pending-CI statements below)

- Main: `1d368f1499d6cfc79580dfa879ba2acb037a6e18`.
- PR #36: `feat/ppp-express-20261207`, head `990352401c04e790b284de7872d1516c3f25ebef`, OPEN / DRAFT / UNMERGED / mergeable.
- Exact-head CI [48170116023](https://github.com/takatakca/pppmtl/actions/runs/48170116023): SUCCESS 2/2. Nitro build, TypeScript, lint, tests, PostgreSQL migration/schema, limited role, tenant isolation, atomic payment, worker fencing, durable Clover order and courier-dispatch tests passed.
- New safety fix: conflicting positive/negative spoken modifier mentions are suppressed; regression test included. Footer's nonfunctional email signup is replaced with a truthful trilingual unavailability notice. These changes are CI-certified on the source head above.
- Public crawl confirmed homepage, /order, /menu, /offers and /gift-cards are reachable as crawlable pages. Menu: 17 categories / 173 products. Offers: 0 live reductions. Gift-card page is preview-only, no online purchase or payment. This does not certify interactive checkout, browser/mobile behavior or merchant processing.
- No exact production/Coolify runtime SHA, /healthz, production DB/restore, signed webhook, real Clover payment/refund or print-once proof obtained. Browser E2E remains blocked by disconnected Opera and absent isolated preview.
- Rewards, Schedule, Group, customer accounts, automated privacy rights and coupons remain gated as detailed in the downstream audit; no activation or invented functionality.
- No merge, deployment, production change, payment, refund, merchant mutation or completion email. Drive write remains outstanding due prior declined authorization and no-reconnect instruction.

# PPPMTL — project status

## 2026-12-08 06:50 EST continuation — Voice implementation; CI still blocked

PR #36 remains OPEN, DRAFT, UNMERGED. Current branch head at this note: 59376c8c1056937a54b76c974fd562f3f174e407. The CI run associated with earlier code head 1693c212 is 48054958936 and completed FAILURE. Exact job log shows build PASS, TypeScript PASS, PostgreSQL schema/tenant isolation PASS, lint FAIL due Prettier-only formatting errors in voice-order.test.ts, voice-order.ts, ItemSheet and order.tsx; Vitest was skipped. Formatting fixes were committed after that run, and a further paired-item quick-add bypass was changed to open the ItemSheet review instead. No fresh CI result has been returned for current head 59376c8c; all new code remains unverified by CI.

Voice work currently in PR branch:
- src/lib/voice-order.ts: deterministic exact catalog-name/alias match; if speech matches multiple distinct catalog items (including compound requests), return ambiguous; no fuzzy winner or auto-order. Extracts bounded quantities (1–20) for supported EN/FR/ES number words/digits. Modifier phrases are localized hints only and never preselected.
- src/lib/voice-order.test.ts: tests exact product match, compound and duplicate ambiguity, option hints, unknown/vague phrase, and quantities in EN/FR/ES. These tests have NOT yet run because CI failed lint first.
- /order: on exact unique product match, opens existing ItemSheet and carries quantity/hints; ambiguous/unmatched speech returns to search and displays explicit instruction to choose a result.
- ItemSheet: item review step displays item, quantity, actual selected modifier labels, voice-mentioned option hints (clearly unselected), notes and current total. Customer must click again to confirm add. Any option/quantity/note change invalidates review. Paired-product shortcut no longer bypasses review and opens the same item sheet.
- Existing required modifier validation and manual payment path are preserved.

CI history: 48039013019 SUCCESS 2/2 on old docs SHA 2ded1d70; it does not certify current code. 48050160795 on 642996e8 failed one lint formatting issue; 48054958936 on earlier Voice code SHA 1693c212 failed lint with Prettier-only formatting errors. Later commits 3096e9f4, 90d4637f, efdba807, 59376c8c address those reported format issues, but current head has no CI run/result yet. Do not claim tests or latest code certified.

No merge, deploy, live Clover changes, Rewards activation, payment, or email. Remaining: fresh CI for current head; verify unit tests and lint/build; add/execute UI/browser regression for review gate and option-change invalidation; then continue PPP Voice end-to-end. Rewards blocked by Matt/LOY4LTY approval; Schedule by owner UX and merchant configuration or native contract approval; Group by approved invite/permissions/cart/payor/cancellation rules; LIVE by deployed SHA, production DB/backup/restore, webhook and authorized real transaction evidence.


## 2026-12-08 06:50 EST — Voice intent + explicit item review (CI pending)

PR #36 was re-read from GitHub: OPEN, DRAFT, UNMERGED; current code/documentation branch head at the start of this pass was 642996e8. Exact CI lookup on 642996e8 returned run 48050160795 FAILURE, not run 48039013019. Run 48039013019 SUCCESS 2/2 is on older docs head 2ded1d70 and does not certify 642996e8. Failure log confirms only lint failed: Prettier at src/routes/order.tsx line 192; Nitro build and TypeScript passed; tests were skipped; PostgreSQL/tenant isolation job passed. Formatting fix and further voice changes have since been committed; none is yet CI-certified.

New Voice work on feat/ppp-express-20261207:
- Added src/lib/voice-order.ts: conservative exact catalog name/alias resolver; unique longest match only, otherwise returns ambiguous or unmatched; parses limited EN/FR/ES quantity words/digits; extracts option mentions only as hints, never applies modifiers automatically.
- Added src/lib/voice-order.test.ts covering exact match, ambiguity, option hints, unknown/vague speech, and quantity words.
- /order now sends uniquely resolved speech to existing ItemSheet with bounded quantity; ambiguous/unmatched phrases remain in search and show a human-choice message.
- ItemSheet now requires a two-step review: first review displays item, quantity, chosen modifier labels, voice-mentioned options as unselected hints, notes and total; only a second explicit confirmation adds the line. Any quantity/option/note change invalidates the review.
- Voice option mentions are never preselected. Required Clover modifier validation remains in force. Payment stays manual.

Current verification: no CI run returned yet for latest commits; browser/E2E and UI review behavior are not certified. CI on 642996e8 was failed for lint, now formatting changes are pushed after that SHA; latest branch head must receive a fresh CI run before claiming pass. Do not merge, deploy, activate Rewards, alter Clover merchants or send TERMINÉ email.

Still blocked: Rewards (Matt commercial approval + LOY4LTY technical readiness); Schedule (owner UX and merchant URL/config or approval for native scheduling contract); Group (owner decisions for invites, permissions, consolidated cart, payer and cancellation); full production/live certification (deployed SHA, real DB/backup/restore, webhook, authorized real transaction). Next: obtain fresh CI for the current head, fix any failures, add UI/browser tests for review gating and ambiguity selection, then continue remaining modules.


## 2026-12-08 05:20 EST — exact-head CI recertified; Clover Schedule validation

PR #36 was freshly re-read after the prior documentary commits: OPEN, DRAFT, UNMERGED, mergeable=true. Exact head remains 3f8672a447b598dfb3129e482f315beee50e47b0; base main 1d368f1499d6cfc79580dfa879ba2acb037a6e18. Exact-head workflow run 48035278844 is now COMPLETED SUCCESS. Both jobs and every step are green: (1) TypeScript, lint, tests, Nitro Node server build; (2) PostgreSQL schema/migration checks, limited app role, tenant isolation, atomic payments, fenced worker leases, durable Clover orders and courier dispatch. This is CI proof only, not production DB, payment or live Clover proof.

Clover Online Ordering / Schedule validation advanced using the current internal Food Hub integration spec (takatakca/foodhubca docs/CLOVER_WEBSITE_ORDERS.md, file SHA f2c19664) and PPP menu design spec (docs/CLOVER_WEBSITE_MENU.md, SHA 55d5d611), plus official Clover Canada help. Confirmed capability: Clover OLO supports scheduled future pickup orders; merchant can enable “Customers can place orders in advance” and configure advance window / prep-ticket timing in Clover Dashboard. It requires eligible Clover restaurant plan/device/printer; the PPP/Food Hub spec says OLO is OFF by default and merchant must explicitly enable “Accepting orders”, configure fulfillment, link existing website, copy actual Clover OLO URL, set remote firing device/printer, and ensure Food Hub Orders webhook + merchant mapping. Official Clover Canada help also states future pickup/delivery scheduling is available and configured in the Dashboard.

Important integration boundary: PPP's custom menu/cart/Hosted Checkout architecture is separate from Clover OLO. Internal PPP design says Clover OLO cannot accept an externally built cart or item through a public cart API and its page cannot be embedded; only a link/button opens the Clover-owned ordering experience. Therefore OLO can provide future scheduling only if the customer completes the order inside Clover's own ordering page. It cannot silently add scheduledAt to PPP's existing custom checkout. A PPP-native scheduled checkout needs its own server-side scheduledAt/slot/capacity/lead-time contract and a supported Clover/Food Hub order path, not a UI-only date picker.

Public URL check: historical verified business listing used https://www.clover.com/online-ordering/6280; opening this URL now returns the Clover JS application shell (not a merchant page content proof). It is a candidate URL for store 6280 only, not fresh proof that OLO is enabled, menu works, future scheduling is enabled, or that this is the correct URL for every PPP kitchen. No actual Clover dashboard access, device settings, OLO activation, menu/fulfillment verification, test order or refund was performed. PPP's documented owner procedure still requires Clover Dashboard steps in Food Hub docs §4; exact live merchant URL and store mapping remain OWNER VERIFY.

Schedule decision: native Clover OLO is a technically valid low-risk option for future orders, but it redirects customers away from PPP's custom cart. Do not replace the current PPP checkout or add a Schedule CTA without Matt choosing that UX and confirming each location's actual OLO URL and enablement. Alternative is owner approval for a first-party scheduling contract: scheduledAt in server-side order intent, timezone, per-location hours/closures, prep lead-time, slot capacity, cutoff, revalidation at checkout, payment timing, cancellation/refund policy, durable queue/worker and provider mapping. Group remains gated pending owner decisions. Voice remains partial; no new voice-order mutation added.

No merge, deployment, live Clover merchant changes, payment/refund or TERMINÉ email. Production SHA/DB/backup/webhook/real transaction remain unverified.


## 2026-12-08 04:58 EST — replacement chat resume / fresh verification

PR #36 was re-read from GitHub: OPEN, DRAFT, UNMERGED, mergeable=true; branch feat/ppp-express-20261207; exact head 1dc28e912dd954a6d627af0c0d16d53448c9ee59; base main 1d368f1499d6cfc79580dfa879ba2acb037a6e18. No merge or deploy performed.

Fresh exact-head workflow lookup returned run 48021752999 COMPLETED SUCCESS. Both jobs succeeded: PostgreSQL schema/tenant isolation (migrations, limited role, tenant isolation, atomic payment, worker fencing, durable Clover orders/courier dispatch) and TypeScript/lint/tests/Nitro build. All listed steps completed successfully. This newer run supplements the earlier Voice locale run 48021395030; CI success is not live payment, merchant, database restore, or production-runtime proof.

Changed PR files are WORKLOG.md, docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, src/context/ppp-store.tsx, src/hooks/use-voice-search.ts, src/hooks/use-voice-search.test.ts, src/lib/__tests__/ppp-express.test.ts, src/lib/customer/favourites.ts, src/routes/menu.tsx. Voice remains speech-to-text menu search, not a full voice ordering agent. Existing Express favourites are browser-local; no TAKATAK-backed persistence or cross-device sync. Existing reorder path validates current catalog/modifiers/quantity; no claims of newly verified live ordering.

Rewards remains gated: LOY4LTY is the authority; do not enable points, create a PPP customer DB/ledger, or make merchant changes. Matt's written approval is still required for earning/redemption economics, expiry, eligibility, liability and terms; LOY4LTY portal/webhook/Food Hub bridge and merchant live acceptance remain unverified.

Schedule remains gated: no scheduledAt/slot contract exists in PPP checkout; Clover OLO enablement and PPP URL/device configuration are not verified. Next evidence required: owner confirms native Clover OLO is enabled and supplies the actual PPP ordering URL, or approves a server-side slot/capacity/provider contract. No cosmetic date picker.

Group remains gated: no secure shared-cart/invite/contributor persistence found. Need owner-approved participant permissions, invite expiry, cart merge/revalidation, payment owner and cancellation rules before implementation.

Voice next safe scope: full flow needs explicit product intent parsing, ambiguity handling, required modifier selection through existing ItemSheet rules, read-back of item/options/quantity, explicit customer confirmation before cart mutation, visible cart review and manual checkout/payment. Never submit payment by voice. No unapproved scope or untested voice cart mutation added in this pass.

Production/live: no Coolify deployment, no Clover merchant writes/real transaction/refund, no account reopening, no PR merge. Existing historical live /healthz check served main 1d368f14 at the earlier 04:44 pass; not re-tested in this pass. Therefore no LIVE certification and no TERMINÉ email.

Competitor benchmark already documented: Pizza Pizza. Feature comparisons only; do not copy its loyalty terms. Official sources retained in the earlier project notes (Club 11-11 update, group ordering page, Pizza Assistant/app listing).

Next exact actions: (1) keep PR #36 draft; (2) obtain Matt's Rewards economics/terms approval and LOY4LTY readiness evidence; (3) obtain Clover OLO activation/URL or approved scheduling contract; (4) get Group behavior/payment-policy approval; (5) implement and test Voice order confirmation flow before claiming full voice; (6) independently verify live SHA, runtime DB/backup, Clover signed webhook and real test transaction only with owner-authorized merchant credentials. No external actions without explicit approval.


## 2026-12-08 03:34 EST — PPPMTL continuation after CI #48015143673. Re-read canonical docs and Drive handoff; PR #36 branch feat/ppp-express-20261207 resumed at fa23aa41, remains OPEN/DRAFT/UNMERGED. Identified actual rewards authority: separate TAKATAK Suite app takatakca/LOY4LTY, not a PPP-owned loyalty database. LOY4LTY README documents points ledger by Clover merchant + customer phone, points only after confirmed Clover payment, redemption as Clover order discount; current app config still says portalStatus=draft. LOY4LTY issue #5 remains OPEN: no current portal verification, merchant installation, webhook auth/Food Hub bridge config or live acceptance; outstanding refund reversal semantics and device phone capture. Historical Nov 10/13 Clover submission was PENDING, but issue explicitly says not current proof. Therefore PPP Rewards cannot be truthfully activated on pppmtl.com yet. Reuse LOY4LTY/Food Hub signed suite-event architecture only; no PPP local customer DB, no points ledger, no merchant writes, no external submissions. Owner approval required for economic program conditions and any live merchant/provider action. No economic terms invented.

PPP Schedule: PPP custom checkout has no scheduledAt/slot contract in PlaceOrderInput/OrderDraft. Food Hub suite bus is an order-event observer, not an order scheduler. Clover Online Ordering documentation (Food Hub docs/CLOVER_WEBSITE_ORDERS.md, official research) says Clover's own online-ordering page can accept future orders, but there is no public create/read-online-order API beyond normal Clover orders; PPP merchant enablement and its actual OLO URL/device configuration are unverified. Safe route: owner verifies/activates native Clover Online Ordering and provides its PPP URL, or approve a proper server-side scheduling contract with kitchen capacity and provider mapping. No false front-end date picker.

PPP Group: Pizza Pizza benchmark shows a Group Ordering category and pizza quantity calculator; this is not evidence of collaborative shared-cart semantics. No group-cart/invite/persistence feature found in PPP or Food Hub search. Need owner-approved product behavior and secure tenant-scoped session/invite/permissions/payment-owner contract before implementing shared group cart.

PPP Voice: fixed existing speech locale bug: exported speechRecognitionLanguage maps en→en-CA, fr→fr-CA, es→es. Added src/hooks/use-voice-search.test.ts (3 locale cases); updated use-voice-search.ts. CI run 48021395030 COMPLETED SUCCESS on exact code head 878d010ea4ad2bf5d86bdede2a4f145373988c49, both jobs and all steps PASS (Nitro build, TypeScript, ESLint, Vitest, PostgreSQL migrations/limited-role tenant isolation/atomic payment/worker leases/durable Clover order/courier dispatch). PR head at this code SHA; docs-only commits may follow. Voice remains speech-to-text menu search, not a complete voice order flow. No speech-driven cart mutation or checkout; full feature requires intent parsing, item/modifier confirmation, user-visible cart review, accessible fallback and manual checkout/payment action.

Competitor analysis refreshed from official Pizza Pizza sources: legacy Club 11-11 published 5% loyalty dollars, redemption after five visits and 90-day window; official update says program retired for a new free points experience and old balances will not transfer. Website offers Group Ordering category and quantity calculator; App Store listing describes repeat last order, saved profile/address, future pickup/delivery, delivery tracking and Pizza Assistant voice recognition. Strategic opportunity: PPP's differentiator is a transparent TAKATAK-backed cross-channel customer identity and tenant-isolated integration; do not copy terms. Sources: https://www.pizzapizza.ca/club-11-11-program-update/ ; https://www.pizzapizza.ca/for-you/club-eleven-eleven-learn-more/ ; https://www.pizzapizza.ca/catalog/products/group-ordering-68600 ; https://www.pizzapizza.ca/pizza-calculator/ ; https://apps.apple.com/ca/app/pizza-pizza/id425026119 .

No production deploy, Coolify, Clover LIVE transaction/refund, merchant change, account reopening, marketplace submission, or PR merge. No completion email. Remaining owner gates: approve PPP/LOY4LTY economic terms; current Clover portal status/install/webhook/bridge and authorized test merchant; confirm OLO URL/activation or scheduling API; approve group-order behavior; voice ordering UX acceptance. Next: keep PR #36 draft; obtain Matt's explicit approval for loyalty terms and native Clover OLO path; continue code-only tests after those contracts are settled.


## 2026-12-08 03:18 EST — PPPMTL continuation from owner-specified PR #36 head d6a7de07155fe1265e509c999f67b3bc00cd7318. PR #36 verified OPEN, DRAFT, UNMERGED, mergeable; head d6a7de07, base main 1d368f14. CI run 48015143673 is now COMPLETED SUCCESS on code SHA 7211be5e551b1f7ce5fb1adb9f2ec9b79f7f6160; both jobs and every step passed: Nitro/Node build, TypeScript, ESLint, Vitest test step, PostgreSQL migrations, limited application role, tenant isolation, atomic payment, fenced worker leases, durable Clover order and courier-dispatch PostgreSQL tests. PR head d6a7de07 adds documentation after this tested code SHA; changed files list confirms code files are those in the certified branch change set. Run link https://github.com/takatakca/pppmtl/actions/runs/48015143673 . Latest PR source includes commits 2e416ac1 and 7211be5e; helper tests pass under CI. Do not overstate PostgreSQL container CI as production DB/live payment proof.

Reconciled next modules against GitHub and Drive: Rewards activation BLOCKED, not safe to enable. /rewards is a truthful public placeholder; src/lib/customer/repositories.ts exports backendEnabled=false and rewards API does not exist. No TAKATAK tenant-scoped customer/rewards API or ledger found in takatak-v1 repository search; Drive search returned no PPP loyalty economics/terms approval. Matt must approve earn/redeem value, expiry, eligible items/locations, liability and customer terms; central TAKATAK customer API + audit ledger + idempotent order/payment event source are required. Keep public placeholder, do not create points or liability.

PPP Schedule BLOCKED: order domain only supports pickup/delivery; PlaceOrderInput and OrderDraft have no scheduledAt/slot field, pickup UI says estimated 20–30 minutes; no scheduling contract, opening/slot capacity, kitchen lead-time or Clover/Food Hub scheduled order transport. Do not add front-end-only date picker that falsely promises a scheduled order.

PPP Group BLOCKED: no group-cart/invite/contributor API or persistence found in PPP or TAKATAK V1 search. Requires owner-approved flow, tenant-scoped group session, invite tokens/expiry, permissions, merge/price revalidation, payment owner and cancellation policy. Do not emulate via shared browser localStorage.

PPP Voice PARTIAL existing: src/hooks/use-voice-search.ts uses browser SpeechRecognition/WebKit SpeechRecognition, language fr-CA/en-CA, interim transcripts and error/permission/unsupported states. It is integrated into /order and SearchOverlay as voice menu search, NOT a voice ordering agent: no spoken cart mutation/checkout/payment confirmation. Need voice-order intent grammar, explicit item/modifier confirmation, accessible fallback and user confirmation before cart/checkout; never trigger payment by voice alone. Mark Voice partial, not complete.

PPP Express: local browser favourites, available-location filtering, product customizer entry and existing reorderToCart current-catalog/modifier/quantity validation. FavoriteRepository server persistence remains unavailable; no cross-device sync. CI 48015143673 certifies the added helper/tests. No production, Coolify, Clover live, payment, refund, account reopening or PR merge performed. Next safe work: add UI-level Express/reorder regression tests if a supported test environment exists; keep Rewards/Schedule/Group gated until contracts/owner approval; scope Voice to explicit voice search unless approved voice ordering contract is supplied. PR #36 remains draft. No TERMINÉ email because 5/5 finalization and LIVE certification are not achieved.

Competitor research already recorded above in prior notes: Pizza Pizza/Club 11-11, with feature benchmark only; don't copy terms.


## 2026-12-08 02:53 EST — PPP Express active work (PR #36 draft)

- Run 48007767821 is fully SUCCESS on SHA 58526442: Node/Nitro build, TypeScript, ESLint, all test step, PostgreSQL migrations, tenant isolation, atomic payment and worker fencing tests.
- Follow-on code on this branch adds pure local-favourite helpers (`src/lib/customer/favourites.ts`), uses them in PPPProvider and `/menu`, and tests add/dedupe/remove immutability, active availability filtering, unknown IDs and the explicit unavailable TAKATAK adapter boundary. Source commit: `99cdbc05bb8ba78a29b46173ce57e9f6286abd9f`.
- CI 48014760729 (source commit) and 48014926218 (documentation head `5cff25c1`) are pending/queued; latest work is NOT yet certified. Do not merge or deploy.
- Favourites remain browser-local; no PPP customer DB or cross-device sync. Existing `/rewards` is an owner-confirmed live placeholder only; no earning/redemption rules or signup. Do not activate without Matt's economic/legal approval and TAKATAK customer API.
- Competitor research: Pizza Pizza's official legacy Club 11-11 material states 5% loyalty dollars per order, redeemable after five purchases and within 90 days; its official update announces retirement/replacement by a free points program, with old balances not transferring. Its official app listing describes repeat orders, future pickup/delivery, saved addresses, delivery tracking and voice Pizza Assistant; site exposes Group Ordering. This is feature benchmarking only, not approval to copy terms. Sources: https://www.pizzapizza.ca/for-you/club-eleven-eleven-learn-more/ ; https://www.pizzapizza.ca/club-11-11-program-update/ ; https://apps.apple.com/ca/app/pizza-pizza/id425026119 ; https://play.google.com/store/apps/details?id=com.pizzapizza.production ; https://www.pizzapizza.ca/catalog/products/group-ordering-68600
- Next: certify latest CI; add meaningful PPP Express component/reorder coverage; then schedule/group/voice only where current checkout contracts support safe behavior. Matt-owned rewards terms, production credentials, Coolify release, Clover payment/refund and go-live remain external gates. No completion email.


## 2026-12-05, 21:29 HE — Homepage Deals and Rewards LIVE (owner verified)

**Completed in production for this scope.** Owner Matt directly loaded `https://pppmtl.com/` at **21:29 HE (5 Dec 2026, Montréal)**, clicked **Deals** and **Rewards**, and confirmed both destinations rendered properly. Original navigation: Deals `#deals` (dead fragment) and Rewards `#rewards` (homepage-only fragment). Corrected routes: **`/offers`** and **`/rewards`**. Live browser titles: **Offers & Deals \| PPP Pizzeria NDG Montréal** and **PPP Rewards \| PPP Pizzeria Montréal**. The offers page shows **DEALS ON NOW — 0 ITEMS**, **No discounts are running right now**; the rewards page shows **REWARDS ARE ON THE WAY**, accurately explaining that no points accrue and sign-up is unavailable while TAKATAK-backed customer functionality remains off.

GitHub [PR #34](https://github.com/takatakca/pppmtl/pull/34) merged into `main` as **`2e8ec2dd45663026d841d942bc5481b43a4c31e7`**. CI on this merge SHA [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) **SUCCESS**, with source changes for header desktop/mobile, footer, homepage CTAs and ticker, public Rewards page FR/EN/ES and targeted regression tests. Issue [#35](https://github.com/takatakca/pppmtl/issues/35) **closed completed** with the owner's timestamped browser proof.

**Evidence precision:** Successful live route and content checks are reported by the **owner**, not independently remeasured in this session. No exact runtime SHA from Coolify or `/healthz` was read here; `2e8ec2d` is the proven GitHub **merge** SHA. The functional navigation fix is shipped; merchant-paid order / signed webhook / refund / print-once / backup operational checks remain separate and are **not proven** by this release.


Historical baseline: 2026-10-15 · branch: `main` · [repository](https://github.com/takatakca/pppmtl)

## Current update — 2026-12-05 (supersedes historical October readiness lines)

- GitHub `main` started this pass at `1ce5e0d`, with successful CI `47589551658` after PR #32/#33 merges, no open PR/issues. The project Google Doc records a Codex live `/healthz` exact-SHA verification for `1ce5e0d` at 19:47 Montréal on Dec 5, plus successful guest/mobile checkout to total $19.49 (without placing an order). This session has not independently repeated the public health check.
- Current runtime **has conditional PostgreSQL persistence** through `src/lib/orders/database.server.ts` and `durable-orders.server.ts`, including Clover order/checkout session persistence. `order-store.server.ts` is now a process cache. Historical statements that the code offers *only* in-memory orders are obsolete. This is not proof the deployed Coolify environment has database connectivity, backups, verified merchant configuration, safe worker recovery or completed real payments/refunds.
- A new source-only receipt safety guard restricts unpaid Clover `paymentUrl` to genuine HTTPS Clover domains; commits `55c32b5`, `0e345fb`, `b548b0d`. BMO Interac payment requests remain separate. New CI run `47597321884` initially pending.
- Preserve the existing closed-account UX and MontrealHub app rollout. Reassess old P0 tickets and old status matrices as dated records, not current open-issue truth.

## Product identity and current implementation

- PPP Pizzeria Montreal and franchise storefronts share a TanStack Start / React 19 / TypeScript / Tailwind application.
- Main experience, category rails, cart, order customization, brand-by-host routing, SEO / sitemaps / llms.txt and multi-language copy already exist.
- Clover real-menu overlay with mapping, option pricing, real product photography, server-side pickup checkout, signed payment webhook handling and restaurant register/KDS title/print workflow exist in source code.
- Owner decision 2026-10-28: UrbanPiper integration retired in draft PR #23; modules and credential handling removed, legacy webhook 410. Non-Clover stores point to first-party TAKATAK Food Hub **as intent only**, no active order transport. Marketplace storefront links are preserved. See `docs/integrations/foodhub.md`; no production merge/deploy verified.
- Business facts from PR #4 were merged: NDG 16:00–03:00, Saint-Léonard 10:00–23:00, Hochelaga listed across brands with hours unpublished until confirmed.
- On 2026-10-14 the payment return screen was corrected not to treat `?paid=1` as proof of payment, order quantities/modifiers were hardened, and an authenticated operations/guest-receipt security seam was added.

## Readiness matrix

| Area | Source status | Production status |
|---|---|---|
| Brand storefronts and catalog | Implemented | DNS/live domains still to verify |
| Clover price mapping/checkout | Code present | Production secrets/real payment/refund not verified |
| Clover print and webhook | Code present | Durable replay tracking and retry missing |
| Orders and history | In-memory implementation | **Not production ready**; issue #6 |
| Admin/integrations | Temporary signed admin login and server guards | Requires env secrets and TAKATAK roles later; issue #5 |
| Guest receipts | Signed HttpOnly same-browser grants | Cross-device TAKATAK account backend unavailable |
| Tests/build | GitHub CI added, checks triggered | A green end-to-end result not yet established |
| Deployment | Opt-in Coolify workflow plus `/healthz` | No verified release or active target configuration |

## Security caveats

- **Do not enable paid production checkout** until durable orders, provider event deduplication and retry are implemented and tested. Current in-memory order state is insufficient for multi-worker restarts.
- Temporary admin login requires three separate server-side secrets: `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`, `PPP_ORDER_ACCESS_SECRET`; all at least 32 characters, not shared. This is not yet TAKATAK Auth.
- Customer phone number and user-controlled customerId do not authorize history. The current browser's signed grant determines which orders may be read or cancelled.
- A guest changing browsers, clearing cookies or returning after a restart may lose access to historical orders; Clover is the authoritative payment source.

## Open issues

- [#5 Authentication, authorization and tenant isolation](https://github.com/takatakca/pppmtl/issues/5)
- [#6 Durable order and Clover webhook pipeline](https://github.com/takatakca/pppmtl/issues/6)

See [TASK_QUEUE.md](TASK_QUEUE.md), [AGENT_HANDOFF.md](AGENT_HANDOFF.md), [DEPLOYMENT.md](DEPLOYMENT.md), and [DECISIONS.md](DECISIONS.md).

## 2026-10-15 safety changes

- Formatter bot successfully committed the previous Prettier cleanup as `2de37b9`. Subsequent GitHub Actions jobs on October 15 have failed before publishing runner steps/logs; follow [#7](https://github.com/takatakca/pppmtl/issues/7). **No full green CI is confirmed** for newer commits.
- Real Clover Hosted Checkout is **disabled for production Clover payments in every Node environment while the order store remains in memory**. Clover sandbox/test routes remain available only with webhook verification credentials. This blocks charging customers until #6 is actually implemented.
- Clover price validation now rejects fractional, NaN, infinite, zero and >50 quantities. Guest checkout discards unverified browser-claimed TAKATAK/customer identity IDs.
- Reviewed `takatakca/takatak-v1` auth source; its current internal identity endpoints use an unrelated 1LV-specific integration credential. Do **not** reuse it for PPPMTL. See [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md).

## 2026-10-15 continuation — webhook, DB and delivery safety

- Clover Hosted Checkout now rejects signed events whose merchant ID does not match this site's merchant or whose type is not PAYMENT. On recoverable Clover REST lookup/title failures or unexpected processing exceptions, the process-local claim is released and HTTP 503/Retry-After is returned. A print failure is flagged for operator review rather than declared successful fulfilment. These are safety improvements, **not durable exactly-once guarantees** (#6 remains open).
- A production Clover payment cannot be enabled with the current in-memory store by changing `NODE_ENV`. `CLOVER_ENV=production` remains blocked until durable storage exists.
- PostgreSQL schema now uses same-tenant composite foreign keys for outbox/events, forces RLS for table owners and has a rollback-only isolation probe at `db/tests/tenant-isolation.sql`. Neither the schema migration nor the probe has been executed against a real PostgreSQL instance.
- CI has an additional ephemeral PostgreSQL 16 job. Latest verified GitHub CI run `38792224759` failed on two jobs with `runner_id=0` and `steps=[]`; no executable build/test result is available. Track issue #7.
- Optional Coolify workflow now polls the deployment's official API until `finished`, compares its actual commit with the green CI SHA and checks HTTPS `/healthz`. Deployment configuration remains disabled/unverified.

## Late-session hardening (2026-10-15)

- Clover integration mocks explicitly use `CLOVER_ENV=sandbox`; production quotations and payments now fail closed when live Clover inventory cannot be fetched. Production readiness also requires a Clover REST token and durable order storage (still absent).
- `db/migrations/0002_ppp_atomic_payments.sql` adds secure tenant-scoped, idempotent order-creation and verified-webhook/payment-to-title-outbox SQL operations; `db/tests/atomic-payments.sql` tests them. **Neither is applied or proven by a working PostgreSQL runner yet.** The backend still uses the in-memory order store.
- Public Clover webhook bodies are now capped at 128 KiB before signature verification; streaming/body-length regression tests committed.
- The production-payment lockout remains active; this is a security improvement, **not** a successful payment, fully durable implementation or live deployment.

## 2026-10-16 — SQL repair and transactional adapter progress

- Discovered that `db/migrations/0002_ppp_atomic_payments.sql` had an **invalid, truncated payment-digest expression and duplicated trailing SQL after its first COMMIT**. Repaired the migration in commit `3eba0bbb1`. Earlier claims that 0002 was ready to apply are superseded; the corrected SQL still requires a real PostgreSQL staging run.
- Added a dependency-free structural migration preflight (`scripts/check-sql-migrations.mjs`), five negative/positive `node:test` fixtures, and an extra PostgreSQL CI step. A local reproduction of the preflight tests passed 5/5; inspected both migrations' actual GitHub contents and saw one BEGIN/COMMIT pair and balanced function delimiters. **No live PostgreSQL syntax/execution proof.**
- Added `src/lib/orders/postgres-transactions.server.ts`: parameterized transaction-local tenant context, rollback/release safety, atomic create-order SQL function call, durable Clover checkout-session association, and recorded-payment SQL function call. Added mocked database transaction/identity/redirect tests. **These functions are not yet wired into the existing synchronous in-memory order path or any real database pool**; `ordersPersistAcrossRestarts=false` and Clover live payment guard remain unchanged.
- GitHub Actions job provisioning issue #7 remains open; neither the app build nor the PostgreSQL test suite is confirmed green on this source.

## 2026-10-16 — fulfillment worker and webhook safeguards (source-only)

- Updated PostgreSQL migration `0002_ppp_atomic_payments.sql` to **reject reused idempotency keys** when immutable checkout intent differs (location, provider, customer reference, items, customer, order type, address or notes). `db/tests/atomic-payments.sql` now checks changed cart and changed location rejection.
- The production Clover webhook refuses to reconcile/retitle/print when the active order store is still in memory: a valid signed payment event receives retryable HTTP 503. Sandbox webhook tests remain explicit; a new regression test covers this production block.
- Added `0003_ppp_fulfillment_leases.sql` and `db/tests/fulfillment-leases.sql`: RLS-scoped `claim_due_fulfillment` leases with per-claim UUID fencing tokens, `finish_fulfillment` with controlled title retry and print-after-title, and `quarantine_expired_prints` to require operator review for ambiguous physical prints. SQL is wired to the PostgreSQL CI job, but **has not run on a real database**.
- `src/lib/orders/postgres-transactions.server.ts` now includes typed, injected-pool claim/complete/quarantine primitives with unit tests. These are **not** a running worker, real provider integration or live payment backend.
- Structural source readback: migrations 0001/0002/0003 each have one top-level BEGIN/COMMIT and balanced function delimiters. GitHub Actions continues to fail without an allocated runner; no successful build, real SQL probe, production payment, or deployment is attested.

### 2026-10-16 — provider-aware worker source added

`src/lib/orders/clover-fulfillment-worker.server.ts` now implements **one opt-in batch** of paid-order/reconciliation work using the injected PostgreSQL pool: it reads the tenant-scoped PAID Clover order, verifies session and payment ID against the durable outbox, reads Clover provider state before touching a title/print, titles when necessary, skips already-printed orders and quarantines uncertain print outcomes. `src/lib/orders/__tests__/clover-fulfillment-worker.test.ts` adds mocked tests for title already present, incorrect payment association, already printed, uncertain print and expired-print counts. This source does **not** register a scheduler, live endpoint, verified TAKATAK tenant resolver or database connection; it has NOT executed on a GitHub runner or been deployed.

## 2026-10-28 — Mobile menu, Clover modifiers and project-history handoff

- Two simultaneous 28 Oct GitHub agents detected; preserved their commits rather than repeating edits: `b927e59f8` fixes category-chip scroll/jump/sticky rail; `b88ec0f62` fixes required-choice modal scroll; `747cb837c` reduces staggered mobile grid lag; `a9389f835` orders real Clover groups (base choice, sauce, garnish, beverage, trio, combo, extras); `c88097721` adds tests. All must be verified against a deployed exact SHA and real mobile interactions.
- CI has **assigned GitHub-hosted runners**. Run `40364935041` successfully built Nitro and typechecked, then stopped on 25 Prettier errors; PostgreSQL preflight failed one malformed Node fixture (4/5 pass). Fixed the fixture and moved its Node-only test out of Vitest discovery in commits `004e9c9`, `e1d64aa`, `9702122`; complete green CI still not proved.
- Historical evidence from 26 Oct: `48c00a4` hydration fix was verified deployed to native Coolify on Contabo vps2. A newer live SHA was **not** verified during this audit. A public HTTP check from this environment could not access `/menu` or `/healthz`.
- Google Drive PPP project handoff now at https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and detailed GitHub note at [docs/agent-notes/2026-10-28-menu-clover-audit.md](agent-notes/2026-10-28-menu-clover-audit.md). Preserve owner-approved completed yellow Canva exports (issue #18) and the prepared-but-not-injected Clover secrets.

## 2026-10-28 — Verification update: full CI green after menu and Clover changes

- **GitHub Actions [40639386985](https://github.com/takatakca/pppmtl/actions/runs/40639386985) finished SUCCESS on commit `23043b539acdea63385d56bb3da6d31b2959c96e`.** The quality job passed Bun install, Nitro Node build, TypeScript, ESLint/Prettier and the complete configured application test suite. The database job passed migration structural preflight, PostgreSQL 16 migrations 0001–0003, limited-role tenant isolation, atomic payment and fulfillment-leasing SQL probes.
- The last SQL blocker was malformed `DO $` / `$;` in `db/tests/atomic-payments.sql`, repaired at `23043b5`; the preceding Node fixture missing `$$` was repaired at `74e1767`. Targeted source Prettier run `40639106678` successfully committed `783fe3e`.
- Green CI **does not prove interactive mobile behavior, a new live Coolify release, connected Clover merchant credentials or real transactions**. Source-only runtime and payment release gates #5/#6 remain in place; keep testing on the verified deployed SHA before reporting customer-visible success.

## 2026-10-28 — Second pass: menu-to-cart integrity (verified source)

- Advanced the owner-requested menu QA beyond scroll/visual work: `checkSelections` now rejects malformed JSON modifier values without throwing, and `canAddCartLine` gates the cart with current Clover required groups, availability, selected store and 1–50 safe integer quantity. Restored carts and reorders are checked/re-priced; reorder no longer mutates the live React state array. Mobile item dialogs reset to the first product choice on product swap and contain scrolling; cart has Escape and 50-unit limit.
- Additional tests exercise genuine PPP pita modifier requirements and malformed/null selections. Static snapshot check covered **175 items and 218 Clover groups**, finding zero missing references or groups whose available choices fell short of the required minimum.
- **CI proof:** GitHub Actions [40644711329](https://github.com/takatakca/pppmtl/actions/runs/40644711329) = SUCCESS on source SHA `3a584d6d8664d8621274618d04aa1367a3ffedef` (Node build, TS, lint, Vitest, PostgreSQL 16 migrations/tenant/payment/worker probes).
- **Not proven:** actual live Coolify SHA, mobile touch behavior, live Clover merchant/API, production DB/TAKATAK auth and paid checkout. Previous fail-closed payment gate remains. Full dated audit: [cart reliability notes](agent-notes/2026-10-28-cart-reliability-audit.md).

### 2026-10-28 — Runtime checkout API guard completed

Additional safe-request validation in `src/lib/orders/order-service.ts` and `src/lib/orders/orders.functions.ts` prevents malformed, null or oversized incoming browser checkout JSON from being dereferenced or reaching `createOrder` before server checks. Tests cover missing customer, wrong field types, invalid lines and >100 lines. **GitHub CI [40645275982](https://github.com/takatakca/pppmtl/actions/runs/40645275982) succeeded on code SHA `db58af73e7c1c42d3d261772195eb28de918a5c9`**, including all configured application tests and PostgreSQL 16 probes. This is not proof of an Oct 28 live Coolify rollout or paid Clover checkout; production prerequisites remain pending. See [full technical audit](agent-notes/2026-10-28-cart-reliability-audit.md).

## 2026-10-28 — Saved-cart recovery and modal keyboard reliability (third pass)

- Browser restoration now uses `reconcileSavedCart` to revalidate/prune/reprice historical cart lines against current Clover snapshot; instead of silently removing obsolete items or choices, the UI displays a dismissible English/French/Spanish notice with removal/update counts and a Review cart action. Valid Clover choices are preserved.
- `src/lib/use-dialog-keyboard.ts` supplies Tab/Shift-Tab focus containment, Escape close and previous-focus restoration for item customizer and cart; related-item swaps no longer rerun dialog focus restoration. Confirm interactions on real mobile/browser devices separately.
- Regression tests cover real pita choices, changed prices/options, invalid stores/items/quantities and malformed saved JSON. **GitHub CI [40646740316](https://github.com/takatakca/pppmtl/actions/runs/40646740316) SUCCESS for source SHA `297c0f9e2d4a657228638f90d7a0f5c5546acdd3`**, full app and PostgreSQL 16/RLS/payment/worker tests.
- No verified live Coolify image revision, device QA, production persistent orders, live Clover provider credential/merchant or production paid transaction. Existing payment safety gate remains intact. [Technical note](agent-notes/2026-10-28-cart-reliability-audit.md).

## 2026-10-28 — Evening release safety audit and inventory isolation

- **Source security fix:** `src/lib/orders/order-service.ts` now rejects sold-out items and products not offered by the requested restaurant before order creation. Previous negative availability check was built from an already filtered `getItems(locationId)` map and could miss invalid items. Clover delivery is refused at the server validation boundary (pickup only), before creating an order.
- Incoming checkout fields/choice counts are bounded by length as defense against malformed or oversized JSON. New regression tests cover merchant-sold-out item, wrong-store item, delivery rejection before creation, and oversized input; existing forged webhook tests preserved.
- **CI proof:** [40648225513](https://github.com/takatakca/pppmtl/actions/runs/40648225513) SUCCESS at source commit `eff248a211680e96b0879e455bdadc219e963202` (Nitro build/TypeScript/lint/tests and PostgreSQL 16 RLS/payment/worker). Additional admin auth guard commits `77555eb`, `8ce7481`, `2ea9781`, `28fbf21` reject malformed/oversized administrator credential payloads, with tests; check latest CI before claiming those commits individually verified.
- **Release decision:** site/UI source can be submitted to the already-authorized Coolify auto-deploy path only after verifying actual production SHA/health and mobile smoke; **paid checkout NO-GO** while in-process orders, unverified DB/merchant credentials and missing TAKATAK tenant scope remain. Read [evening release gate](agent-notes/2026-10-28-release-security-gate.md).

## 2026-10-28 — New guest order input/security CI proof

The guest read/list/cancel functions now refuse malformed/oversized runtime JSON before field access and only allow signed HttpOnly receipt grants as before. Oversized guest receipt/admin cookies fail verification early, with tests for valid and invalid cookies. Exact source CI 40740449073 on df190758e and 40740927778 on 762972778 both SUCCESS, with application and PostgreSQL 16 jobs green. Latest known pre-change main 82a1feb7 had CI 40660324160 green. Not a verified Coolify deployment; live payment remains blocked by in-memory storage and #5/#6/#13.


## 2026-12-08 07:44 EST — CI certification confirmed; isolated browser test blocked

Fresh GitHub readback confirms PR #36 head remains f9290fda0b88055d44038faec04b352e2993b0af, OPEN, DRAFT, mergeable, UNMERGED. Run 48055417348 (workflow run 563) is COMPLETED SUCCESS on this exact SHA. Both jobs are completed/success: “Typecheck, lint, tests and server build” and “PostgreSQL schema and tenant isolation”. This certifies the CI suite on f9290fda; it does not certify browser interaction or production LIVE behavior.

Step 1 browser test attempt: Vercel preview lookup for repo/branch/SHA reports no Vercel project linked to this repository/commit, therefore no isolated preview deployment URL exists to open. Opera Browser Connector returned UNAVAILABLE / Browser not connected. No browser interactions were performed and no production site was opened. Do not claim browser tests passed. Required prerequisite: owner reconnects Opera (“Allow AI connection”) and provides/links an isolated preview environment (or authorizes a dedicated preview deployment after a project is linked).

Voice code reviewed, not changed in this pass: current /order uses SpeechRecognition for transcript capture; it asks user to confirm search, then ItemSheet manually selects options and requires a second click to add. Voice parser identifies modifier mentions only as hints; it does not apply options via spoken command. Compound requests matching multiple catalog items return ambiguity, not a multi-line order. Related-item copy still says “One tap adds it to the same order” although the paired item now opens review; fix is outstanding. Therefore fully voice-driven option selection/confirmation and complex multi-item sequencing remain incomplete. No browser/E2E certification.

Competitive analysis not refreshed in this pass because the ordered isolated-browser prerequisite is blocked; existing Pizza Pizza comparison remains historical and must be revalidated from current public sources before being treated as current.

No merge, deployment, Rewards activation, Clover merchant mutation, payment, or TERMINÉ email. Next: restore isolated browser access and preview, run browser scenarios (voice product exact/ambiguous, option speech, read-back, confirm/cancel, multi-item sequence, cart totals, keyboard/manual fallback); then implement and test voice option commands and multi-item confirmation queue; update Pizza Pizza competitive comparison with current evidence; rerun CI for any new source SHA. Existing owner gates remain: Rewards Matt/LOY4LTY, Schedule owner UX/config, Group invite/permissions/consolidated cart/payment/cancellation, production SHA/DB/backup/webhook/authorized real transaction.


## 2026-12-08 08:06 EST — PPP Voice, acquisition and privacy increment (no production action)

PR #36 is OPEN, DRAFT, mergeable, UNMERGED. Exact source head before this documentation pass: c97672eb0d21752c2e600587404c4b72bac49b5e. Exact-head GitHub Actions run 48069026977 (run 589) is COMPLETED SUCCESS 2/2 on c97672eb: Typecheck, lint, tests and Nitro server build PASS; PostgreSQL schema/tenant isolation PASS. Vitest: 35 files passed, 4 skipped; 312 tests passed, 14 skipped. The Voice parser's focused suite previously passed 17 tests on run 48067783598. Run 48068702033 on prior head abaa801f failed only Prettier in account_.sign-up.tsx; fixed in c97672eb and recertified by run 48069026977.

CI SHA synchronization (each result applies only to its listed SHA):
- f9290fda — run 48055417348 — PASS 2/2.
- 522bbf47 — run 48062838860 — PASS 2/2 (documentation pass).
- 04b2aef2 — run 48067783598 — PASS 2/2 (Voice batch parser, per-item queue, spoken option selection/read-back/confirm/cancel; 17 Voice tests; 312 passed / 14 skipped).
- cda2e588 — run 48067999371 — PASS 2/2 (browser-language default; explicit visitor selection remains persisted).
- a21d476e — run 48068073633 — PASS 2/2 (bilingual privacy-policy contact names Pierre Lévesque).
- 517263e8 — run 48068486338 — PASS 2/2 (PPP floating support shortcut + persistent cookie preference controls; 312 passed / 14 skipped).
- c97672eb — run 48069026977 — PASS 2/2 (persistent welcome-popup suppression after successful signup/member session; 312 passed / 14 skipped).
- Any new SHA created by this handoff documentation update still needs its own CI readback; do not inherit the above results.

Implemented in PR branch:
1. Voice command parser accepts exact catalog items in sequence, supported EN/FR/ES item aliases and quantity words/digits; modifier mentions are scoped to each line. Ambiguous catalog matches never auto-select. Each line is queued for separate ItemSheet review.
2. ItemSheet accepts spoken modifier names, preserves Clover modifier min/max validation, provides spoken read-back of item/quantity/options/total, and supports spoken confirm/cancel. Confirmation requires the item review step; each queued line must be confirmed individually. Cancel item skips the current line; “cancel order” clears the whole pending queue. Manual interaction remains available. No speech-triggered payment or order submission.
3. Corrected paired-item copy: no false “one tap adds” claim.
4. Browser language is the default when no explicit language choice exists; visitor selection is persisted. EN/FR/ES selector already exists.
5. Added floating PPP help shortcut above the mobile cart bar/desktop cart CTA. Positioning is code-reviewed but not mobile-browser verified.
6. Added trilingual cookie preference controls, stored in localStorage with necessary/analytics/marketing choices and a reopen-settings control. No optional analytics destination or marketing-cookie provider is currently wired; analytics.ts is a local semantic-event stub only. Do not claim third-party tracking consent integration is active.
7. Bilingual FR/EN privacy policy now identifies Pierre Lévesque as privacy officer; data deletion remains a manual email request, not an automated in-account workflow.
8. Successful sign-up and authenticated member session now persist a joined marker so the welcome popup does not reappear on later sessions. Latest exact-head CI is green.

Competitor: created docs/COMPETITIVE_ANALYSIS.md with public Pizza Pizza ordering, favourites/reorder, scheduling, group ordering, Pizza Assistant voice and Club 11/11 benchmark. Do not copy competitor reward economics.

Owner / provider gates still open:
- Browser tests: Opera Browser Connector previously returned “Browser not connected”; Vercel lookup found no linked PPPMTL project/isolated preview. Do not bypass, open production, or claim browser/mobile verification. Matt must reconnect Opera (“Allow AI connection”) and provide/link an isolated preview.
- New-customer discount: no approved amount or coupon rule found in the project notes. Do not invent an amount or display an offer. Account backend remains backendEnabled=false; sign-up/real coupon redemption are not live. Need approved amount and server-side first-order eligibility/validation before activation.
- Privacy rights: data-deletion page offers email request and 30-day manual process; automated data access/correction/deletion is not certified. Cookie preferences are persisted, but no optional cookie providers are active.
- Rewards remains disabled pending Matt's written economics approval and LOY4LTY readiness.
- Schedule and Group remain blocked by owner decisions/provider contracts documented in the existing handoff.
- Production deployment SHA, real database/backup restore, webhook and authorized real transaction are not verified.

No PR merge, deployment, production mutation, Rewards activation, Clover merchant mutation, real payment, or TERMINÉ email. Next: update GitHub + Drive notes for this pass; wait for CI on the final documentation SHA; then resume only after isolated browser/preview is available and owner inputs are supplied.


## 2026-12-08 08:06 EST — Spanish modifier voice support; latest code certified

PR #36 remains OPEN, DRAFT, mergeable, UNMERGED. Latest code SHA 0abdf89f72390a12ae62b9117a13df6ba7196026 is certified by exact-head run 48069959103 (run 596) COMPLETED SUCCESS 2/2: Nitro build, TypeScript, lint, Vitest and PostgreSQL schema/tenant isolation all PASS. Vitest: 35 files passed, 4 skipped; 313 tests passed, 14 skipped. Voice suite: 18 tests passed, including Spanish spoken modifier aliases. The immediately preceding documentation SHA 9c0e53bdedaf6a626b7c9704deda3161bde8f8d8 is certified by run 48069289743 SUCCESS 2/2.

Additional trilingual Voice increment:
- ModifierChoice / ModifierGroup support optional Spanish labels; modifier choices support optional Spanish speech aliases.
- Added a conservative Spanish option dictionary for common catalog modifiers (e.g. bacon/tocino, extra cheese/queso extra, onion/cebolla, mushrooms/champiñones, olives/aceitunas, fries/papas fritas).
- Spoken option matching uses the item's own Clover modifier choices and only matches known labels/aliases. The item review and Clover min/max rules remain authoritative.
- ItemSheet displays optional Spanish modifier labels/aliases and read-back uses the visitor language. EN/FR/ES item names, aliases and quantities remain supported.
- Added a Spanish modifier test; voice-order.test.ts now has 18 passing tests.

SHA table:
- f9290fda — run 48055417348 — PASS 2/2.
- 522bbf47 — run 48062838860 — PASS 2/2.
- 04b2aef2 — run 48067783598 — PASS 2/2 (Voice multi-item/per-item flow; 17 Voice tests).
- cda2e588 — run 48067999371 — PASS 2/2 (browser language default).
- a21d476e — run 48068073633 — PASS 2/2 (Pierre Lévesque privacy officer).
- 517263e8 — run 48068486338 — PASS 2/2 (support bubble + cookie preference controls).
- c97672eb — run 48069026977 — PASS 2/2 (signup/member welcome-popup suppression).
- 9c0e53bd — run 48069289743 — PASS 2/2 (documentation sync).
- 0abdf89f — run 48069959103 — PASS 2/2 (Spanish modifier aliases/labels; 18 Voice tests; 313 passed / 14 skipped).
Any new SHA created by this handoff documentation update needs its own CI readback; never transfer a pass to a different SHA.

Still blocked:
- Browser/mobile verification: Opera Browser Connector disconnected; Vercel lookup found no linked PPPMTL project/isolated preview. Do not bypass or touch production. Owner must reconnect Opera with “Allow AI connection” and provide/link an isolated preview.
- New-customer discount: no approved amount/coupon rule in GitHub/Drive notes; do not invent or display a discount. backendEnabled=false, signup/coupon redemption not live; owner-approved amount and server-side first-order validation required.
- Privacy rights remain manual via email deletion request; automated access/correction/deletion is not certified. Cookie choices are stored, but optional analytics/marketing providers are not active.
- Rewards remains disabled pending Matt's written economics approval and LOY4LTY readiness. Schedule and Group remain owner/provider gated.
- Production SHA, DB/backup restore, webhook and authorized real transaction remain unverified.

No merge, deployment, production mutation, Rewards activation, Clover merchant change, real payment, or TERMINÉ email. Next: synchronize GitHub/Drive handoff for this Spanish Voice pass; wait for CI on the resulting documentation SHA; resume browser testing only after the owner gate is cleared.


## 2026-12-08 10:04 EST — Voice parser safety fixes, exact-head CI certified

PR #36 remains OPEN/DRAFT/UNMERGED; latest code SHA d7fc25a6d23e801f7356e13ba89a12ac5ed53238. Exact-head GitHub Actions run 48092191341 (run 615) COMPLETED SUCCESS 2/2: TypeScript, lint, Nitro build, Vitest and PostgreSQL schema/tenant isolation. Vitest: 35 files passed, 4 skipped; 322 tests passed, 14 skipped. Focused src/lib/voice-order.test.ts: 27/27 passed.

Voice changes:
- Catalog product/alias matching now requires whole-word boundaries, preventing substring false matches.
- Every bounded occurrence is retained, including repeated instances of the same product; each line has its own quantity and option review.
- Explicit negations (no, not, without, sans, sin, pas de / pas d) suppress positive modifier suggestions.
- Every unmatched word in a product segment or prefix causes an unmatched/clarification path; no partial recognized order is returned if an unknown product phrase remains.
- Numeric quantities 1–20 remain accepted; unknown text is not guessed.
- Added regressions for partial product words, repeated identical items with separate options/quantities, five negation forms, unknown product in a compound order, unknown trailing text. Existing FR/EN/ES, multi-item, cancel, confirm and quantity tests remain passing.
- Options are still suggestions only; Clover modifier constraints and explicit item confirmation remain authoritative. No cart mutation or payment is performed by the parser.

CI history for this increment:
- 48089688912 / 48089812718 / 48090159980 / 48090347681 / 48090642870 / 48090888490 / 48091142867 / 48091394552 / 48091688764 were intermediate failures while fixing formatting, suite placement and numeric quantity recognition; do not use as certification.
- Final exact SHA d7fc25a6 is certified only by run 48092191341 SUCCESS 2/2.

Documentation SHA 1993d65f1b3486b2b461d90c2848ff044da7cc0d is separately certified by run 48077312033 SUCCESS 2/2.

Still blocked / not certified:
- Opera Browser Connector disconnected; Vercel TAKATAK authorization previously 403; isolated preview unavailable. Browser/mobile acceptance tests NOT RUN. Matt must reconnect Opera with “Allow AI connection”, authorize the Vercel team, and provide an isolated preview URL whose served SHA is verified.
- No production deployment or served SHA verification for this code; no merge.
- Rewards requires Matt's written commercial approval and LOY4LTY readiness. Schedule and Group remain gated.
- New-customer discount amount/coupon rule remains unapproved; do not invent.
- Automated privacy access/correction/deletion and live optional analytics/marketing consent remain unverified.
- No real payment, merchant configuration change, Rewards activation, merge, deployment, or TERMINÉ email.

Next: keep browser acceptance blocked until Matt's access actions; certify the new documentation SHA created by this handoff update separately.


## 2026-12-08 10:22 EST — PPPMTL continuation: Voice regression + downstream module audit

PR #36 remains OPEN / DRAFT / UNMERGED. Voice source head `3f71852e6a0f5e394f21c2bc6ecf483c9bdd895d` is certified by exact-head GitHub Actions run `48096490260` (run 621), overall SUCCESS 2/2. TypeScript, lint, Nitro build, Vitest and PostgreSQL schema/tenant isolation passed. Vitest: 35 files passed, 4 skipped; 325 tests passed, 14 skipped. Focused `src/lib/voice-order.test.ts`: 30/30 passed.

Voice/cart safety increment:
- Added `ensureChoiceSelected` in `src/lib/modifiers.ts`; spoken modifier selection now preserves a choice already selected by a required default rather than toggling it off.
- `ItemSheet` uses the helper both for queued voice hints and live spoken option selection.
- Added regressions for already-selected default preservation, mixed positive + negated options ("without bacon and extra cheese" keeps cheese only), and whole-word modifier boundaries.
- Existing Voice parser regression coverage remains: complete-word product matching, repeated identical products as separate lines/quantities, negation handling (no/not/without/sans/sin/pas de), unknown product phrase clarification, EN/FR/ES quantity and aliases.
- UI source review: multi-line command creates a queue; each line gets its own ItemSheet; manual item review/confirmation or a second spoken "confirm" adds only the current line; "cancel" closes/skips current line and advances; "cancel order" clears the queue. Required modifier validation remains. No voice path invokes checkout or payment. This is source review + CI, NOT browser acceptance.
- Cart review remains a visible CartPanel with editable quantities/removal and a published-price subtotal; checkout is not voice-triggered. No live order/cart transaction was executed.
- Browser/mobile UI E2E still NOT RUN: Opera is disconnected and Vercel access previously returned 403; no isolated preview URL with matching SHA is available. Owner must reconnect Opera and authorize Vercel/provide isolated preview before any browser verification. Never use production as test target.

Rewards audit (PPP + separate `takatakca/LOY4LTY`):
- PPP `/rewards` remains a truthful FR/EN/ES placeholder: no points accrual/tracking and no registration. PPP customer repository still `backendEnabled=false`; no PPP-owned customer DB/ledger is permitted.
- LOY4LTY's main `config/app.config.json` still says `portalStatus: "draft"`; its README records historical Clover submission PENDING (Nov 10/13), not a current portal status. LOY4LTY issue #5 remains OPEN (release gate).
- LOY4LTY source awards on Clover `P CREATE` only; refund reversals are explicitly unfinished. Phone capture during payment/device checkout is not verified; current earn path requires a phone already attached to the Clover customer/order. No current Clover installation, webhook auth, Food Hub bridge configuration, merchant acceptance or portal review state was verified.
- Code defaults currently show 1 point/$, 5 cents/point, 100-point minimum; these are not treated as Matt's current economic approval. Before activation obtain written approval for earn rate, point value, redemption minimum, expiry, eligible items/locations, liability, customer terms, refund reversals and merchant/device rollout. No points, redemptions, subscriptions, Clover writes or activation performed.

Schedule:
- No `scheduledAt` / slot field found in PPP order contract or route, and no schedule route. Checkout supports pickup/delivery only. Existing notes identify Clover native Online Ordering as possible future route, but PPP merchant enablement, actual OLO URL/device routing and owner UX choice are unverified. Alternative requires approved server-side timezone/hours/closures/prep-time/slot-capacity/cutoff/payment/cancel/refund/provider contract. No fake date picker or merchant configuration changed.

Group:
- No group-cart, invite token, contributor, or group session persistence implementation found in PPP. Before building: Matt must approve participant permissions, invitation/expiry, cart merge and live price/modifier revalidation, single payer/payment ownership, split-payment expectation and cancellation/refund rules. Must use tenant-scoped durable service; no shared localStorage workaround. No Group implementation/activation.

Privacy:
- `public/privacy.html` is bilingual FR/EN (not ES), last updated 21 Nov 2026; names Pierre Lévesque as privacy officer and support contact. `public/data-deletion.html` describes manual email-based deletion, identity verification and 30-day processing; paid orders/invoices retained up to six years for tax obligations. Automated data access/correction/deletion is not implemented or certified.
- `marketingPersistenceEnabled=false`; marketing preference toggles are local component state only and disabled as saved preferences. `StayInTheLoop` form prevents submit and explicitly says subscriptions are not saved. No optional analytics/marketing provider activation was verified.
- Privacy policy says optional account/rewards data may be collected, while accounts and Rewards are currently disabled. Flag this for privacy/legal-owner review before changing legal language; no legal policy change made. Cookie-preference storage is not certified by this pass.

Discount/acquisition:
- `/offers` derives discounts only from actual catalog `compareAtPrice > price`; it does not create coupon rules. Owner's 5 Dec browser evidence recorded 0 live discounts.
- Acquisition popup source explicitly says no coupon/no reward promise/no fake account creation; sign-up carries email to route but `backendEnabled=false`. No coupon endpoint or coupon redemption found. No approved discount amount, first-order eligibility or coupon terms found. Do not invent or display a discount; owner must approve amount, eligibility, expiry, stacking, location/item exclusions and server-side redemption/idempotency before implementation.

Drive:
- Google Drive was NOT reconnected or retried, per owner instruction. No Drive document was modified. GitHub notes below are updated; Drive reconciliation remains outstanding until an already-authorized access path is available without reconnecting.

Hard boundaries maintained: no merge, deploy, production test, merchant/provider change, account reopening, Rewards activation, payment, subscription, external Clover submission, or TERMINÉ email. Next: retain PR #36 draft; wait for CI on the documentation head; owner inputs/access required for browser E2E, Rewards economics/LOY4LTY portal, OLO Schedule, Group policy and privacy legal review.


## 2026-12-08 10:22 EST — final exact-head certification / handoff

Current PR #36 head `ffb8131730cc6d99779cd844e69fd96b64573070` is certified by exact-head run `48096935236` (run 624), COMPLETED SUCCESS 2/2. Both jobs passed: TypeScript/lint/Vitest/Nitro build and PostgreSQL schema/tenant isolation. Vitest: 35 files passed, 4 skipped; 325 tests passed, 14 skipped. Focused Voice suite: 30/30 passed. Source code SHA for the latest Voice/cart safety changes is `3f71852e6a0f5e394f21c2bc6ecf483c9bdd895d`, certified by run `48096490260` (run 621) SUCCESS 2/2; the subsequent run 624 also covers the same code plus all documentation commits.

PR #36 remains OPEN, DRAFT, UNMERGED. No merge, deploy, payment, Clover merchant mutation, Rewards activation, or completion email.

Drive: no reconnection or access attempt was made, as instructed. Google Drive note remains unreconciled. GitHub docs and WORKLOG contain the full state. Do not claim Drive sync.

Next owner gates: Opera/Vercel isolated preview for UI E2E; Matt's written LOY4LTY economic/customer-term approval plus current Clover portal/merchant/webhook/Food Hub bridge acceptance; native Clover OLO URL/enablement or approved scheduling contract; Group permissions/invite/payment/cancellation decisions; privacy legal review for policy/account-status mismatch; approved discount amount/eligibility/terms. No invented economics, schedule, group, consent persistence or coupon. Production and browser behavior remain unverified.


## 2026-12-08 11:45 EST — downstream module audit continuation

Fresh start state: PR #36 head `c0a8dca512caeff208d29bc7ea4f7a4cc79f13f2`, OPEN/DRAFT/UNMERGED; exact-head CI #626 run `48097365458` SUCCESS 2/2. Prior Voice certification unchanged (30/30; 325 passed / 14 skipped). Detailed audit: `docs/agent-notes/2026-12-08-downstream-module-audit.md`.

New evidence: official Clover webhook docs enumerate P=Payments CREATE/UPDATE/DELETE, but no separate refund webhook key and no guaranteed refund-specific P UPDATE payload/sequence. Clover Orders FAQ says refunded orders may show paymentState=Credited and `GET order?expand=refunds` exposes refund details. That is insufficient to implement reversals safely; LOY4LTY issue #5 explicitly requires authoritative fixtures and idempotency semantics first. No refund code, webhook subscription, merchant change or activation.

Schedule remains blocked: no PPP `scheduledAt`/slot contract. Existing Clover OLO is an external handoff and cannot receive the PPP cart; public docs reviewed do not establish future-slot semantics for this integration. No date picker or merchant changes. Group remains blocked on owner decisions and tenant-scoped persistence. Privacy policy/deletion pages still describe accounts/rewards and manual 30-day deletion despite PPP customer backend disabled; marketing persistence false; no cookie-preference component found. Legal review required, no policy edit. Discounts remain catalog compare-at only; no coupon service or approved terms.

Google Drive connector access request was declined; per owner instruction, no reconnect and no retry. No Drive note was read or edited; reconciliation remains open. No merge/deploy/payment/refund/subscription/Rewards activation/coupon redemption/browser production test/completion email. Owner gates and official source links are in the audit note.
