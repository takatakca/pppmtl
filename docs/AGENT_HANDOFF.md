## 2026-12-08 16:53 EST — PPP finalization continuation

**Exact GitHub state:** repository `takatakca/pppmtl`, release branch `main` at `1d368f1499d6cfc79580dfa879ba2acb037a6e18`. PR #36 remains OPEN / DRAFT / UNMERGED / mergeable on `feat/ppp-express-20261207`. Source commit `990352401c04e790b284de7872d1516c3f25ebef` is certified by exact-head CI run [48170116023](https://github.com/takatakca/pppmtl/actions/runs/48170116023), COMPLETED SUCCESS 2/2. TypeScript, lint, Vitest, Nitro Node build, PostgreSQL schema/migrations, limited application role, tenant isolation, atomic payments, fenced worker leases, durable Clover orders and courier dispatch all passed.

**Code-only fixes in this continuation:**
- `56cfe44` suppresses a spoken modifier suggestion when the same option is mentioned both positively and negatively (e.g. “with bacon and without bacon”); it does not guess customer intent.
- `54ddc7d` adds the regression test. Its first CI attempt (48169616303) failed only on Prettier formatting; exact lint output was read, the test was formatted in `54ddc7d`, and CI 48169903536 then passed 2/2.
- `9903524` removes the inert footer email-subscription form that displayed “Subscribe” while preventing submission and lacking a configured consent/persistence/provider path. It now states, in EN/FR/ES, that email offers are not yet available. No email was collected or sent.
- Earlier work on this PR already contains PPP Express, repeat-order safeguards, multilingual Voice item review/confirmation, the Pizza Pizza competitive analysis, and downstream audits. See `docs/COMPETITIVE_ANALYSIS.md` and `docs/agent-notes/2026-12-08-downstream-module-audit.md`.

**Public read-only observations (web crawl, not browser acceptance):** `https://pppmtl.com/`, `/order`, `/menu`, `/offers`, and `/gift-cards` returned crawlable pages. The menu reports 17 categories / 173 products; the order page shows pickup/delivery and the current menu; Offers reports 0 active reductions; Gift Cards explicitly says online purchase/delivery are inactive and no payment/card is sent. The public crawl still showed the old footer Subscribe form because the PR change is not deployed. `/healthz`, `/api/health/ready`, and `/rewards` were not accessible to the web crawler; that is NOT evidence of an outage or of successful health. No exact current Coolify runtime SHA was obtained.

**Not certified / blockers:** Opera Browser Connector remains disconnected and no isolated preview matching the PR SHA is available; browser/mobile acceptance was not run. Do not test against production. Production SHA, database connectivity and restore, signed webhook delivery/replay, merchant installation and a real Clover transaction/refund remain unverified. PPP customer backend remains disabled; Rewards remains a truthful placeholder and LOY4LTY is still draft / issue #5 open with refund-event and merchant-readiness gates. Schedule has no PPP `scheduledAt`/slot contract or verified per-location OLO activation/URL. Group has no tenant-scoped durable shared-cart/invitation contract and needs owner decisions. Privacy/data-deletion copy needs privacy-officer/legal review; no legal promise was changed. No approved coupon amount/eligibility/terms exists. Do not invent these capabilities or activate them.

**Safeguards:** no merge, deployment, production mutation, merchant/provider change, account reopening, Rewards activation, subscription, payment, refund, coupon redemption, external submission or completion email was performed. The competitor benchmark against Pizza Pizza is already documented; PPP's safe differentiators are multilingual item-by-item voice review, exact price/catalog revalidation, repeat/favourite flows and truthful feature availability—not copied loyalty terms.

**Drive:** prior Google Drive authorization request was declined and the project handoff says not to reconnect or retry that authorization. Read-only Drive project notes were reviewed; no Drive write is claimed in this entry. Reconcile the Drive journal only through an already-authorized write path if available; otherwise retain this explicit blocker.

**Next:** keep PR #36 draft. Run exact-head CI on the documentation-only head created by this handoff update. Owner actions required: reconnect Opera and provide an isolated preview; approve Rewards economics and LOY4LTY/merchant readiness; decide Schedule path and provide actual merchant evidence; approve Group rules; privacy officer/legal review; approve any discount terms. Then perform browser acceptance and separate production release certification. Do not send “TERMINÉ — PPP” until the project is genuinely complete and live.

---

# PPPMTL — AGENT HANDOFF (read first)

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


## 2026-12-08 06:28 EST — CI 48039013019 SUCCESS 2/2 on exact 2ded1d70. Voice increment b52cde49 adds explicit transcript review/confirm/cancel on /order before search; existing ItemSheet requires manual product/options/quantity and add action. This is partial, not full intent parsing, spoken option selection or read-back; new code CI and browser tests not certified. Next: add intent grammar, ambiguity handling, explicit item/options summary and regression tests; preserve manual payment. Rewards, Schedule, Group and production gates unchanged. No merge/deploy/email.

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


## 2026-12-08 02:53 EST — CI follow-up after PPP Express unit-test extraction. Run 48014760729 quality job failed only two Prettier formatting checks in src/lib/__tests__/ppp-express.test.ts and src/lib/customer/favourites.ts; PostgreSQL tenant/isolation job remained in progress at the time of inspection. Fixed both exact formatter findings in commits 2e416ac1 and 7211be5e. New exact-head PR CI 48015143673 on 7211be5e is queued (both jobs queued); latest helper/test changes are NOT certified yet. Previous 48007767821 on 58526442 remains fully green and is the last certified commit. Do not describe new helper changes as CI-passing until 48015143673 completes.


## 2026-12-08 02:53 EST — Resume PPP Express. Verified run 48007767821 SUCCESS on SHA 58526442: Typecheck, lint, tests, Nitro server build and PostgreSQL schema/tenant isolation all pass; all steps in both jobs green. Then continued Express implementation: added src/lib/customer/favourites.ts with pure add/remove and active-location/availability selector; wired PPPProvider and /menu to these tested helpers; expanded ppp-express.test.ts to cover dedupe, immutable removal, unavailable/unknown filtering and explicit unavailable TAKATAK backend boundary. Latest source commit 99cdbc05bb8ba78a29b46173ce57e9f6286abd9f. New CI 48014760729 is pending/queued at handoff; do not call latest code certified until green. No PPP-local customer DB, cross-device sync, rewards accrual, payment, production, Coolify or Clover changes. Rewards public page remains truthful placeholder; real loyalty points/rules need Matt's approval and TAKATAK customer API. Pizza Pizza competitor review (official pages/app listing, checked 2026-12-08): Club 11-11 published legacy mechanics 5% loyalty dollars, redeem after 5 purchases, 90-day redemption window; official program update says Club 11-11 is being retired for a new free points program and old balances will not transfer. Official app listing advertises saved/repeated orders, future pickup/delivery, saved addresses, delivery tracking and Pizza Assistant voice recognition; website exposes Group Ordering category. PPP opportunity: differentiate with TAKATAK tenant-scoped identity, transparent value/expiry rules, accurate location-aware order scheduling and group-cart permissions; do not copy competitor terms or implement without owner-approved economics and APIs. Next: wait CI 48014760729; complete Express component/reorder tests, then proceed only to safe schedule/group/voice foundations where existing checkout and provider contracts support them; hold rewards activation pending Matt. PR #36 draft and unmerged. No completion email.
Sources: https://www.pizzapizza.ca/for-you/club-eleven-eleven-learn-more/ ; https://www.pizzapizza.ca/club-11-11-program-update/ ; https://apps.apple.com/ca/app/pizza-pizza/id425026119 ; https://play.google.com/store/apps/details?id=com.pizzapizza.production ; https://www.pizzapizza.ca/catalog/products/group-ordering-68600


## 2026-12-08 02:03 EST — PPP Express follow-up. Latest source SHA 0bb40754955f66f363979ae35ca4047efea713a8 on feat/ppp-express-20261207 / draft PR #36. CI 48000263357 failed with 7 Prettier errors; corrected test formatting (3bc692d) and menu formatting (c0029f32 then 0bb40754 after CI showed one remaining Prettier error). CI 48007450516 on c0029f32 failed only one remaining Prettier error; PostgreSQL schema/tenant isolation job succeeded, TypeScript and server build succeeded, test step skipped because lint failed. Fixed final reported line. New exact-SHA CI run 48007672571 for 0bb40754 is QUEUED (PostgreSQL job queued); not certified yet. PPP Express section in /menu displays available localStorage favourites for selected location, links to existing product customizer, and states browser-only storage in EN/FR/ES. Existing order history reorder uses validated reorderToCart; no new reorder feature code. FavoriteRepository list/add/remove remain unavailable because PPP-local customer DB is prohibited and no scoped durable TAKATAK favourites API verified. No production/Clover/Coolify/merge. Next: wait for run 48007672571; if pass, add meaningful UI/reorder tests, then proceed Rewards. Keep PR #36 draft. 0/5 certified; email not sent.


## 2026-12-08 02:03 EST — PPP Express continuation. Branch feat/ppp-express-20261207, PR #36 draft; source implementation commit 63bff4d, regression test commit b1fbf6d, lint fixes 3bc692d and c0029f32. CI run 48000263357 failed only on 7 Prettier errors (PostgreSQL tenant isolation PASS, server build PASS, typecheck PASS); fixed formatting in test and menu files. New CI run 48007450516 on c0029f32 is IN_PROGRESS at handoff; do not claim green. PPP Express menu shows available local favourites for selected location, links to existing product customizer, explicitly says local browser only in EN/FR/ES. Existing order-history Reorder/reorderToCart already validates current catalog, modifiers, quantity and uses current menu prices. FavoriteRepository remains unavailable by deliberate contract: PPP customer database prohibited; TAKATAK OAuth customer identity exists in source, but scoped durable favourites API is not yet available. No new server persistence implemented. PR remains draft/unmerged; main, production, Clover LIVE, refunds, Coolify unchanged. Next: obtain final CI result for latest SHA, add UI/reorder regression tests, then PPP Rewards only after Express certified. Matt's commercial reward conditions and any real payment/refund/Coolify action remain owner-only. No TERMINÉ email.


## 2026-12-08 01:10 EST — PR #36 draft: local-only PPP Express menu rail, available favorites at selected location, product customization, FR/EN/ES local-only notice. Source commit 63bff4d2862336c86ef3cbcce7f646d49203f8ab; two regression tests committed b1fbf6d3bcea189b89f77e8669be88ee76c9f412, reread. Exact test SHA pull_request workflow lookup returned zero runs; CI not certified. Tests cover disabled repository and unknown catalog ID, not full UI. TAKATAK identity contract prohibits PPP customer DB; cross-device sync remains disabled. No merge, production, Clover or Coolify change. Next: verify CI, improve UI/reorder regression coverage and only then Rewards. 0/5 certified; no completion email.


## 2026-12-05, 21:29 HE — Deals / Rewards LIVE, PR #34 / issue #35 CLOSED (owner browser evidence)

**Source-of-truth closure, supersedes the earlier pre-deployment notes immediately below.** Matt personally opened `https://pppmtl.com/` in a browser **5 Dec 2026 at 21:29 HE (America/Toronto)** and confirmed the homepage nav **Deals → /offers** and **Rewards → /rewards**. Both destination pages loaded successfully.

| Nav | Old target and defect | Corrected route | Owner-observed live content |
|---|---|---|---|
| Deals | `#deals`, no matching section (promotions rail uses optional `#offers`) | `https://pppmtl.com/offers` | Page title **Offers & Deals \| PPP Pizzeria NDG Montréal**, heading **DEALS ON NOW — 0 ITEMS**, no discounts running |
| Rewards | `#rewards`, homepage-only anchor, not an independent route | `https://pppmtl.com/rewards` | Page title **PPP Rewards \| PPP Pizzeria Montréal**, heading **REWARDS ARE ON THE WAY**; no points earned/tracked and registration unavailable |

PR [#34](https://github.com/takatakca/pppmtl/pull/34) **merged to `main` at `2e8ec2dd45663026d841d942bc5481b43a4c31e7`**. Quality and PostgreSQL source CI [47598122336](https://github.com/takatakca/pppmtl/actions/runs/47598122336) passed on PR head `ac8f4cc24b8adb3bb5db074bc5f62c4b418a632e`; post-merge CI [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) passed on the merge SHA. The source changes cover desktop/mobile header links, a truthful public rewards page (FR/EN/ES), footer, homepage CTAs, promo ticker, and regression tests. No payment/secret/DB/DNS changes. Release-verification issue [#35](https://github.com/takatakca/pppmtl/issues/35) **closed as completed** with the owner's timestamped evidence.

**Attribution/scope:** This is a direct **owner-confirmed live functional deployment**, not an independently captured `/healthz` response or raw Coolify running SHA. The visible link/content fixes prove the new behavior is served; **no new exact runtime SHA was read by this agent**. Do not reopen #35 solely because the earlier tool/crawler could not access the new routes. This closure does not certify a paid Clover transaction, refunds, receipt/printing, or production DB backups; track those separately.

**Next:** preserve the now-working links and closed-account policy; separately validate merchant-authorized payment/refund, durable backup/restore, and operational integrations before claiming whole-platform production readiness. The full chronology is in WORKLOG.md and the existing [Google Drive project journal](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit).

---


## 2026-12-05 — Current security follow-up and documentation reconciliation (GPT-6)

Re-read current `main` at start: `1ce5e0d21f162bb4f0dedfe52e8e1d5162d1d651` (PR #33 merged), CI [47589551658](https://github.com/takatakca/pppmtl/actions/runs/47589551658) SUCCESS, no open PRs/issues. Full branch listing contains working/historical branches; preserve Lovable git history and other agents' code. Read `AGENTS.md`, `WORKLOG.md`, handoff, canonical docs and pre-existing project Google Doc.

**Important factual correction to the older October handoffs:** `src/lib/orders/database.server.ts` now configures a runtime PostgreSQL pool when `DATABASE_URL` exists; `durable-orders.server.ts` implements transactional order persistence and Clover webhook/outbox state, while `order-store.server.ts` is a bounded *cache*. The current checkout readiness also requires Clover merchant, checkout, webhook and REST credentials. Do not repeat the October blanket claim that no durable adapter exists, or the opposite unproven claim that production credentials, paid transaction, title/print/refund and backups are fully verified.

**Project Drive evidence already present before this task:** the existing [PPPMTL technical Google Doc](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit) contains a Codex entry dated **5 Dec at 19:47 Montréal**, reporting a live exact-SHA match on `https://pppmtl.com/healthz` to `1ce5e0d`, repeat network/browser check, 39 built homepage assets, `/marques/ppp` redirect, mobile guest cart/checkout in FR/EN/ES with $19.49 display, **no submitted or paid order**. This current session could read the menu from a crawl but could not independently fetch live `/healthz`; do not invent a newer Coolify running SHA.

**Verification completed after the initial handoff:** exact new source SHA `b548b0dd1b6cbdf926cd6fd0cf192090e3c2ab82` passed BOTH GitHub CI jobs in [47597321884](https://github.com/takatakca/pppmtl/actions/runs/47597321884) (Nitro, TypeScript, lint, security/app tests, PostgreSQL 16). The existing PPP technical Google Doc was appended successfully. The shared central TAKATAK live journal refused append operations with HTTP 400 `FAILED_PRECONDITION` on revised and unguarded writes; did not overwrite it. **Current GitHub code/notes HEAD after this entry must be checked independently.** Prior Codex proof of deployed SHA `1ce5e0d` is not proof the new source code is deployed.

**New source delta:** client receipt `OrderView.paymentUrl` previously returned an unpaid order's raw Clover URL, despite the durable DB checkout-session attach already requiring HTTPS `clover.com` host. Commit `55c32b559684b25767136fc388f9da14581918ac` introduced pure `src/lib/orders/payment-links.ts` `safeCloverCheckoutUrl` (HTTPS, exact Clover registrable domain/subdomain, no embedded userinfo, max URL length). Commit `0e345fb7c63b09aa3bf4ccf8b6c3494c369f263f` applied it to the read-only receipt projection. Commit `b548b0dd1b6cbdf926cd6fd0cf192090e3c2ab82` adds regression tests against malicious, deceptive and malformed URL destinations while allowing real Clover-hosted URLs. BMO `interac.payUrl` remains separate and unmodified. No payment request, credential, merchant data or production setting was changed. Source CI [47597321884](https://github.com/takatakca/pppmtl/actions/runs/47597321884) was running at note-authoring time; verify its conclusion before release.

**Next:** verify exact new HEAD source CI; inspect authoritative deployed SHA in Coolify or `/healthz` *after* normal native deployment. Test a guest flow up to—but not through—a paid transaction unless owner approval and merchant reconciliation is available; verify production DB, HMAC, queue, outbox and controlled refund separately. Preserve latest open/closed accounts/gift card/BMO operational decisions. See `docs/DEPLOYMENT.md`.

---


## 2026-12-05 — Production release identity (Codex)

PR #32 merged at `389d7112` and its 39 hashed homepage assets match CI. The live storefront serves the guest copy. The checkout journey reached the Clover payment option, total $19.49. The owner requested verification up to checkout only. The newly deployed health response reported a null build SHA, so the server now checks Coolify's `SOURCE_COMMIT` at runtime when the build lacks a revision. Follow the release PR for the actual public response after merge.

## 2026-12-05 — Customer storefront verification (Codex)

Base main was `ebcad495`. Production returned 200 on the storefront, menu, health and mobile
catalog. The catalog advertised 173 items in 17 categories, card enabled and Interac disabled.
The PPP brand alias returned 404 and the homepage promoted closed accounts. This branch fixes
both and adds the build revision to the public health response (`null` if unavailable).
Implementation `0e2f03e` passed [PPPMTL CI 47588614878](https://github.com/takatakca/pppmtl/actions/runs/47588614878). Follow [PR #32](https://github.com/takatakca/pppmtl/pull/32) for deployment and subsequent checks.
Check the merged SHA against `/healthz` and follow the PR for CI and live checkout evidence.
A card-enabled catalog alone does not attest a payment, printed ticket or refund.

## 2026-11-21 (later) — Native MontrealHub app in mobile/ (Claude, branch claude/montrealhub-native)

Real native app (Expo SDK 57, React Native) for iOS + Android in `mobile/`, same recipe as BesoinAvocat's
`mobile/`. Same package `com.pppmtl.montrealhub`, version 2.0.0 / versionCode 100, so it can later REPLACE the
PWABuilder wrapper as an update. Do NOT upload it while the wrapper is in review at Google Play / Amazon.
Site side (needs a deploy of main): `src/routes/api/mobile/v1/` (catalog GET; orders check/place/status/cancel POST),
`src/lib/mobile/*.server.ts`, `public/app-return.html` (Clover sends the customer back to `montrealhub://order/<id>`).
Orders go through the same `order-service` (`submitOrder(id, { returnTo: "app" })`), guest only, each one guarded by
an HMAC token (`signOrderGrant`, `PPP_ORDER_ACCESS_SECRET`) kept in the phone's secure store. When Clover keys or the
secret are missing, the catalog says `onlineOrdering: false` and the app offers phone / delivery apps.
CI: `.github/workflows/mobile.yml` builds `MontrealHub-native-test.apk` + unsigned AAB + iOS simulator build (free).
Root eslint/prettier ignore `mobile/`. Signing for the stores: owner's PC only (mobile/README.md). Apple: needs account.

## 2026-11-21 — MontrealHub store app (Claude, branch claude/foodhub-android-app)

Owner named the pppmtl.com store app **MontrealHub** (not "FoodHub": a UK Foodhub app already exists).
Android package `com.pppmtl.montrealhub` generated with PWABuilder (Trusted Web Activity of https://pppmtl.com/).
Signing keystore + passwords stay ONLY on the owner's PC (never in Git/Drive). Static files added:
`public/.well-known/assetlinks.json` (upload key D0:06:91:…:22:88), `public/privacy.html`, `public/data-deletion.html`.
Next: once Google Play App Signing is on, append Google's app-signing SHA-256 to `sha256_cert_fingerprints`, then
verify https://pppmtl.com/.well-known/assetlinks.json. Store listings: Google Play + Amazon (Groupe TAKATAK accounts).

## 2026-11-01 (later) — Interac through BMO Instant Payments, ready for keys (Claude, main 47f8c94)

Owner: Interac replaces debit; PPP **requests** the money from its **BMO** business account via BMO's API (dev
account applied, keys Monday 2026-11-02). Built in `src/lib/payments/bmo/` against BMO's published spec (Instant
Payments - CA 4.3.1, Push Notifications 1.1.0): pain.013 request at order time (`requests.server.ts`), AES-256-GCM +
RSA-OAEP payload encryption (`crypto.ts`), OAuth code flow "Connect BMO" (`/auth/bmo/connect` admin only →
`/auth/bmo/callback`), tokens sealed in `ppp.integration_tokens` (migration **0004**, owner must apply + grant), push
`/api/public/webhooks/bmo` (`BMO_PUSH_SECRET`) + 60 s poll from `src/server.ts`; settled ACSC/ACCC for the exact
amount → `markInteracPaid` (one Clover order). Tablet `/admin/interac`: BMO banner, status, "Send BMO request again".
Manual buttons unchanged. Food Hub's Interac (customer-push) is NOT used for pppmtl.com (owner, 2026-11-01).

**Verified:** 262 tests incl. 14 BMO (fake BMO with real encryption both ways) and 2 BMO on real PostgreSQL as
`ppp_app`; build, typecheck, eslint 0 errors; built server: routes answer (connect without admin → sign-in, forged
callback → failed, push GET 405, push without secret 503), tablet shows the BMO banner. **NOT verified:** any real
BMO call; open points listed in `docs/integrations/interac.md` › "To confirm on the sandbox".

**Next:** owner follows the Monday checklist in `docs/integrations/interac.md`; first sandbox request, then fix any
format detail BMO reports. Cash for verified accounts: plan only (`docs/integrations/cash-verified-accounts.md`).

## 2026-11-01 — Interac e-Transfer (manual) + Sign in with TAKATAK, both OFF until configured (Claude, main b57381b)

**Interac (b57381b):** checkout offers "Interac e-Transfer" only when `INTERAC_REQUESTS_ENABLED=true` AND the
PostgreSQL store is set (or Clover sandbox). E-mail required. `submitInteracOrder` (order-service.ts) prices via
`priceForInterac` (same Clover pricing as card), stores the order unpaid with `interac {status, amount, lines}`,
texts `INTERAC_ALERT_PHONE` + the customer (Twilio, `src/lib/notifications/sms.server.ts`). Tablet
`/admin/interac` (requireAdmin): Request sent → Paid (row-locked `mutateStoredInterac`; one open Clover order via
`createCloverOrder` + `addCloverLineItems`, title `… · INTERAC`, one print) → `sent_to_kitchen`, or `kitchen_failed`
with "Send to kitchen again" (resumes from the failed step). Cancel only before Paid. Owner guide:
`docs/integrations/interac.md`.

**Sign in with TAKATAK (f955887):** Continue with Google → takatak.ca (OAuth 2.1/OIDC, PKCE + nonce, JWKS-verified)
→ signed HttpOnly session → prefilled checkout; orders keyed by TAKATAK `sub`. Off until `TAKATAK_OAUTH_CLIENT_ID` /
`SECRET` exist (`docs/IDENTITY_INTEGRATION.md`).

**Verified:** 248 tests incl. real PostgreSQL as `ppp_app` (two simultaneous Paid → one Clover order); build,
typecheck, eslint 0 errors; built server + Chromium: e-mail required, order page shows the amount, tablet shows
"Paid · NOT in the kitchen" + retry (Clover 401 with fake keys, expected). **NOT verified:** real Twilio text, real
Clover order/lines/print via the REST token, how the register taxes these custom lines, anything live — Coolify has
not deployed since 22206ee (owner: server down).

**Next:** owner's server back → redeploy main → `/healthz` + checkout; then the switch-on list in
`docs/TASK_QUEUE.md` (2026-11-01).

## 2026-10-31 — Courier dispatch for website delivery orders (Claude, branch `claude/courier-dispatch`, NOT on main)

Restaurant-side "Find a driver" on the kitchen tablet: `/admin/dispatch` (admin session). For a PAID website
DELIVERY order it quotes **DoorDash Drive** and **Uber Direct** side by side (fee, courier available now, pickup and
drop-off ETA, CHEAPEST / FASTEST badges; CLOSEST only if a provider reports a courier distance — neither quote does),
books the chosen quote (real delivery + tracking link), cancels, refreshes, and takes status webhooks at
`/api/public/webhooks/doordash` (Authorization header = `DOORDASH_WEBHOOK_SECRET`) and `/api/public/webhooks/uber`
(HMAC `x-uber-signature`, `UBER_DIRECT_WEBHOOK_SECRET`). **Skip** has no public courier API: manual "book in the Skip
portal" card. **My driver**: no fee, saved list `PPP_OWN_DRIVERS`, optional Twilio text. Code: `src/lib/delivery/`,
guide: `docs/integrations/couriers.md`. The dispatch record lives in `ppp.orders.order_document.dispatch` (row-locked
update, one live courier per order): **no SQL / grant for the owner to run**. Reuses `src/config/delivery.ts`
(RESTAURANT_COORDS, postalCodeOf, distanceKm, deliveryAddressLine). Also: the customer sign-up popup no longer opens
on `/admin/*`; admin sign-in accepts `?next=/admin/dispatch`; CI database job also runs `dispatch.pg.test.ts`.

**Verified:** build, typecheck, eslint (0 errors), vitest 223 passed; CI run 41207103691 on 9b7ee1c green, including
real PostgreSQL 16 as the limited role (dispatch survives a restart, webhook lookup, tenant isolation, two tablets
booking at once → one courier). Built server + Chromium at 1280×800 and 800×1280: board, Find a driver, own driver
assigned, unpaid order refused. **NOT verified:** any real DoorDash/Uber/Twilio call or webhook (no keys yet).

**Next:** lead reviews and merges the branch; owner opens DoorDash Drive (sandbox first) and Uber Direct (test mode),
sets the env vars of `docs/integrations/couriers.md` §7 in Coolify, registers both webhook URLs, then books one test
delivery per provider from `/admin/dispatch`.

## 2026-10-31 — Checkout revamp with tip and website delivery (Claude)

New checkout (`src/routes/checkout.tsx` + `src/components/checkout/*`): pickup (Google embed map, directions, Locate me distance) or delivery (OpenStreetMap address search, Locate me, served-area check from `src/config/delivery.ts`, map preview), contact with email (passed to Clover), tip chips, exact totals (`src/lib/pricing.ts`), pinned mobile pay bar. Server: `CheckoutRequest.tip` (validated), `deliveryFee` set by the server ($5, taxed), Clover lines "Livraison / Delivery" (note = address) and "Pourboire / Tip" (untaxed), title "… · LIVRAISON" and note "LIVRAISON / DELIVERY: <address>". Idempotency key includes the tip. Delivery postal codes are a default list — owner to confirm. A second agent builds courier dispatch (DoorDash / Uber / Skip / own driver) on branch `claude/courier-dispatch` — review before merging. Next: Google via takatak.ca, Interac (Québec).

## 2026-10-29 (latest) — Clover payment page opens on pppmtl.com (Claude)

"We could not send your order to the kitchen" = Clover refused every Hosted Checkout session with HTTP 400 "Please provide either itemRefUuid or name, price." Lines now send name + price (+ note, taxes), no `itemRefUuid`; `User-Agent` sent on all Clover calls; refusals are logged as `checkout.session_refused` with Clover's masked reason (`cloverRefusalDetail`). Verified with Playwright on the live site: Clover's page opens with the right item, $14.99 + $2.25 tax = CA$17.24. NOT verified: a real payment, webhook, title + print, refund. Clover's page is branded "On2GO.CA" (merchant setting in Clover).

## 2026-10-29 (later) — "Something changed with your order" fixed (Claude)

Cause: the site's menu was the Oct 7 Clover **export** snapshot; production checkout re-prices every cart on the **live** Clover API menu, and the owner had reorganised Clover since (144 of 175 items: "Boisson incluse" → required "Breuvage incluse", new Duo/Trio/Combo groups, price changes). Every changed item was refused with `menu_changed`.

Fix: `GET /api/public/clover-menu` (live menu, snapshot format, public menu data only); `npm run clover:snapshot -- --url https://pppmtl.com/api/public/clover-menu` refreshes the snapshot and keeps mapped items Clover removed as unavailable (`cheesecake-chocolat-chips`, `clean-water` — owner to remap or remove); 11 `cloverName` updated; refused carts now log `checkout.menu_changed` with the exact mismatch. Verified: all 173 orderable site items, built as the browser builds them, price on the downloaded live menu with site price = Clover price; 165 tests pass incl. 6 real-PostgreSQL.

**Rule for every agent:** after any Clover menu edit, refresh the snapshot as above or checkout breaks for the changed items. Still NOT verified: a real paid order + refund.

## 2026-10-29 — Durable Clover checkout wired (Claude, 1e57831)

**What changed:** `ordersPersistAcrossRestarts` is gone. With `DATABASE_URL` set, Clover orders use PostgreSQL (`src/lib/orders/database.server.ts` pool, `durable-orders.server.ts` operations, existing `postgres-transactions.server.ts` + `clover-fulfillment-worker.server.ts`). Order stored before Clover's page opens; session linked before redirect (either failure refuses checkout); signed webhook → `ppp.record_verified_clover_payment` → 200 once stored; kitchen outbox titles then prints once; `src/server.ts` starts a 30 s retry loop. Production gate is now `DATABASE_URL` + `CLOVER_API_TOKEN` + merchant/ecomm/webhook keys.

**Database (owner, 2026-10-29):** Coolify PostgreSQL 17 resource on vps2 (container `mfcs2guqflcf1o9sfgonrznd`), database `pppmtl`, migrations 0001–0003 applied, runtime role `ppp_app` (NOSUPERUSER NOBYPASSRLS, grants in DB_ROLLOUT.md), `DATABASE_URL` set on the app. Tenant id = `PPP_TENANT_ID` or `pppmtl` (server config, never the browser).

**Verified:** locally on PostgreSQL 16 as the limited role: 165/165 tests incl. `durable-orders.pg.test.ts` (restart survival, one ticket across redeliveries, Clover-outage retry, unknown session ignored, unlinkable session refused, DB down refuses before Clover, retry after failure). Built Nitro server tested: `/healthz`, signed webhook stored payment as PAID, background loop retried the title. CI database job now runs the same test.

**NOT verified:** a real Clover payment, the live Hosted Checkout request against production Clover, the REST token's permissions, printing on the real printer. Next: owner redeploys, places one small pickup order, checks the `🌐 Site web · PPP-…` ticket, refunds in Clover; read Coolify runtime logs for `[integration_events]`.
## 2026-10-28 ~20:12 EDT — PPP product photo recovery / gift-card UX: CI GREEN; Tak Tak next

**Scope:** Safe, reviewed source changes appended to existing draft [PR #19](https://github.com/takatakca/pppmtl/pull/19) on branch `fix/franchise-truthful-status-gifts-20261028`. No merge, production deployment, DNS, secrets, real payments, provider calls or server commands. Base `main` remained `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057` with full CI [40786387653](https://github.com/takatakca/pppmtl/actions/runs/40786387653) success.

**New proven UI bug + fix:** `src/components/menu/menu-item-image.tsx` previously held one persistent `broken`/`loaded` status even when a reusable product card received a new `src`. Once an old image failed, the component hid its `img`, leaving the next product's valid URL permanently blocked. New `src/components/menu/image-load-state.ts` scopes load status to the current source; three unit cases in `image-load-state.test.ts` cover failed-old/new-success, loaded-old/new-loading/null, and unchanged-source stability. A product's new photo can now load. No product art, Clover photo URLs, Canva designs or menu price data modified.

**Gift-card accessibility/functionality:** `src/routes/gift-cards.tsx` had a prominent "Call PPP" button that merely set `sent=true` and revealed the phone number; it did not actually call anyone. Replaced it with an actual `tel:` link to the verified business phone from `pppBusiness.phone.href`; no gift card is sold or issued. Preview now reflects sender and note already typed in the unused fields, bounds recipient/sender to 40 chars and uses `aria-pressed` for selected denomination buttons. This is a safe visual-only/non-transactional change.

**CI exact:** [PPPMTL CI 40792139824](https://github.com/takatakca/pppmtl/actions/runs/40792139824) = **completed SUCCESS for source SHA `e76326c2ba2a4ddf97b9d1b6054f4a3fff16573a`**, both quality (Nitro build, TS, ESLint, Vitest) and PostgreSQL 16 (tenant isolation/RLS, atomic payments, outbox leases) jobs green. Additional WORKLOG/handoff-only commits followed: recheck latest HEAD CI before concluding release readiness.

**Image inventory evidence:** GitHub `public/menu/clover/` currently has **336 WebP files**, 168 pairs of 400px/1200px Clover item images. `src/data/clover/overlay.ts` prefers `/menu/clover/{id}-1200.webp` if a photo ID exists, otherwise falls back to `src/data/catalog.generated.ts` generic category files. This is **not** evidence that Clover files are the owner's 158 verified **yellow finished Canva JPGs**. Do not bulk overwrite. Issue [#18](https://github.com/takatakca/pppmtl/issues/18) and its manifests are authoritative; 175 public menu entries, 198 master Canva entries and reported 179 Clover menu entries must be reconciled by stable ID / exact product name before attaching new art.

**Tak Tak server handoff:** [issue #20](https://github.com/takatakca/pppmtl/issues/20); review PR #19, verify exact latest CI, real FR/EN/ES/mobile/keyboard QA, approved location statuses, then read-only native Coolify running SHA and rollback on app `r13hz1mmbi4eeoc6ssxbvxnv`. Public /menu crawler currently shows 17 categories/175 products; HTTP health and private routes could not be independently read via this session's browser tools. Never infer running SHA from a public page or successful CI. Actions deploy skip remains intentional. **Live Clover checkout NO-GO**: `ordersPersistAcrossRestarts=false` and #5/#6/#13 not proven in production. Google Docs PPP project and TAKATAK journal to receive these exact CI and handoff updates in place.
## 2026-10-28 ~20:20 EDT — Controlled source security audit / PR #21 DRAFT / CI GREEN

**Owner request:** Authorized non-destructive PPP security assessment; no production exploit, brute force, traffic surge, real checkout, Clover/UrbanPiper call or DNS/server write. Public "/" and "/menu" returned readable SSR text (175 menu items / 17 categories). "/healthz", "/dev/menu-audit" and "/admin/sign-in" could not be retrieved by the web client; container DNS returned HTTP 000 for all attempted routes. Connected browser lacked originating session. These are **tool/access limitations**, NOT a production outage or live security weakness. Do not claim a verified live penetration-test result.

**Finding in source only:** Main src/server.ts did not apply a central security header policy. Native Coolify/proxy might already provide headers; edge status is unverified. New independent **draft PR #21** https://github.com/takatakca/pppmtl/pull/21 applies conservative X-Frame-Options SAMEORIGIN, CSP frame-ancestors self, X-Content-Type-Options nosniff, and Referrer-Policy strict-origin-when-cross-origin. It enforces Cache-Control no-store on private/account/admin/checkout/orders/track/dev/API/write/Set-Cookie/error responses and X-Robots-Tag noindex on private paths; preserves redirects, cookies and stronger pre-existing CSP. Deliberately avoids global script/style CSP and HSTS, which require approved live browser/TLS checks. Six Vitest suites test clickjacking policies, cache behavior, URL-encoded path aliases, cookies, existing CSP and immutable redirects. No code merged, no server updated.

**Exact source CI:** https://github.com/takatakca/pppmtl/actions/runs/40793223598 = completed SUCCESS on code SHA ff1024b954125d70c421074bbd0ac0d811a329e9, both jobs green (Nitro TypeScript lint tests + PostgreSQL 16 tenant/RLS atomic payments/outbox). First CI run failed on only two Prettier formatting issues, subsequently fixed. Doc-only commits follow; recheck HEAD CI before merge. Base main was c6aacee9f180c1bc0849cf86b3e708c8f4ed2057.

**Coordination:** UX PR #19 remains independent; concurrent other-agent security PR #22 (https://github.com/takatakca/pppmtl/pull/22) covers bounded Clover/UrbanPiper callbacks and cross-provider ID isolation. DO NOT redo that work, force-push or merge either PR blindly. Handoff issue https://github.com/takatakca/pppmtl/issues/20 should receive current SHA, CI and production proof.

**Tak Tak to verify:** In native Coolify app uuid r13hz1mmbi4eeoc6ssxbvxnv, read-only inspect running SHA, logs/proxy headers, TLS, healthz, public pages, anonymous /dev 401, redirect/cookie behavior, Google Maps iframe and sign-in integrations. Make only a few GET/HEAD requests, not a destructive pentest or scripted login. Confirm X-Frame/CSP frame-ancestors, nosniff, referrer policy, non-cacheability of private pages and unchanged checkout disablement. Do not enable Actions deploy alongside native Coolify. Obtain release authorization and green exact-SHA CI before any merge/deployment.

**Live payment NO-GO:** src/lib/orders/order-store.server.ts still says ordersPersistAcrossRestarts=false. Issues #5/#6/#13 require production PostgreSQL, TAKATAK tenant-scoped identity, merchant-matched signed Clover webhooks, durable outbox/worker proven after restart/replay. No real payment, order, refund, DNS or secret write authorized.

## 2026-10-28 ~20:27 EDT — OFFENSIVE SOURCE SECURITY AUDIT / PR #22

**Owner-approved task, safely scoped:** examine owned PPP source as an attacker might, but **no live exploit, stress load, merchant/payout operations, production credentials, DNS, server mutation or deployment**. Source-of-truth base main `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057`; [main CI 40786387653](https://github.com/takatakca/pppmtl/actions/runs/40786387653) SUCCESS. Existing [UX PR #19](https://github.com/takatakca/pppmtl/pull/19) and parallel [SSR headers PR #21](https://github.com/takatakca/pppmtl/pull/21) belong to other tasks and remain untouched. This work is isolated on `security/webhook-ingress-guards-20261028` in [**DRAFT PR #22**](https://github.com/takatakca/pppmtl/pull/22).

**Proven issues / fixes / negative tests:**
1. Public UrbanPiper `/api/public/webhooks/provider?provider=urbanpiper` formerly did unbounded `request.text()` before verifying HMAC. Now streams to shared 128 KiB maximum, 413 on oversized declared or actual stream, 400 on read failures, no-store. Tests call the public route handler offline with oversized, forged Content-Length and unsigned data (`src/lib/integration/__tests__/provider-ingress.test.ts`).
2. `findOrderByProviderId` formerly matched only external ID across all providers. Source changed to **require provider id** when finding orders; signed UP status callback and Clover payment cannot accidentally bind each other's matching ID. Regression tests cover overlapping IDs in both storage orders, invalid provider, and wrong ID.
3. A signed, merchant-correct Clover event with **no linked local PPP checkout** could previously call remote Clover title/print in sandbox. New guard responds retryable 503, releases process claim, and refuses Clover REST side effects. Test verifies no order/payments/print request for unrelated signed checkout; existing REST failure/exception replay cases remain exercised with linked mock sandbox orders.
4. Clover checkout identity is immutable once payment linked; a second payment id or an event against a `CANCELLED`/`FAILED` order is rejected rather than reassigning or printing automatically; tests cover same-ID replay and refusal of changed payment ids/terminal orders.

**Verified code CI:** [40793163596](https://github.com/takatakca/pppmtl/actions/runs/40793163596) **COMPLETED SUCCESS** for earlier security code SHA `ed092dc4f52ab62e55a02516d60728412d3e2413`. [40793359989](https://github.com/takatakca/pppmtl/actions/runs/40793359989) **COMPLETED SUCCESS for later security code+tests SHA `523004164e2411d624e09d4cb64a73ca51b24af6`**: two jobs successful (Nitro/TypeScript/ESLint/Vitest and PostgreSQL 16 tenant RLS/payment/outbox). A report note `docs/agent-notes/2026-10-28-offensive-source-security-audit.md` was committed afterward; **check PR final exact HEAD CI again** after these documentation writes. This is code-source CI only, not a real penetration-test certificate or proof of a deploy.

**Remaining security launch NO-GO:** `ordersPersistAcrossRestarts=false`, no production-persistent database/backup/recovery, no verified central TAKATAK tenant RBAC, durable signed webhook inbox/idempotency/outbox/worker and no controlled checkout/print/refund failure-injection (issues #5/#6/#13). Generic webhook replay rings remain in memory, and timestamped-vs-body-only UrbanPiper signing contract must be verified against the actual vendor setup before tightening signature compatibility. Temporary admin login needs trusted-edge rate limiting and eventual RBAC. Native Coolify running SHA, live /dev access enforcement, security headers and rollback have not been independently checked from this session.

**Tak Tak / handoff:** See [issue #20](https://github.com/takatakca/pppmtl/issues/20) and the detailed report in this PR. Verify latest CI and conflicts with PR #21, review branch and tests, then perform strictly read-only/native Coolify and authorized staging checks. No two deployment mechanisms simultaneously. Keep real checkout disabled until launch gates are demonstrated. Update both existing Google Docs (PPP technical and TAKATAK journal) with exact CI and running SHA only once verified.

## 2026-10-28 ~21:40 EDT — SECURITY RECONCILIATION ON FOOD HUB PR #23

Reconciled Clover-specific safety guards from draft PR #22 on existing draft PR #23 **without restoring UrbanPiper**. Provider-scoped external IDs, immutable payment association, terminal-status refusal, retryable 503 on unmatched signed Clover checkout **before** REST title/print; added Food Hub-vs-Clover collision test and signed unrelated-payment regression test. Code-and-test SHA `9173cbabbd74218346a7146d2f0ee8dfaf21f4ce`. See [technical note](agent-notes/2026-10-28-foodhub-clover-reconciliation.md). Latest exact-HEAD CI and native Coolify proof **pending**, no merge/deploy, no live payment or Food Hub order transport. Next: CI and Prettier review, reconcile PR #21/#22/#19, owner staging review; Food Hub issue #103 gates remain NO-GO.

---

## 2026-10-28 — OWNER DIRECTIVE: URBANPIPER RETIRED; FIRST-PARTY FOOD HUB PR #23

**Owner explicitly cancelled UrbanPiper.** Source-only implementation: [draft PPP PR #23](https://github.com/takatakca/pppmtl/pull/23), branch `refactor/ppp-retire-urbanpiper-foodhub-20261028`, base main `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057`. Another security PR #22 touches the same provider webhook and order-service files; MUST reconcile or adapt its still-relevant Clover safeguards in the merged SHA. Existing PRs #19/#21/#22 preserved.

**Actual code work (not deployed):** removed all 11 `src/lib/integration/providers/urbanpiper/*.ts` modules and obsolete API/credential request docs; `POST /api/public/webhooks/provider?provider=urbanpiper` now **410 before reading request bytes**, no sign-in, no test order/sync, no outgoing adapter; vendor no longer in registry, route mappings, environment credential inventory, dashboard or order dispatch. All non-Clover PPP stores now have `orderingProvider:"foodhub"` intent, no verified Food Hub store id, merchant code or active transport. NDG Clover POS/cart, merchant-signed webhook, real catalog and official Canva art untouched. Uber/Skip/DoorDash links are still only their actual customer storefront links. Admin integrations is a read-only status/architecture page. Reusable menu validation, image policy and status mappings moved into PPP generic core with tests. See new [Food Hub architecture](../integrations/foodhub.md) and the migration tests `src/lib/integration/__tests__/retired-urbanpiper.test.ts` (410, obsolete env vars don't activate, registry absent, Food Hub disconnected).

**Cross-repo reality:** Existing first-party [Food Hub](https://github.com/takatakca/foodhubca) already offers direct marketplaces/kitchen, a Clover website-order mirror, and an optional authenticated website-order endpoint. [Food Hub issue #103](https://github.com/takatakca/foodhubca/issues/103) records secure PPP connectivity acceptance requirements, **not a direct payment connection**. Food Hub `lib/foodhub/delivery/website.ts` currently accepts bearer-authenticated JSON-supplied `paid`, line `price`, `brand`, `location`: **DO NOT send PPP live orders there** until server-authoritative catalog/pricing/payment state, explicit tenant/store mapping, signed/replay-protected identity and durable transaction/outbox are implemented and tested in BOTH repos. Prefer already-designed Clover payment → Clover kitchen → Food Hub read-only order mirror to avoid double tickets, pending verification.

**Quality evidence:** Initial CI on this extensive deletion/refactor failed **TypeScript** (legacy health.server import with removed types) and later **Prettier-only** (29 then 4 errors). The obsolete module and docs were removed, tests migrated and all Prettier fixes committed. [PPPMTL CI 40796371110](https://github.com/takatakca/pppmtl/actions/runs/40796371110) shows **both jobs SUCCESS** on source SHA `d986c0cf9906c743bb7ea295eda0fd43ff1287d7` (Nitro build, TS, ESLint, Vitest + PostgreSQL 16 tenant/RLS/atomic payment/worker tests). Handoff/WORKLOG documentation commits follow; check exact latest HEAD CI independently. Do not misreport earlier cancelled interim CI runs as a security failure.

**Operational safety / Tak Tak actions:** No source branch has been merged or deployed. Native Coolify running SHA and external provider channel routing are NOT verified. Do NOT disable a currently delivering marketplace or revoke keys blindly: operator must audit Uber Eats, DoorDash, Skip and Clover merchant admin panels, ensure tablets/direct integrations deliver orders, document rollback then retire vendor platform credentials and webhook registrations in secrets console (not git). Require explicit owner-approved change window if affecting real orders. Check native Coolify for both applications, exact running SHA, `/healthz`, route 410 after authorized deployment, Clover signed webhook 405 on GET and live order print path in staging. Record verified evidence and rollback in [Tak Tak issue #20](https://github.com/takatakca/pppmtl/issues/20) and Food Hub #103. Keep GitHub Actions deploy skipped (native Coolify only). **NO REAL CHECKOUT** until durable PostgreSQL and backup/recovery, TAKATAK tenant RBAC, signed merchant-correlated Clover webhook, transactional inbox/outbox/worker and failure tests #5/#6/#13 proven; `ordersPersistAcrossRestarts=false`. No image edits, DNS, secrets, merchant orders, refunds, or live payment writes were performed.


---


## 2026-10-28 ~19:55 EDT — RELAIS TAK TAK / franchise copy / PR #19 (DRAFT)

**Owner request:** Continue safe PPP franchise-level UX/brand cleanup and delegate native Coolify validation to the server-capable agent **Tak Tak**. The handoff ticket is [issue #20](https://github.com/takatakca/pppmtl/issues/20); the actual fix is [draft PR #19](https://github.com/takatakca/pppmtl/pull/19), branch `fix/franchise-truthful-status-gifts-20261028`, based on verified main `c6aacee9f180c1bc0849cf86b3e708c8f4ed2057`. Main [CI 40786387653](https://github.com/takatakca/pppmtl/actions/runs/40786387653) SUCCESS for this exact SHA (quality + PostgreSQL 16), while Actions Coolify alternative SKIPPED intentionally (native Coolify only). Zero open PRs at start; this draft PR is new and deliberately **not merged**. Existing agent SOCIO changes preserved.

**Demonstrated content defects:** home `story-band.tsx` hard-coded Sainte-Catherine E as open and Saint-Léonard as upcoming, contradicting `src/config/locations.ts` (`temporarily_closed` / `open`). Draft PR now derives story timeline states/labels from that registry via `story-timeline.ts` with three Vitest tests; no store lifecycle facts changed. Gift-card previews falsely promised instantaneous email, unsupported terms ("never expires"), and buying while online processing is not implemented. Draft PR makes its non-transactional status visible before user input, uses existing official PPP logo, changes the homepage gift card link, and aligns FAQ and member copy (no gift-card purchase or email triggered).

**Test evidence and remaining gate:** First PR Actions [40790238039](https://github.com/takatakca/pppmtl/actions/runs/40790238039) had PostgreSQL job SUCCESS, quality job FAILED only at ESLint/Prettier (5 formatting errors); source build and TypeScript succeeded. Formatting was repaired on the same draft branch in `8ec9a433` and `a6d20fcb`. **Check final PR HEAD CI after subsequent handoff/WORKLOG commits**; do not call it green without both job results. No direct local runner or active Coolify browser session was available.

**Server handoff to Tak Tak:** native Coolify PPP app UUID `r13hz1mmbi4eeoc6ssxbvxnv`: read actual live SHA, health, rollback and HTTP smoke proofs; compare exact target to CI. Central TAKATAK Drive journal reports `/healthz 200` around 19:29 EDT, **but liveness is not deployed-SHA proof**, and this session cannot independently validate it. Keep GitHub Actions fallback off. Before any publish, review PR #19, verify operational location statuses and FR/EN/ES mobile, keyboard/accessibility. Official Canva yellow export manifest #18: 158 verified, 13 plain-only, 27 missing out of 198 master records; site currently advertises 175 items and Clover journal reports 179, which requires a source-ID reconciliation rather than assuming a defect or faking missing photos. Never use AI food photos, "PayP" or "Sweet Shack"; the brand is **PPP Pizzeria with its actual gold logo**.

**Absolute payment NO-GO:** `src/lib/orders/order-store.server.ts` still sets `ordersPersistAcrossRestarts=false`; production PostgreSQL, canonical TAKATAK tenant identity, signed merchant-matched Clover webhook and durable outbox/worker are unproven (#5/#6/#13). Do not enable a live payment, modify DNS/server secrets or trigger refunds/orders. No SSH, DNS, Coolify deploy or financial action performed in this review. Preserve all other agents' edits; use ordinary commits only.

---






## 2026-10-28 ~14 h EDT — Guest-order runtime security, CI GREEN and Drive sync

Verified resumption: main at 82a1feb7c4cfe2794d3a9c04a5864f83939e4551, full CI 40660324160 SUCCESS; 13 branches, zero open PR; reviewed AGENTS.md, WORKLOG.md, handoff, status, queue, deployment, decisions, open issues and BOTH Google Docs. The /dev SSR security work 27a0077 was already present; not duplicated. An unrelated concurrent social note in WORKLOG, SHA 7606dc5, was preserved. This task was claimed before coding in WORKLOG commit 410cb21bea2a8fd6d25e1c1985d28c0a4987f0ef.

Code: added pure runtime guards in src/lib/orders/guest-request-input.ts; wired them into cancelMyOrder, listMyOrders, getOrderById in src/lib/orders/orders.functions.ts so malformed/oversized JSON returns safe not-found/null/empty results before reading fields or touching orders. Signed same-browser HttpOnly guest receipt grants STILL exclusively authorize access, never a caller-supplied phone or customer ID. Tests: src/lib/orders/__tests__/guest-request-input.test.ts. Additional bounded signed guest receipt cookies (4096 chars) and admin session cookies (256 chars) before HMAC/JSON/splitting in order-access.server.ts and admin.server.ts, with regression tests in security/__tests__/access.test.ts.

Every source commit on main, in order: 4cebd8cc22c254ca6e8c9fe1d167b38629cfc348; bd7569801732a180d0d75cf80c3fae19e2a8f5ae; a27bcdb9ed13697a386f8a85c2849628c90bd353; c4661daa651498c8fe72c85dce11a17768a8ea5e; fec0009a5d163e828a14444eda4dce77a0372b5e; df190758e193630739f20d2be045aec36ccc5ab8; d1654e88d3655efdded1dd890dc1161c71e02c6e; b3f78b0046560d80d7b17bb4dfca53e9d1ee4abf; ec4e6e24b9c6e10106b2e311e401fc765a97e60f; 762972778b989236279ef8447cd79de170339e9b. Intermediate CI failed formatting only, which was repaired. VERIFIED exact source CI 40740449073 SUCCESS on df190758e193630739f20d2be045aec36ccc5ab8, and CI 40740927778 SUCCESS on 762972778b989236279ef8447cd79de170339e9b; quality (Nitro/Bun build, TypeScript, lint, Vitest) and PostgreSQL 16 tenant/RLS/atomic payment/worker tests both GREEN. Check CI again after this documentation-only commit.

Google Drive confirmed appended/read back in-place: project technical document https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and TAKATAK live journal https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit. The PPP document previously lacked latest verified main 82a1feb7/CI 40660324160, now corrected; no duplicate files, no secrets.

Live evidence remains incomplete: public /menu crawl dated today showed 17 categories/175 products, but /healthz fetch unavailable and container curl DNS failed; no running native Coolify container SHA, live anonymous /dev/menu-audit 401, device tests or rollback observed. The GitHub Actions Coolify fallback skip is intentional. No real Clover payments: ordersPersistAcrossRestarts=false, missing proven production DB + TAKATAK tenant identity + signed merchant-correlated webhook/outbox/worker/charge-refund gates #5/#6/#13. No server, DNS, credentials, payment or artwork changed.

Next: fetch newest main/WORKLOG and last CI; verify Coolify app r13hz1mmbi4eeoc6ssxbvxnv actual running SHA, /healthz 200, anonymous /dev/menu-audit 401, Clover webhook GET 405 and mobile UX; keep payment NO-GO pending durable backend proof.

---


## 04:56 EDT 2026-10-28 — /dev security guard: code and CI verified; live deploy unverified

**Verified source:** claim `4db58cf`, security fix `27a0077ce55ff8ed9e02784740cc29a8286eb87a`, [CI 40660026700](https://github.com/takatakca/pppmtl/actions/runs/40660026700) completed **SUCCESS** on that exact code SHA (Nitro build, TS, lint, app/security tests, PostgreSQL 16 tenant/payment/worker). Prior anonymous `/dev/menu-audit` exposure documented in issue #5 (HTTP 200 at 02:20 EDT). New `src/server.ts` guard returns HTTP **401 no-store** before SSR for unauthenticated `/dev/*`, verifies existing signed admin cookie, rejects duplicate cookies/encoded aliases; SPA route redirects unauthenticated client navigation. Public Clover webhook and storefront paths unaffected in code. Full evidence appended to [release-security-gate note](agent-notes/2026-10-28-release-security-gate.md).

**Do not claim deployed:** Native Coolify current running SHA, 401 live response and rollback are not yet independently verified. Another agent reported live `/healthz` OK at 04:32 EDT in central journal; liveness is not source-version proof. Journal also reports three Clover env vars pending redeploy and missing/unconfirmed webhook signing secret at 04:02 EDT; no secrets were copied. Verify live anonymous `/dev/menu-audit=401`, `/healthz=200`, public Clover webhook GET=405 and deployed SHA after an authorized native release; no parallel Actions deploy. **Real checkout NO-GO** pending production PostgreSQL, TAKATAK tenant authorization, signed webhook, durable outbox/worker #5/#6/#13. Both existing PPP Pizzeria and TAKATAK Google Docs updated and read back. No server/DNS/payment changes.

---



## EVENING RELEASE SECURITY HANDOFF — 2026-10-28

**Start-of-work evidence:** initial `main` `280b916763c2a5e935d5687bae6557722aeb167f`, CI `40647117549` SUCCESS, no open PR; read AGENTS/WORKLOG + latest canonical docs and open issues. New task claimed in `WORKLOG.md` **before code**, commit `b21fb002b82458f3c7b22aeb591e63eda1d6fc49`. Preserve prior menu, official Canva imagery and historical Lovable commits. No force-push.

**New fixes:** `src/lib/orders/order-service.ts` commit `59613ab` fixes critical *filtered availability map* gap: server rejects sold-out and wrong-location item before creation, refuses unsupported Clover delivery early, and bounds untrusted checkout fields. `src/lib/orders/__tests__/order-engine.test.ts` `1044e4c`, formatter `eff248a`; `src/lib/integration/__tests__/clover.test.ts` `00b2011` updates the delivery rejection expectation but retains forged webhook coverage. **Full CI [40648225513](https://github.com/takatakca/pppmtl/actions/runs/40648225513) SUCCESS for code SHA `eff248a211680e96b0879e455bdadc219e963202`** (build, TypeScript, lint, Vitest, PostgreSQL 16 RLS/payments/worker). `src/lib/security/admin.server.ts` `77555eb` and formatter `28fbf21`, `src/lib/security/admin.functions.ts` `8ce7481`, `src/lib/security/__tests__/access.test.ts` `2ea9781` add runtime malformed/oversized temporary admin credential rejection; inspect CI of newest HEAD before claiming this addition green. Source/security documentation: [`docs/agent-notes/2026-10-28-release-security-gate.md`](agent-notes/2026-10-28-release-security-gate.md), created `1942c4f`, appended `60fe399`.

**Deployment status:** HISTORICAL Coolify main native auto-deploy to app `pppmtl` UUID `r13hz1mmbi4eeoc6ssxbvxnv`, last documented live SHA `48c00a4` from 26 Oct. No direct 28 Oct authorized Coolify console, running SHA, or live HTTPS/mobile browser proof. `pppmtl.com` homepage appears in a cached web crawl, but direct `/healthz` and `/menu` fetch and container DNS failed; Browser connector requires original browser session. **Do not claim this code deployed**. GitHub Actions Coolify workflow skipped by design; leave native vs Actions split unchanged.

**Paying customers: NO-GO.** Production order store remains an in-memory ring with `ordersPersistAcrossRestarts=false`. Source contains PgSQL 0001–0003 / injected adapters and worker, tested only on ephemeral CI Postgres, not actual production. Missing connected approved DB + backups + least-privilege role, verified server TAKATAK tenant permissions, signed correlated Clover merchant webhook durable inbox, workers/print/retry/manual-review and controlled payment/refund tests. Keep #5/#6/#13 open and payment fail-closed. No secrets, live customer transactions or production environment settings were changed.

**Existing Google Drive documentation CONFIRMED:** appended the actual source/CI go/no-go and exact release blockers on 2026-10-28 to project note https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and central journal https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit, preserving prior content. Both were read back from Google Docs and verified (no duplicate docs and no credentials). For the owner's evening deployment urgency, an hourly **time-limited (20 runs)** release-readiness/CI/authorized safe GitHub follow-up automation was created as `6ae1a26fbe3c819181ab4f3c6d5d767e`; it must NOT turn on payments, change DNS or override another agent. Latest complete source CI proof still 40648225513 on `eff248a` (both jobs green); additional bounded admin-auth source has queued/newer CI, do not claim green until checked for the exact SHA.

**Next exact action for evening release:** fetch current `main` and Actions job results, inspect actual Coolify deployed SHA and HTTPS health with authorized console; real mobile/desktop smoke category Desserts, cart, choices and fail-closed checkout. Only after these checks mark storefront deploy done; obtain approved DB/Clover/tenant integrations and failure-injection before switching payment. Do not duplicate Google Drive docs; append evidence to existing project and central live journal.

---


## LATEST HANDOFF — 2026-10-28 — Saved-cart transparency and keyboard dialogs (third pass)

**Source of truth:** `takatakca/pppmtl`, `main`. Source CI and chronological notes supersede historical paragraphs below. Started from `f02b614beaa0a861aaf18ca6f3e9369abfd1d156` with successful CI `40645720067`, no open PR; read `AGENTS.md`, `WORKLOG.md`, newest handoff, issues and CI. Claimed task BEFORE source changes in WORKLOG at `e1ab1f65c46b577e1e4613528c3928f43275dcdc`. Preserve prior agents' menu/Clover fixes and official yellow Canva images (#18).

**Verified code SHA:** `297c0f9e2d4a657228638f90d7a0f5c5546acdd3`, **GitHub CI [40646740316](https://github.com/takatakca/pppmtl/actions/runs/40646740316) COMPLETED SUCCESS**: both jobs green (Nitro/Bun server build, TypeScript, lint/Prettier, Vitest, PostgreSQL 16 migrations 0001-0003, tenant-isolation, atomic payments and worker leases). Subsequent **documentation-only HEAD `9b67267c1cab8ebb4c341ba2687b6c4ef2262583` also passed CI [40646956048](https://github.com/takatakca/pppmtl/actions/runs/40646956048)**; fetch latest main and workflow after this handoff/worklog update.

**What changed:**
- `src/lib/cart.ts` (commit `5fe6009`; Prettier fix `d54e746`): safe `reconcileSavedCart(saved, findItem, locationId)` reports removed/updated historical cart lines, preserving real Clover groups/IDs, re-pricing retained lines from verified published menu, and rejecting invalid groups/items/quantities/serialized choices. Does not invent mandatory options.
- `src/context/ppp-store.tsx` (`565bea3`): restores/sanitizes and re-persists saved cart; user gets an accessible, dismissible **FR/EN/ES** notification on removed/changed lines, with Review cart action instead of silent loss. No payment enablement.
- `src/lib/integration/__tests__/clover.test.ts` (`2ead295`, format `b8287ad`): tests real pita modifier choices, stale price/optional choices, missing required selections, invalid location/quantity/product and malicious stored JSON.
- `src/lib/use-dialog-keyboard.ts` (`5270f21`, format `297c0f9`): reusable modal focus/scroll handler; Tab/Shift+Tab loop, Escape close, return focus after dismissal; onClose identity updates do not restart focus effects.
- `src/components/order/item-sheet.tsx` (`19a87c5`) and `src/components/order/cart-panel.tsx` (`4535e28`): wired modal keyboard focus trap; related-product swap no longer restores focus behind an open item modal.
- Full technical record (no new duplicate audit file): [`docs/agent-notes/2026-10-28-cart-reliability-audit.md`](agent-notes/2026-10-28-cart-reliability-audit.md), appended commit `6d9493c`. Canonical `PROJECT_STATUS`, `TASK_QUEUE`, `DEPLOYMENT`, `DECISIONS` updated in commits `46d122f`, `4c87990`, `3e7ab87`, `9b67267`.

**Google Drive mirror DONE AND READ BACK:** appended third-pass details in place to the pre-existing [PPP Pizzeria 28 Oct technical document](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit) and central [TAKATAK live journal](https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit). Both dated entries verified by Google Docs readback; no new duplicate file and no secrets.

**Not verified:** Actual `pppmtl.com` live deployed SHA/HTTPS `/healthz`, real Android/iOS swipe or Tab behavior (browser session tool reports that the originating browser context is missing), real Clover merchant API and production PostgreSQL/TAKATAK-tenant sign-in. Public website fetch via this environment failed, not proof of downtime. Native Coolify GitHub App is the historically active deploy path; skipped Actions fallback is expected. **Payments stay fail-closed** pending durable production transactions/webhook/outbox, real signed merchant callbacks, customer and admin tenant authorization and controlled charge/refund (#5/#6/#13).

**Next exact step:** fetch newest `main`/WORKLOG, confirm CI; inspect actual running Coolify SHA + health, test Desserts category mobile taps/swipe, restored-cart alert and keyboard focus on real Android/iOS browsers; compare current live Clover modifiers to real merchant data; finish durable production DB/TAKATAK-scoped orders/webhook/print prerequisites without enabling checkout based only on CI. Do not mark customer production ready until verified.

---


## LATEST HANDOFF — 2026-10-28 — menu → cart → server checkout reliability

**What was done / ownership:** This is a NEW follow-up task after the 28 Oct menu/Desserts and Clover option-order UX passes. Agent GPT-6 claimed `WORKLOG.md` first at `925cd83de5996373235776ee4f730cee640019f4` and preserved prior agents' source and notes. Read `AGENTS.md`, `WORKLOG.md`, current branch and the five canonical docs before continuing. No open PR was found at session start.

**Tested source SHA:** `db58af73e7c1c42d3d261772195eb28de918a5c9`. **Verifiable GitHub Actions result:** [PPPMTL CI 40645275982](https://github.com/takatakca/pppmtl/actions/runs/40645275982) = **completed/success** on that SHA. Actual jobs passed: Bun frozen install, Nitro Node build, TypeScript, ESLint, Vitest application tests, structural SQL preflight, PostgreSQL 16 migrations 0001/0002/0003, limited DB role + tenant isolation, atomic Clover payments and worker-leasing SQL fixtures. Earlier follow-up CI [40644711329](https://github.com/takatakca/pppmtl/actions/runs/40644711329) was also green at `3a584d6`.

**Last new source changes (all on `main`):**
- `src/lib/modifiers.ts` (`30f45af`): malformed option JSON safely rejected, no `.split` crash.
- `src/lib/cart.ts` (`a3df45e`, format `55dca7c`): `canAddCartLine` checks item availability, location, valid safe integer quantity 1–50, and Clover min/max/actual choice rules.
- `src/context/ppp-store.tsx` (`e969b6a`): invalid legacy cart lines removed on rehydration, valid lines re-priced; add-to-cart/reorders guarded; immutable reorder (no `state.cart.push`); capped setter.
- `src/components/order/cart-panel.tsx` (`eebb73e`, `307c3ce`): disable increment after 50, modal Escape key/scroll containment/body lock and `aria-modal`.
- `src/components/order/item-sheet.tsx` (`c4e8994`, `2de33be`, `3a584d6`): modal background scroll lock, restore focus after close, `aria-modal`, reset sheet scroll to top when switching product, so new required product choices appear first.
- `src/lib/integration/__tests__/clover.test.ts` (`52ffb81`): real pita selection, location, quantity, malformed/null selection tests. Audited all **175 items and 218 option groups** in committed Clover snapshot; no item/group reference absent and no mandatory group with too few available choices, but this is snapshot-only.
- `src/lib/orders/order-service.ts` (`15c63bc`, format `db58af7`), `src/lib/orders/orders.functions.ts` (`4c86ae3`), `src/lib/orders/__tests__/order-engine.test.ts` (`add0d48`): reject missing/null/oversized/wrong-type runtime JSON before order creation or guest identity handling. `createOrder` validates before dereferencing untrusted fields; server re-prices separately. No Clover production credential, live DB or payment code was enabled.

**Documentation:** Full factual technical note at [`docs/agent-notes/2026-10-28-cart-reliability-audit.md`](agent-notes/2026-10-28-cart-reliability-audit.md) (initial `cdd3e69`, API addendum `2db5d3c`). Four other canonical docs updated in source-safety commits `93909de`, `fba4891`, `6e00810`, `206b4ce` and API follow-up `9a8603f`, `4d55618`, `9e05b80`, `43e001a`. This handoff and the worklog-closing commit are newer than tested source; fetch newest `main` SHA on return, and inspect any newer CI job.

**Google Drive mirror COMPLETED AND RE-READ:** existing PPP Pizzeria project handoff document https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and existing global TAKATAK live journal https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit were both appended in-place with this second-pass source/CI/deployment evidence; both documents were read back successfully with dated sections. No new duplicate Drive document was created, and no secrets were stored. GitHub worklog closing commit before this verification: `bbd2a757ac4622330804c7db155a12cecdef45ff`. Any subsequent docs-only SHA still requires its own GitHub Actions check but the **last verified source code** remains `db58af73` (CI 40645275982 success).

**Production/deployment:** No Oct 28 deployed image SHA, current Coolify release ID or public HTTPS `/healthz` was verified. Public web fetch failed; container HTTP client could not resolve `pppmtl.com` from this environment. This is **not** a claim that the customer website is unavailable to normal users, only a verification limitation. The known hosting channel remains **native Coolify GitHub-App auto-deploy to `main`**, with Actions fallback intentionally skipped. **Do not enable both**. Source checkout must remain fail-closed (#5/#6/#13) until durable production PostgreSQL, TAKATAK-auth tenant scope, verified live Clover merchant secrets/HMAC, outbox idempotency and refund/reconciliation are actually tested.

**Known UX risk / future improvement:** Invalid saved cart lines are now removed rather than silently treated as valid; the user sees no explanation. Add a user-visible saved-cart-needs-review warning after real-device QA. Modal initial focus/body-scroll is improved but a complete focus trap, actual iOS Safari testing and exact production SHA remain unverified.

**Exact next action:** Fetch newest `main` and `WORKLOG.md`, latest CI, and check for concurrent active agents. Obtain authorized Coolify app deployment status + running SHA and `/healthz`; inspect Desserts navigation, modal product swapping, saved-cart/reorder and keyboard interactions on real mobile browsers. Verify live Clover item groups with authorized merchant API, without changing approved Canva photos (#18). Continue production #5/#6/#13 gate work only with confirmed DB/merchant/tenant context. Keep GitHub and the **existing** [PPP Pizzeria Google Drive project handoff](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit) synchronized, no secrets, no duplicate Drive file.

---


## CURRENT HANDOFF — 2026-10-28 (America/Toronto) — UX mobile, Clover and CI


**LATEST VERIFIED CI (after source/SQL repairs):** GitHub Actions [PPPMTL CI run 40639386985](https://github.com/takatakca/pppmtl/actions/runs/40639386985) **completed SUCCESS for source SHA `23043b539acdea63385d56bb3da6d31b2959c96e`**. Verified actual job steps: Nitro Node build, TypeScript, ESLint and application tests SUCCESS; PostgreSQL 16 migrations 0001/0002/0003, limited-role tenant-isolation tests, atomic Clover payment tests and fenced fulfillment-worker leasing tests SUCCESS. Runner provisioning is now functional. This is test evidence **only**, not verified live Coolify release or real credit card transaction.

**Subsequent documentation-only commits:** `ac0f3ebd` PROJECT_STATUS, `8dc72b9b` TASK_QUEUE, `a6009d07` DEPLOYMENT, `06ecf430` DECISIONS, and this handoff. The latest exact `main` SHA will be newer than the green CI source commit; fetch and inspect the current branch and its own latest workflow on next resume. This handoff supersedes its older queued-CI paragraph for that specific source revision; don't misread the historical logs below.

**Still incomplete:** actual pppmtl.com mobile touch/browser regression (Desserts swipe/scroll, product modal), the exact deployed Coolify container SHA and HTTPS health for 28 October, live authorized Clover inventory/merchant connection, durable production PostgreSQL wiring and true payments/print/retry/reconciliation. Issue #5/#6/#13 gates remain intact. Do not publish a customer-facing launch claim or real payment switch without these checks.


**Source of truth:** GitHub `takatakca/pppmtl`, branch `main`; read `AGENTS.md` and `WORKLOG.md` before touching files. **Latest HEAD observed before this handoff commit:** `74e1767606a0388c725d5244505053027731443b`. This handoff and WORKLOG will produce newer SHA(s), so fetch actual HEAD on resumption. Two agents were working in parallel on 28 Oct; preserve their different work and check active claims before proceeding. No PR was open at initial check.

**Owner's explicit priorities (28 Oct):** fix sticky/swipe/lag of `/menu` categories (especially Desserts); present product's *existing* Clover modifier groups in kitchen order (required main choice, sauce, garnishes/vegetables, beverage, trio, combo, extras, where present); keep real IDs/prices/limits, never add fake categories; code notes at entry and exit in GitHub, then project-specific mirror in Google Drive. Don't change separate franchise UI/brands or owner-approved finished yellow Canva imagery (#18).

### Completed source changes (pushed, not mobile/live verified)

- `77b3102b6`: WORKLOG claim **before** coding; another agent simultaneously claimed a related task in a separate WORKLOG line, which must be reconciled, not deleted.
- `b927e59f8` `src/routes/menu.tsx`: take sticky category nav out of short intro section; replace competing IntersectionObserver / `scrollIntoView` scroll effects with passive requestAnimationFrame scrollspy, in-nav horizontal chip centering and immediate calculated category jump. Prevent unexpected vertical document scroll when selecting Desserts.
- `a9389f835` `src/lib/integration/providers/clover/site-groups.ts`: sort Clover groups by base/required first, sauce, garnish, drink, trio, combo, extra; retain actual menu-product group membership, option choice order, Clover min/max/price and ID. `c88097721` adds synthetic tests.
- `b88ec0f62` `src/components/order/item-sheet.tsx`: when required selection missing, scroll inside item-sheet content, not the page behind modal.
- `747cb837c` `src/components/menu/product-card.tsx`: remove staggered entrance animation from category grid cards, reducing perceived tap lag.
- Another active agent committed a focused detailed report `docs/agent-notes/2026-10-28-menu-clover-audit.md` (`1f211c1`), moved Node-only fixture out of Vitest discovery to `scripts/sql-migration-check.cases.mjs` (`004e9c9`, `e1d64aa`, `9702122`) and updated canonical `PROJECT_STATUS`, `TASK_QUEUE`, `DEPLOYMENT`, `DECISIONS` (commits `22d286a`, `d89c50c`, `ef3df22`, `d1c3145`). **Do not re-create these notes**.
- **Real GitHub CI now assigns runners**, superseding old runnerless #7. Run `40638818589` on `747cb837c` executed Nitro build **pass** and TypeScript **pass**, but lint blocked on 68 formatting errors and DB Node fixture 4/5. This session corrected the `$;` to `$$;` SQL valid-fixture typo at `74e1767606` (earlier `26b1a8e` edit was a no-op because JS `String.replace` interprets `$$` specially). Verified updated blob SHA changed to `5f2be452`.
- One-shot narrowly scoped Prettier workflow `.github/workflows/format-once.yml` modified in `95eaba2b`: push-triggered only when that workflow file itself changes, no infinite loop, no destructive force-push; format only 9 CI-reported source paths. GitHub Actions formatter run `40639106678` **succeeded**, bot pushed `783fe3e3b09a20d62dd9cb21bcb4f5f2e0405f71`; this is formatting only. Fresh CI `40639198899` for `74e1767606` was **queued** at last observation. Read jobs/logs of *newest main* run, fix any remaining actual Vitest/SQL/lint issues.
- Google Drive documentation: project-specific existing file **`2026-10-28 — PPPMTL — Relève technique menu, Clover, CI et déploiement — GPT-6`** at https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit (other agent wrote full past context). Global TAKATAK `00 — JOURNAL — État en direct` at https://docs.google.com/document/d/14ONf8gWaMnX5cHiOWMheI0IDUugLfsR_MZ_gj0Szoqk/edit received a separate, dated high-level PPP section through Docs API, preserving old content. Update project-specific doc with final CI result and commit, not a duplicate Google Doc.

### Current verification limits and actual environment

- **Historically verified 26 Oct:** `pppmtl.com` served via native GitHub-App auto deploy to Coolify resource `pppmtl` on Contabo vps2; exact `48c00a4` had been verified finished/healthy. **No October 28 deployed SHA/interactive mobile test confirmed by this session.** Public `/menu` and `/healthz` could not be fetched via the current public verification tool; connected browser could not open tabs because not launched in originating browser context.
- **Clover:** site catalog is a 2026-10-07 snapshot export (175 items, 218 groups); server can query live Clover if a valid configured token exists, but **this session did not confirm a live connected merchant account**. Drive central journal says merchant e-commerce/webhook/REST credentials were prepared, yet not installed in Coolify. Never expose/copy secrets. Live checkout remains intentionally off pending #5/#6.
- **Build/typecheck on `747cb837c`: passed (CI 40638818589).** Lint on that SHA failed before format bot; SQL test failed fixture before correction. Newest checks not yet green. `PPPMTL One-Time Formatter` run succeeded on 783fe3e; do not mistake this for full suite passing.
- GitHub Actions deployment-fallback `.github/workflows/deploy-coolify.yml` is **skipped by design**: native Coolify auto-deploy is the active channel, and both must never be enabled together.
- GitHub Issues still include #5 central TAKATAK entitlement/tenant gate, #6/#13 durable PostgreSQL checkout/webhooks/outbox, #7 historical runner issue, and newer #14–#18. These are not closed by menu UX changes.

### Next exact sequence

1. Fetch latest `main` (there were concurrent agents); read open WORKLOG claims, latest CI jobs and logs. Confirm build, typecheck, ESLint, Vitest, PostgreSQL 0001–0003 and SQL rollback probes. If red, fix demonstrated defects without disabling checks.
2. Verify Coolify deployment status and **exact SHA** for `main`; check `/healthz`, ensure no accidental Clover payment enabled. If inaccessible, record that instead of claiming instant deploy succeeded.
3. Interactive smoke tests: mobile Desserts category tap, swipe, sticky nav, browser back, modal required-group scroll; desktop mouse and keyboard, reduced-motion. Source code review is *not* the same as end-to-end test.
4. Validate real burger/pita/pizza/chicken/dessert modifier groups against Clover (required constraints and payload parity); remove no options or prices. If verified authenticated Clover credentials + DB durable release exist then resume scoped integration; otherwise keep checkout fail-closed.
5. Update the *same* project Google Drive handoff note and GitHub docs after new evidence, then finish WORKLOG line; never disclose secrets or create duplicate project records.

**Access and blockers:** A current Coolify deployment status inspector/authorized cloud browser, legitimate app-side Clover credentials and `DATABASE_URL` (not exposed in documents), verified TAKATAK authorization scope, and hands-on device inspection are still needed for end-to-end verification. No payment, order or print success claimed.

---



## CURRENT HANDOFF — 2026-10-28 01:xx (America/Toronto) — menu / Clover / CI / Drive

**Repo:** `takatakca/pppmtl`, `main`; latest main reviewed just before this handoff: `74e1767606a` (another agent's SQL fixture correction). **Fetching current HEAD is mandatory before working; ongoing agents are publishing concurrently.** Prior October 26 verified Coolify release was `48c00a4`, NOT proof the 28 October source is live.

**Owner's current request:** fix Desserts and other category swipe/lag, order product choices correctly (required dish → sauce → vegetables/garnishes → beverage → trio → combo → extras, only if applicable), preserve all actual Clover IDs/min-max/prices, audit website/Clover connection, record notes to GitHub first and mirror to the correct Google Drive project folder before finishing.

### Completed in this session / duplicate-work warning

- Claimed this work at startup in `WORKLOG.md` (commit `4dae445b2`). Found another agent with a parallel active claim `77b3102b6`. On re-fetching `src/routes/menu.tsx` discovered that agent had just changed it; aborted conflicting edit rather than overwriting progress.
- **Other agent's independently committed UX changes reviewed:** `b927e59f8` for sticky category strip/vertical scroll competition; `a9389f835` for Clover group preparation rank while retaining actual backend constraints; `c88097721` adds group-order tests; `b88ec0f62` confines required-option focus to modal scroll; `747cb837c` reduces staggered grid entry latency. Later another agent pushed `95eaba2b` CI targeted formatting workflow, `783fe3e3` formatting, `26b1a8e8` and `74e176760` SQL-fixture corrections. **Do not redo or revert these commits.**
- **This GPT-6 agent's CI repairs:** inspected GitHub Actions CI `40364935041` logs; runners are now allocated. Build and TypeScript passed; lint failed with Prettier errors; PostgreSQL preflight passed but `node --test` had one incorrect fixture (4/5). Changed fixture and moved Node tests out of Vitest discovery to `scripts/sql-migration-check.cases.mjs` (`004e9c903`), updated `.github/workflows/ci.yml` (`e1d64aa`), deleted conflicting `scripts/__tests__/check-sql-migrations.test.mjs` (`9702122`). Follow-on `74e176760` correctly ensures `$$;` in the current fixture. None of this establishes a new green end-to-end CI without inspecting the latest run.
- GitHub detailed dated history and audit: [`docs/agent-notes/2026-10-28-menu-clover-audit.md`](agent-notes/2026-10-28-menu-clover-audit.md), committed `1f211c1e48b9d30759bd564be39ba4601ee7d8da`. Updated the other four canonical docs.
- **Google Drive mirror actually created, populated, moved and verified** in `PPP Pizzeria` folder (`1yM2IlDsbgPlQyVaWmawnotFN0TxIQMwj`): [2026-10-28 — PPPMTL — Relève technique menu, Clover, CI et déploiement — GPT-6](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit). It records the previous Oct 26 release, PR #12, owner image decision #18, Clover integration boundaries, this session's Git SHA work and next actions. Google Drive's `TAKATAK — MAIN / 00 — JOURNAL — État en direct` already contained a **separate** concurrent agent's summary of menu/Clover work; do not create duplicates or overwrite it.

### Verification and limits

- Used authenticated GitHub connector to read `AGENTS.md`, `WORKLOG.md`, five canonical docs, source files, menu snapshot, branches, issues, commits, `40364935041` job logs and later Action runs.
- GitHub provided actual assigned runners, Nitro build success, TypeScript success, lint failure, broken Node fixture. Latest looked-up `40639198899` on `74e176760` was pending; no green status is claimed.
- Direct external read of `https://pppmtl.com/menu` failed with cache miss and `https://pppmtl.com/healthz` was unavailable via this environment. **No true mobile browser interaction or exact current production SHA could be verified.**
- Current Clover menu snapshot: 175 items, 218 option groups, mapped to site products. Central TAKATAK Drive journal says merchant e-commerce/webhook/REST credentials prepared in another session, **not yet shown injected into Coolify**, and `DATABASE_URL` + end-to-end test outstanding. No secrets read or committed. Keep live payments fail-closed.
- Production app's known historical deployment: Coolify GitHub-App native autodeploy on Contabo VPS2 (26 Oct documentation), alternative `.github/workflows/deploy-coolify.yml` intentionally disabled. Do not enable both.

### Next exact actions (without duplicating another agent)

1. Re-read current HEAD, `WORKLOG.md` and `docs/agent-notes/2026-10-28-menu-clover-audit.md`; inspect CI runs/jobs for the **latest** SHA. Fix remaining lint/Vitest/PostgreSQL errors only if not already corrected by concurrent agent, then verify passing actual jobs.
2. Obtain approved deployed Coolify revision and browse PPPMTL live menu on mobile; test tap Desserts, large category list, sticky strip, item-sheet required-field scrolling, keyboard and reduced motion. Record evidence and any discovered residual bug, do not claim deployed based on push alone.
3. On real representative products check that every group belongs to that specific Clover item; preserve ID, min/max, prices and unknown-group ordering; keep the owner's Canva finished-yellow imagery decision (#18).
4. The direct Clover payment/customer connection remains gated by issues #5/#6: verified TAKATAK identity and PostgreSQL persistent checkout/webhook/outbox, safe worker/printer replays, secure server-only credentials, tested live merchant configuration. **Do not deploy paid checkout as a shortcut.**
5. Continue canonical GitHub handoff notes and append only new facts to the PPP Google Drive project doc above and main central journal, never repeat an existing agent's note or expose tokens.

**Last session files:** `WORKLOG.md`; `scripts/sql-migration-check.cases.mjs`; `.github/workflows/ci.yml`; deleted `scripts/__tests__/check-sql-migrations.test.mjs`; `docs/agent-notes/2026-10-28-menu-clover-audit.md`; `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, this handoff. **No verified new site deployment**.

---



## CURRENT HANDOFF — 2026-10-26 (UTC)

**Production now runs on Coolify, verified.** `https://pppmtl.com` and `https://www.pppmtl.com` are served by Coolify application `pppmtl` (uuid `r13hz1mmbi4eeoc6ssxbvxnv`, project PPPMTL) on server **vps2** (Contabo, 209.145.49.63), branch `main`, native **Coolify GitHub-App auto-deploy ON**. The MochaHost Passenger copy (`~/pppmtl_node`) is no longer receiving traffic and is kept only as a rollback.

- **Release verified:** `48c00a4` (hydration fix) was deployed by a GitHub **webhook** 3 s after the push (Coolify deployment `pqqwxhcy2jctxxhcblwafvia`, status `finished`, container healthy on `/healthz`). Every later push to `main` deploys the same way.
- **Build:** Nixpacks, Node 22, `npm install -g bun && bun install --frozen-lockfile`, `bun run build`, start `node .output/server/index.mjs`, port 3000. Env: `NITRO_PRESET=node-server`, `PUBLIC_SITE_URL=https://pppmtl.com`, `NIXPACKS_NODE_VERSION=22`.
- **Secrets set in Coolify on 2026-10-26** (random, 48 characters, values only in Coolify): `PPP_ORDER_ACCESS_SECRET`, `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`. Verified live: a wrong token is refused, the real token opens `/admin/orders`.
- **Not set (owner action):** Clover credentials, `DATABASE_URL`. Live card payment stays disabled by design (`ordersPersistAcrossRestarts = false`, issue #6). Customers who press "Pay with Clover" see "This restaurant is not taking online orders yet" with a call button (verified live).
- **DNS (MochaHost zone):** apex A → 209.145.49.63 (TTL 300), `www` CNAME → apex, `ftp` A → 209.42.24.127. Mail stays on MochaHost: MX, mail, webmail, SPF and DKIM are unchanged. **Added** `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:admin@pppmtl.com; fo=1` (monitor only). TLS: Let's Encrypt via Traefik, auto-renewed.
- **Fixed in `48c00a4`:** React #418 on home, menu and offers. The favourite button sat inside the product-card button (invalid HTML). Typecheck, ESLint, Prettier, 134 Vitest tests and the Nitro build pass locally. The live site shows no hydration error on 20 pages.
- **Known, unrelated:** `bun run test` reports `scripts/__tests__/check-sql-migrations.test.mjs` as a failed suite ("No test suite found"): it is a `node --test` file that Vitest also collects, and 1 of its 5 node tests fails. Not touched here.
- **Do not also enable** `.github/workflows/deploy-coolify.yml` (`PPPMTL_DEPLOY_VIA_ACTIONS`): native auto-deploy is the active mechanism.

**Next exact action:** owner supplies the Clover credentials and approves the durable PostgreSQL order store (issue #6) before any live payment. A PostgreSQL database can be created on Coolify vps2. After a few stable days, stop the MochaHost `pppmtl_node` app to free a MochaHost process.

---

## PREVIOUS HANDOFF — 2026-10-16 (America/Toronto)

**Repository:** `takatakca/pppmtl` (private), branch `main`, push/admin confirmed. **Main HEAD verified before this handoff update:** `99a20285128487132da2dc61914c95599639b646` (`docs/DB_ROLLOUT.md`); this handoff update and subsequent WORKLOG update create later commits. **Always fetch the real GitHub HEAD**. No open PRs at resume; issues #5 (TAKATAK Auth), #6 (durable checkout/outbox) and #7 (GitHub Actions runner provisioning) remain open.

### Last completed task

**Critical source repair:** `db/migrations/0002_ppp_atomic_payments.sql` was actually malformed. The previous agent's final string substitution truncated the `coalesce(p_payload_digest, '') !~ '^[a-f0-9]{64}$' OR` expression and repeated the remainder of the PL/pgSQL function after `COMMIT;`. Restored the complete validation and removed the second tail (commit `3eba0bbb1de512e3c56e89f26bcd0323941f10cc`).

**Preflight:** created `scripts/check-sql-migrations.mjs`, `scripts/__tests__/check-sql-migrations.test.mjs`, wired the Node structural test to the PostgreSQL job in `.github/workflows/ci.yml`. The checks detect duplicate/missing transaction bounds, unmatched dollar quotes and missing Clover 0002 digest/status guards. Node 22 was used to run a local reproduction of the five checker tests; **all five passed**. Independently inspected current GitHub migration file text: each of 0001 and 0002 has exactly one BEGIN/COMMIT, and 0002 has two function bodies/four dollar delimiters. **This is not a PostgreSQL syntax/execution test**.

**Server code:** added `src/lib/orders/postgres-transactions.server.ts` and `src/lib/orders/__tests__/postgres-transactions.test.ts` with an injected pool/client boundary, `BEGIN` → bound tenant-local `set_config` → COMMIT/ROLLBACK and guaranteed release, SQL-backed guest-order idempotency, Clover checkout session write before redirection and previously verified signed-event persistence. Guest storage rejects any browser-claimed customer identity and refuses `isGuest=false` without master verification; checkout destination requires Clover HTTPS hostname. **No database driver/pool has been provisioned or integrated into `order-service.ts` yet. Mock Vitest tests were authored but have not executed.**

**Docs:** updated `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DB_ROLLOUT.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`; `WORKLOG.md` claimed active task and must be marked partial at completion.

### Current and next work

1. **#7 — CI infrastructure:** run 38848538433 from the previous session had both jobs fail with no assigned runner and `steps=[]`. Newly pushed commits launched fresh CI attempts, including `38883685755` (pending when checked); distinguish queued work from failed runnerless jobs. Inspect Actions account/repository billing, hosted runner availability and policy. Once a runner actually executes jobs, run the exact current-main quality/test/build + PostgreSQL 0001/0002 SQL smoke suite, fix *actual* failures. Do not keep rerunning identical runnerless attempts.
2. **#6 — Production durability:** provision an approved PostgreSQL service + restricted role (no new billable Supabase project), apply both reviewed migrations and run the signed-payment/RLS tests. Connect the injected adapter to the existing synchronous order API by a carefully reviewed async/storage transition; ensure a checkout is durably committed before returning its payment URL. Add verified location→tenant scope, durable signed-webhook inbox, parallel/lease recovery, Clover title+print worker with ambiguous print/manual-review handling, reconciled refund/cancellation and backup/restart proof. **Keep `ordersPersistAcrossRestarts=false`.**
3. **#5 — Verified central identity:** integrate a PPPMTL-specific TAKATAK authorization assertion and server-side tenant/product entitlements; never reuse 1LV keys. Keep guest ID null until verified. Replace temporary admin login with TAKATAK roles before launching.
4. **Deployment:** identify the actual Coolify/Contabo/other PPPMTL application, HTTPS domain and scoped secrets; use CI-gated deployment only after successful checks; verify exact release SHA and `/healthz`, not just a queued deployment. At this handoff, public site fetch returned HTTP 403 and `/healthz` could not be read. These do not prove a release.

### Files changed in this session

`db/migrations/0002_ppp_atomic_payments.sql`, `scripts/check-sql-migrations.mjs`, `scripts/__tests__/check-sql-migrations.test.mjs`, `.github/workflows/ci.yml`, `src/lib/orders/postgres-transactions.server.ts`, `src/lib/orders/__tests__/postgres-transactions.test.ts`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/DB_ROLLOUT.md`, `WORKLOG.md`, this handoff.

### Verification performed

- Read from authenticated GitHub: `main` branch SHA, repository access, AGENTS.md, prior handoff, issue/PR lists, CI workflows and runs, relevant SQL and order source. Pushed normal SHA-guarded file commits on authorized `main`; re-read the repaired migration, structural checker and the adapter. No force-push.
- Ran `node --test` on an equivalent local temporary copy of the five migration-preflight tests: **5 pass / 0 fail**. This verifies the checker logic only; the repository's exact files and complete Vitest/build were not executed locally.
- Inspected both migration files' actual GitHub contents with structural assertions; no double commit/trailing SQL issue remained.
- GitHub Actions runs up to `38883685755` were checked; prior attempted CI executions had `runner_id=0`/no steps. A new CI was pending at last check. No successful end-to-end CI, database migration, payment/refund or printer recovery was observed.
- Public `https://pppmtl.com/healthz` inaccessible; `https://pppmtl.com` returned 403 from web fetch. No functioning production SHA can be attested.

### Deployment status and outstanding accesses

**NOT DEPLOYED / VERIFIED IN THIS SESSION.** CI-triggered Coolify workflow has been skipped or awaits upstream status; the PPPMTL Coolify app and live database are not identified through connected tools. Production Clover Hosted Checkout is still fail-closed because orders remain in-memory. Need working GitHub-hosted runner allocation, an approved PostgreSQL target and migration credentials, PPP-specific verified TAKATAK assertion issuer/tenant mapping, merchant-side credentials, actual Coolify service and deploy API access. Never commit secrets. The connection to an external session orchestrator was not present; a prompt alone cannot restart stopped agent sessions.

### Next exact executable operation

Fetch `main` and latest CI jobs. If runnerless persists, implement/review the PostgreSQL-backed order/webhook/outbox path and scoped TAKATAK server assertions in source without enabling live payments. Execute full Postgres SQL/TypeScript checks as soon as an actual runner/DB exists; then complete deployment/rollback verification. Keep AGENTS/WORKLOG and these five docs in sync.

---



## CURRENT HANDOFF — 2026-10-15 late evening (America/Toronto)

**Repository:** `takatakca/pppmtl` · **branch:** `main`, direct pushes permitted and performed without force-push.  
**Latest main SHA confirmed immediately before this handoff update:** `861487b34d26e74fef1a3f65733fef6fff6694de` (`WORKLOG.md`). Updating THIS handoff produces a later SHA; read the actual GitHub branch HEAD at next launch.  
**Open issues:** [#5 authenticated TAKATAK/tenant permissions](https://github.com/takatakca/pppmtl/issues/5), [#6 durable order/payment/webhook store](https://github.com/takatakca/pppmtl/issues/6), [#7 GitHub Actions runner provisioning](https://github.com/takatakca/pppmtl/issues/7). No PRs open at the start.

### Last completed code tasks (committed, not production verified)

- `src/lib/integration/__tests__/clover.test.ts`: mocked Clover checkout now explicitly uses `CLOVER_ENV=sandbox`. Previously live-mode fail-closed safety prevented mocked checkout tests from executing their intended path.
- `src/lib/integration/providers/clover/orders.ts`: do not price or create a live Clover checkout using fallback static inventory when the Clover REST feed cannot be read. Sandbox may use the snapshot; production requires the provider-backed catalogue.
- `src/lib/integration/providers/clover/config.server.ts`: production payment readiness now also requires a REST token in addition to durable storage/merchant/Hosted Checkout/webhook credentials. **The in-memory storage guard still disables live payments.**
- `db/migrations/0002_ppp_atomic_payments.sql`: security-invoker `ppp.create_order_once` (tenant-scoped order idempotency) and `ppp.record_verified_clover_payment` (server-verified payment event deduplication, conflict checks, paid status update and a unique `CLOVER_TITLE` intent). Requires same-transaction `SET LOCAL ppp.tenant_id`; PUBLIC function EXECUTE revoked. No Clover signature is checked inside SQL; the caller must verify it. **No application DB driver calls these functions yet.**
- `db/tests/atomic-payments.sql`: rollback-only tests for same-tenant idempotency, duplicate signed webhook receipts, mismatched payload digest, paid order consistency, unique title-only outbox and cross-tenant session invisibility. `.github/workflows/ci.yml` now applies migrations 0001 and 0002 and runs both PostgreSQL tests as a restricted role.
- `src/lib/integration/core/webhook-body.server.ts` and `src/lib/integration/providers/clover/webhook.ts`: public incoming Clover webhook body limited to 128 KiB **while streaming**, ahead of HMAC/JSON work; return HTTP 413 for oversized, 400 for malformed body. Added `src/lib/integration/__tests__/webhook-body.test.ts` to cover raw bytes, streamed/declared size and handler rejection. Align test formatting with `.prettierrc`.
- Updated `docs/DB_ROLLOUT.md`, `docs/TASK_QUEUE.md`, `docs/PROJECT_STATUS.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md` and `WORKLOG.md` with explicit source-vs-deployed status and irreversible-payment release gates.

### Currently active / blocked work

**Priority 1 — #7:** Restore actual GitHub Actions runner assignment. Latest inspected run [38848450042](https://github.com/takatakca/pppmtl/actions/runs/38848450042) failed both `Typecheck, lint, tests and server build` and `PostgreSQL schema and tenant isolation` with `runner_id: 0` and **zero executed steps**. This is consistent with previous runnerless failures. Review GitHub repository/org billing, Actions restrictions and runner availability in Settings. No tool surfaced the admin billing/runner settings. Re-run CI on the exact current `main` SHA after the runner issue is resolved. Fix real build, types, lint, Vitest or PostgreSQL diagnostics only once the runner actually executes commands.

**Priority 2 — #6:** Obtain approved PostgreSQL connection/roles and staging migration access; review and run migrations 0001/0002 in order, test rollback/recovery, implement TypeScript transactional adapter and lifecycle that atomically stores checkout sessions before external redirection. Add durable webhook lease/retries, worker for Clover title, and print only after title with provider-side read-before-print and ambiguity/manual review. Tests must prove parallel requests, restarts, duplicate signatures and cross-tenant isolation. Schema/function SQL alone is **not** a working durable order service; keep `ordersPersistAcrossRestarts=false`.

**Priority 3 — #5:** Integrate validated TAKATAK identity and product/tenant entitlements through a dedicated PPPMTL-scoped API/assertion; never reuse another app's `TAKATAK_1LV_API_KEY`. Replace the temporary admin token with role-scoped operations login and authorize cross-device order history only via verified user identity.

**Priority 4 — deploy:** Identify PPPMTL's actual authorized Coolify/Contabo or other deployment target, provision scoped secrets and HTTPS without changing email DNS, then use **one** CI-gated deploy mechanism. Test exact commit SHA, HTTPS health and real credentials in staging. Do not enable live Clover production checkout without durable orders and verified backend/workers.

### Files written this continuation

`WORKLOG.md`, `src/lib/integration/__tests__/clover.test.ts`, `src/lib/integration/__tests__/clover-readiness.test.ts`, `src/lib/integration/providers/clover/orders.ts`, `src/lib/integration/providers/clover/config.server.ts`, `src/lib/integration/core/webhook-body.server.ts`, `src/lib/integration/providers/clover/webhook.ts`, `src/lib/integration/__tests__/webhook-body.test.ts`, `db/migrations/0002_ppp_atomic_payments.sql`, `db/tests/atomic-payments.sql`, `.github/workflows/ci.yml`, all five canonical docs and this file.

### Verification/commands genuinely performed

- Through the authenticated GitHub connector: read `AGENTS.md`, previous handoff, `WORKLOG.md`, queue/status, `main`, latest Actions runs/jobs, issues and PRs; reviewed relevant TypeScript, SQL and workflows; committed source changes on `main`, read-back/verified the latest branch head.
- GitHub Actions automatically launched after commits; checked run `38848450042`: both jobs failed **without an assigned runner or steps**. No successful new code build, typecheck, lint, Vitest, PostgreSQL migration/probe or outbox integration test can be claimed.
- Local runtime check: Node 22 exists, but Bun, `psql`, `postgres` server and authenticated private-repository clone/build access are unavailable. No real PostgreSQL or live Clover requests were executed.
- All source commits were published with ordinary updates. No force-push or secret was disclosed.

### Real deployment status

**NOT VERIFIED / NO SUCCESS CLAIMED.** The Coolify opt-in deploy workflow is skipped because CI has not succeeded and the target is not proven configured. No live application SHA, backend liveness, real card payment, database migration or print-out was observed. Live Clover payment remains fail-closed while the in-memory order store is in use. The newly added SQL functions must NOT be described as activated.

### Resume directly without redoing work

Re-read the first sections here, then `AGENTS.md`, `WORKLOG.md`, queue, deployment docs; fetch actual `main` HEAD and latest jobs. Do **not** rerun an identically runnerless CI repeatedly without a changed condition. Work on the next independently executable issue #6/#5 step while Actions runner provisioning is blocked, and preserve the above safeguards. No external autonomous session orchestrator was connected; automatic self-restart is not available from this chat alone.

---



## CURRENT HANDOFF — 2026-10-15, session continued after 15:04 Montréal

**Repository:** `takatakca/pppmtl` · **Release branch:** `main` (write permissions confirmed).  
**Last confirmed pushed commit BEFORE this handoff update:** `4942f45fcd817fe357111044ab09d94a4477938d` (WORKLOG). This file update creates another commit: always read the actual `main` SHA before writing further. No force push.  
**Open issues:** [#5 TAKATAK Auth and tenant permissions](https://github.com/takatakca/pppmtl/issues/5), [#6 PostgreSQL durable order/webhook/outbox](https://github.com/takatakca/pppmtl/issues/6), [#7 GitHub Actions runnerless jobs](https://github.com/takatakca/pppmtl/issues/7). No open PRs were found at resume.

### Last task completed (source commits pushed; production remains blocked)

- **Clover webhook correctness:** `src/lib/integration/providers/clover/webhook.ts` validates signed `PAYMENT` type, provider payment ID, checkout session ID and exact expected merchant before applying payment; rejects wrong merchant. Reversible REST lookup/title failures and unexpected exceptions release in-process replay claims, log a redacted error and return HTTP 503 plus Retry-After. Print failure is surfaced for manual review, not a claim that fulfilment succeeded.
- **Replay helper:** `src/lib/integration/core/webhook-security.ts` gained `releaseWebhookDelivery`. Reminder: still in-process memory, not durable and not exactly-once; #6 is critical.
- **Tests added:** `src/lib/integration/__tests__/clover.test.ts` has wrong-merchant, wrong-event, temporary REST error and thrown-exception retry cases. Also `clover-readiness.test.ts` verifies the live payment safety guard under multiple `NODE_ENV` values.
- **Clover payment gating:** `src/lib/integration/providers/clover/config.server.ts` blocks `CLOVER_ENV=production` when `ordersPersistAcrossRestarts=false`, regardless of Node environment.
- **PostgreSQL tenant safety:** `db/migrations/0001_ppp_orders.sql` now uses composite `(tenant_id, order_id)` foreign keys and `FORCE ROW LEVEL SECURITY` for all PPP tables; `db/tests/tenant-isolation.sql` tests no cross-tenant reads/writes/outbox references in a rollback-only transaction.
- **CI:** `.github/workflows/ci.yml` gained a PostgreSQL 16 service job that applies the migration on an ephemeral instance and runs the isolation test as a restricted role. **No PostgreSQL job has actually executed: GitHub runners are not being provisioned.**
- **CD:** `.github/workflows/deploy-coolify.yml` now uses the official `GET /api/v1/deployments/{uuid}` after the POST, waits for `finished`, requires deployment commit equals the passing CI SHA, and verifies optional `PPPMTL_HEALTHCHECK_URL` (default HTTPS `https://pppmtl.com/healthz`). Deploy job remains opt-in/disabled and untested against a real resource.
- **Documentation:** `docs/DB_ROLLOUT.md` created; `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md` and `WORKLOG.md` updated.

### Next exact action — unfinished task

**1. CI infrastructure first:** investigate [issue #7](https://github.com/takatakca/pppmtl/issues/7) with GitHub repository/organization Actions policies, billing quota and runner provisioning. Attempt #2 of run `38776419726` was re-triggered through the authenticated GitHub plugin but again failed without running steps. Newest verified CI run `38792461370` failed, as did both jobs of `38792224759`; the GitHub Actions job response had `runner_id=0`, an empty runner name and `steps=[]`. Previous job logs failed with 404 BlobNotFound. **Do not assume these are compile/test failures.** Once a runner becomes available, rerun current-main CI and correct any real Nitro, TypeScript, ESLint, Vitest or PostgreSQL test diagnostics.

**2. Durable payments:** implement a real authorized PostgreSQL connection, verified tenant-bound transactions, persistent order creation, provider IDs, webhook deduplication, recovery worker, print-once outbox, backup/restore and integration tests. SQL exists but has never been applied to production or staging. Do NOT flip `ordersPersistAcrossRestarts` without actually replacing the store. See `docs/DB_ROLLOUT.md`.

**3. Identity:** integrate the TAKATAK master authority via PPP-specific scoped verification and role/tenant entitlements. Do not reuse the existing 1LV credential. Existing temporary admin cookie and signed guest receipts are not full TAKATAK SSO (issue #5).

**4. Hosting:** identify/authorize PPPMTL's actual Coolify/Contabo application (or another verified target), set server secrets without exposing them, attach correct domain and HTTPS, keep DNS email records intact; enable one deployment mechanism only after green CI, and confirm resulting revision/health. Only after durable payment checks may actual merchant checkout be enabled.

### Verification performed and deployment evidence

- Read `AGENTS.md`, prior handoff, tasks/status, GitHub HEAD/PRs/issues, source, checkout/security/webhook modules, workflows and recent GitHub Actions jobs.
- Pushed normal GitHub commits on `main`, read back updated webhook code, migration and CI workflows. All source modifications are recorded in WORKLOG; no local git clone was possible because this environment cannot resolve private GitHub via container DNS.
- Retried one old failed CI job through the GitHub API; still failed before starting its runner. No new build, ESLint, TypeScript, Vitest or SQL probe success can be attested.
- Verified Coolify's documented POST `/api/v1/deploy` and GET `/api/v1/deployments/{uuid}` API contracts, but **did not** call a real authenticated Coolify instance.
- External check: `https://pppmtl.com` returned HTTP 403 via the public fetch tool and `https://pppmtl.com/healthz` could not be retrieved. Neither is evidence of a working release.
- **Real deployment status: NOT VERIFIED / NO SUCCESS CLAIMED.** Optional Coolify workflow runs are skipped. No live payment, checkout, webhook printer or DB transaction was performed.
- Access required: Actions runners, authorized database/migration/app role, PPP-specific TAKATAK assertion service, live merchant credentials, identified Coolify instance and scoped API token. Never record credential values in docs or GitHub history.

### Files changed in this continuation

`src/lib/integration/providers/clover/webhook.ts`, `src/lib/integration/core/webhook-security.ts`, `src/lib/integration/providers/clover/config.server.ts`, `src/lib/integration/__tests__/clover.test.ts`, `src/lib/integration/__tests__/clover-readiness.test.ts`, `db/migrations/0001_ppp_orders.sql`, `db/tests/tenant-isolation.sql`, `.github/workflows/deploy-coolify.yml`, `.github/workflows/ci.yml`, `docs/DB_ROLLOUT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `WORKLOG.md`, and this handoff.

### Agent continuity

Read this section and then the prior handoff. Do not redo merged PR #4 or previously shipped safety improvements. Maintain TAKATAK's central identity authority and strict tenant boundaries. An external orchestrator can restart future sessions only after it has been explicitly installed and authorized; a prompt cannot self-restart an interrupted agent. No orchestrator was connected or configured here.

---


## CURRENT HANDOFF — 2026-10-15, Montréal

**Repository:** `takatakca/pppmtl` (private) · **branch:** `main` · permission: GitHub write/admin.  
**Last pushed commit verified just before this handoff file update:** `74f7b478551d53a59002a6648572950bdc0254eb` (WORKLOG). This handoff update itself becomes the next commit; always fetch the actual branch head before further writes.  
**Open PRs:** none at session start. **Open issues:** #5 identity/permissions, #6 durable orders/Clover idempotency, #7 GitHub Actions runnerless failures.

### Last completed technical task

- Prior 2026-10-14 formatter cleanup succeeded via GitHub Actions bot commit `2de37b9afd521201d0f29dfff896f08a6fd7e0b5`.
- Hardened `src/lib/integration/providers/clover/checkout.ts`: only safe integer quantities 1–50 accepted; rejected fractions/non-finite values rather than rounding.
- Added `ordersPersistAcrossRestarts = false` in `order-store.server.ts`. `cloverCheckoutConfigured()` now **fails closed for real production checkout** (`NODE_ENV=production`, `CLOVER_ENV=production`) when durability is false; also requires the Clover webhook secret. It still allows configured sandbox tests; do not turn the durability flag on without a real transactional implementation.
- `src/lib/security/guest-identity.ts` makes every checkout a guest until a real TAKATAK session can be verified; browser-claimed `customerId` and `takatakCustomerId` are discarded in `placeOrder`.
- Added `src/lib/integration/__tests__/clover-readiness.test.ts` and `src/lib/security/__tests__/guest-identity.test.ts`; **tests have been written but not confirmed executed on a runner**.
- Investigated `takatakca/takatak-v1`: it has Supabase Auth and internal Master API OTP/identity routes. Existing master API authorization is specifically bound to 1LV; **never borrow `TAKATAK_1LV_API_KEY` for PPPMTL**. Requirements documented in `docs/IDENTITY_INTEGRATION.md`.
- Updated README/status/queue/deployment/decisions and switched the formatter workflow to manual trigger only, to avoid unplanned main pushes from bots.

### Currently blocked / next exact executable action

**#7 FIRST:** [Review run 38775503560](https://github.com/takatakca/pppmtl/actions/runs/38775503560) and the most recent failed [PPPMTL CI runs](https://github.com/takatakca/pppmtl/actions). October 15 runs, including 38775503560 and formatter 38775503784, report `runner_id=0`, empty `steps: []`, and their GitHub job-log fetch fails 404 `BlobNotFound`. This means no observed build, typecheck, lint or tests for the new code. GitHub's global status page lists Actions operational on October 15; this does not prove this repository's quota/billing/runner health. Review repository/org Actions/billing quotas, enabled runners and workflow job UI; resolve provisioning or ask GitHub support if necessary. Do not guess the cause and do not weaken CI. Then run **one real** `bun install --frozen-lockfile; NITRO_PRESET=node-server bun run build; bun run typecheck; bun run lint; bun run test` on current `main`, fix any actual diagnostics, and push.

**#6 SECOND:** `db/migrations/0001_ppp_orders.sql` exists but was not applied; no PostgreSQL connection, migration deploy, durable adapter, transactional webhook claims/outbox, backup or recovery test exists. Implement it with an authorized dedicated database (TAKATAK tenant scopes), verify retry/print idempotency and only then change checkout readiness.

**#5 THIRD:** implement scoped TAKATAK ↔ PPPMTL asserted customer identity and server-side tenant entitlements (see IDENTITY_INTEGRATION.md). Current temporary admin session is not TAKATAK SSO.

### Files changed during this continuation

`src/lib/integration/providers/clover/checkout.ts`, `src/lib/integration/providers/clover/config.server.ts`, `src/lib/integration/__tests__/clover-readiness.test.ts`, `src/lib/orders/order-store.server.ts`, `src/lib/orders/orders.functions.ts`, `src/lib/security/guest-identity.ts`, `src/lib/security/__tests__/guest-identity.test.ts`, `.github/workflows/format-once.yml`, `README.md`, `WORKLOG.md`, `docs/IDENTITY_INTEGRATION.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, and this handoff.

### Verification and access actually used

- Inspected GitHub repository permissions, `main` SHA, open issues/PRs, previous GitHub Actions run metadata, job summaries and historical logs through authenticated GitHub connector; commits above pushed and verified by head/sha reads.
- Latest **observed successful individual checks** remain from the 2026-10-14 CI run `38614204613`: Nitro build and TypeScript passed; ESLint failed Prettier formatting (formatter bot later changed source). **No comprehensive green CI on current head**.
- Attempted to fetch October 15 job logs, but GitHub returned 404 BlobNotFound; `runner_id=0` and no steps are observable. No evidence these jobs executed any build command.
- Consulted official Coolify API docs: `POST /api/v1/deploy?uuid=...` is supported, but no authenticated PPPMTL Coolify app or active deployment was found.
- Attempted external `https://pppmtl.com/healthz`; current web fetch could not access the URL. No live deployed SHA/version, HTTP health or Clover transaction is verified.
- Local container has no GitHub DNS/network credentials for cloning the private repository and cannot install the project's locked dependencies there.
- External access still needed: actual production host/Coolify app, deployed branch/domain mapping, DB/Pg credentials and migration rights, properly scoped TAKATAK assertion auth backend, Clover merchant/webhook secrets, and functioning GitHub Actions runners. Never expose secrets in GitHub, UI or docs.

### Production/deployment status

**NOT DEPLOYED OR VERIFIED IN THIS SESSION.** The opt-in Coolify workflow remains skipped; deployment must be gated by green CI and a matching exact `main` SHA. Real Clover production charges are now blocked in source until order storage is durable. Continue with all independent code/docs work, but do not claim a live launch or complete issue #5/#6/#7.

### Resume instructions

Read `AGENTS.md`, this current section, `WORKLOG.md`, `docs/TASK_QUEUE.md` and `docs/DEPLOYMENT.md`. Check `main` and GitHub Actions, then resume issue #7 recovery; once a working runner exists, address real CI diagnostics and implement #6/#5. No force-push and no duplicating already merged work.

---

## HISTORICAL HANDOFF — 2026-10-14


**Date:** 2026-10-14 (America/Toronto)  
**Repository:** [takatakca/pppmtl](https://github.com/takatakca/pppmtl) (private)  
**Release branch:** `main` · GitHub connection: admin/push granted  
**Last confirmed pushed commit before this handoff document:** `326eaa047f8aa731eee3e1ef5c3a8e0dc6e0ac2c` (WORKLOG update).  
**This handoff document itself is a later commit:** always read the current branch SHA from GitHub before making changes. No force push.

## Last completed work

1. Reused and merged PR #4 (commit `c93d17b`): NDG 16:00–03:00, Saint-Léonard 10:00–23:00, Hochelaga all-brand location with hours unspecified until approval.
2. Hardened checkout return so `?paid=1` does not imply payment; preserved carts and rejected invalid modifier selections and quantities.
3. Implemented a **temporary** server-side auth seam:
   - `src/lib/security/admin.server.ts`, `admin.functions.ts`, `src/routes/admin.sign-in.tsx`: 8-hour signed HttpOnly admin cookie, secure operations sign-in/logout. Admin functions in `src/lib/orders/orders.functions.ts` and `src/lib/integration/integrations.functions.ts` now require a session.
   - `src/lib/security/order-access.server.ts`: signed 14-day browser-scoped order grants; server functions no longer trust a caller-supplied phone/customer ID to return another customer's orders.
   - Per-browser random HttpOnly checkout nonce added to the idempotency key; order IDs generated with `randomUUID()`.
   - Regression tests in `src/lib/security/__tests__/access.test.ts`.
4. Added `.github/workflows/ci.yml` (Bun install, Nitro build/route generation, typecheck, lint, Vitest) and gated the opt-in Coolify deployment workflow on successful `main` CI.
5. Established the required five documents (this file, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT, DECISIONS) and updated `AGENTS.md`, `WORKLOG.md`, `README.md`.

## Currently active task / next exact action

**FIRST:** inspect [GitHub Actions](https://github.com/takatakca/pppmtl/actions/workflows/ci.yml) for the newest `PPPMTL CI` run on the actual `main` head, fetch failed job logs, fix any remaining typecheck/lint/tests/build errors and push; repeat until a fully green CI run finishes.

At creation of this handoff, earlier CI run [38613539747](https://github.com/takatakca/pppmtl/actions/runs/38613539747) failed at `tsc --noEmit` because strict env access requires brackets and new routes had not been generated before typecheck. Both causes were addressed on `main` in commits `0ea598e`, `23a7cb6` and `6216d7b`. Intermediate runs were cancelled due to follow-up pushes; latest observed run `38613991887` was queued. **No passing CI suite or production build is claimed yet.**

**SECOND:** continue mandatory P0 items [#5](https://github.com/takatakca/pppmtl/issues/5) (per-tenant TAKATAK Auth, final authorizations) and [#6](https://github.com/takatakca/pppmtl/issues/6) (durable orders, checkout/webhook idempotency, retry outbox). Work on independent pieces while waiting for verified external credentials.

## Files changed this session

- `src/lib/security/admin.server.ts`
- `src/lib/security/admin.functions.ts`
- `src/lib/security/order-access.server.ts`
- `src/lib/security/__tests__/access.test.ts`
- `src/routes/admin.sign-in.tsx`
- `src/routes/admin.orders.tsx`, `src/routes/admin.integrations.tsx`
- `src/lib/orders/orders.functions.ts`, `src/lib/orders/order-service.ts`
- `.github/workflows/ci.yml`, `.github/workflows/deploy-coolify.yml`
- `AGENTS.md`, `README.md`, `WORKLOG.md`
- `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, this handoff.

## Commands / verification actually executed

- GitHub connector: read repository metadata, default branch, worklog, source files, open PRs/issues; fetched file SHAs.
- GitHub connector: committed each code/doc file to `main`, read back relevant files and verified branch head between stages.
- GitHub Actions CI was configured and triggered by commits. The failed run installed dependencies and executed `bun run typecheck`; subsequent build-first CI is awaiting a trustworthy final outcome.
- Container `git ls-remote` could not access github.com because the local container lacked DNS/network access; changes were made with the authenticated GitHub connector.
- No connected Coolify app, Clover payment credentials, external DB or stable production health evidence available. No successful live deployment or paid transaction was verified.

## Known problems and risks

- **CRITICAL #6:** order store and webhook replay/dedup are still in-process memory; unsafe for multi-instance or restart scenarios. Do not enable real paid production checkout until replaced by durable transactional storage and verified outbox.
- **CRITICAL #5:** temporary PPP bootstrap login is not central TAKATAK Auth; no actual tenant/entitlement backend is connected. Guest grants work only in the issuing browser and depend on its secure cookie; users cannot recover cross-device history yet.
- **Credentials:** these three independent 32+ character server secrets must be provisioned in production, never exposed in browser or Git:
  `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`, `PPP_ORDER_ACCESS_SECRET`. Without order secret, `placeOrder` fails closed.
- **Clover:** merchant ID, Hosted Checkout e-commerce private key, signed webhook secret, REST token and actual merchant tax/printing config need live secure setup.
- **Hostname / hosting:** `pppmtl.com` production target and current deployed SHA were not verified. Existing files mention both Lovable and Coolify; do not assume either is live.
- **Approved facts:** Hochelaga hours must stay unpublished until the owner approves exact times; external Uber Eats/DoorDash/other store hour updates remain outside this repo.
- CI can uncover additional build/typing/security issues. Do not merge via force-push; consult fresh head and review other agent changes.

## Deployment status

**NOT VERIFIED / NOT DECLARED SUCCESSFUL.** The optional Coolify workflow is intentionally skipped unless `PPPMTL_DEPLOY_VIA_ACTIONS=true` and the two Coolify secrets are configured. It now triggers only after a successful push-originated `main` CI result. Native Coolify GitHub deployment remains an alternative, not confirmed.

## Next action after green CI

Verify which live host actually serves pppmtl.com and which commit, configure server secrets and TLS via authorized host access, implement durable orders and TAKATAK Auth, run controlled Clover payment/retry/refund tests, then deploy and verify app health + live version. Update these files with actual SHAs, logs, test outputs, deployment UUID and any remaining barriers.

**Handoff rule:** resume from the newest source of truth in GitHub; do not repeat tasks already recorded as complete; do not invent a successful deployment.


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


## 08:20 EST — CI reconciliation

2026-12-08 08:20 EST continuation: run 48070420650 on fca9d0e8 completed SUCCESS 2/2 (Nitro/typecheck/lint/tests and PostgreSQL tenant isolation). PR #36 readback OPEN/DRAFT/mergeable/unmerged at fca9d0e8; reported 04dcf5d8 is an ancestor, compare ahead 12 behind 0. Voice code 0abdf89f remains certified 313 tests, 18 Voice. Opera fresh check: Browser not connected. Vercel project lookup now HTTP 403 team authorization required; isolated preview not verified. No browser tests, no production action, no merge/deploy/Rewards/payment/email. Competitor analysis already in docs/COMPETITIVE_ANALYSIS.md. Next: owner enables Opera and provides isolated preview; test FR/EN/ES multi-item options, individual confirmation, cancel, mobile help/consent. Other owner gates unchanged.


## 09:03 EST — exact SHA reconciliation and browser acceptance gate

Run 48072415768 (602) on 155431c0e25fb4683e7c4c6e38ff24d4cf9dd021 completed SUCCESS 2/2. Run 48070420650 on fca9d0e8f10f3d8323f54fd7e04c5b2e10a3a6fc independently rechecked SUCCESS 2/2. PR #36 before this documentation pass: OPEN/DRAFT/mergeable/unmerged, head 155431c0, 135 commits. GitHub compare 04dcf5d8...155431c0: ahead 14, behind 0. No certification transfer. Opera fresh check disconnected; Vercel last check 403, isolated preview unverified.

Source review of voice-order.ts identified follow-up risks: substring matches can recognize partial words; repeated identical product phrases use only first index per alias; negated options may be treated as positive suggestions; unknown portions of compound requests may be ignored. These are not browser-certified and require regression tests and conservative clarification before release. Existing explicit item review remains mandatory. No code fix claimed in this pass.

Browser acceptance checklist (NOT RUN): isolated SHA and sandbox-only credentials; FR/EN/ES speech permissions and manual fallback; multi-item quantity/options and individual confirmations; repeated product with different options; ambiguous or unknown products; negated modifiers; cancel current line versus whole queue; required modifier min/max; no cart mutation before confirmation; no speech-triggered payment; mobile help/cart overlap and cookie settings. Record actual cart state and screenshots per case. Owner must sign into Opera and enable Allow AI connection, authorize Vercel TAKATAK team access, and supply isolated preview URL with matching SHA. No merge/deploy/production/Rewards/payment/email. Other commercial/privacy gates unchanged.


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
