## 2026-12-10 17:08 HNE — post-closeout synchronization

Current `main` advanced to `690b04c8c9fac880a19961a2647fae3f85403e0c`, a docs-only commit atop `c41f3b257250dc171f62f7825281edb0353fcd23`. It preserves PR #49 source changes at `95d7456`. The previous PR #47 head `34f8d6e` was 7 ahead / 2 behind the new main due overlapping docs changes; a two-parent reconciliation onto 690b is being prepared, retaining the latest main notes and original port history. No rebase, force push or changes to PR #50/Pita Libanais were made.

Main docs CI [48658975984](https://github.com/takatakca/pppmtl/actions/runs/48658975984) was IN_PROGRESS at last check; Coolify fallbacks 48658663691 and 48658757354 are SKIPPED. Last Express/Voice source CI green is still 48657767135 on code SHA 16775b8; this does not certify the new final merge commit. Native Coolify / served SHA remain unknown, /healthz inaccessible to Web verifier, browser/mic/mobile E2E unrun, R/H/G/legal/provider/production operational gates remain open. Drive unavailable. **NOT FINALIZED; no completion email.**

# PPP finalization evidence — Express/Voice port, CI and LIVE blockers

**Date:** 2026-12-10, 17:03 HNE  
**Repository:** `takatakca/pppmtl`  
**Current main:** `256e200a2edc933e165381d05eb83928fb8c8c0d`  
**Port PR #47 head:** `16775b8649cc92d9c6caff333a7d2a275eddfd16`

## 2026-12-10 17:03 HNE — PPP Express/Voice clean port, current main and LIVE gates — EN COURS

Current release branch `main`: `256e200a2edc933e165381d05eb83928fb8c8c0d`. Main CI [48657663436](https://github.com/takatakca/pppmtl/actions/runs/48657663436) COMPLETED SUCCESS 2/2. Main changes in this session include merged PR #44 (contact/accessibility/Spanish), #46 (location-specific ordering context), and #48 (combo 6–8 published descriptions/catalog-copy tests). Their scopes were preserved; no duplicate implementations from other project chats were applied.

### Express/Voice reconciliation
- Original PR #36 remains OPEN/DRAFT/UNMERGED and GitHub marks its old history unmergeable; it was not rebased, force-pushed, merged, or closed.
- Clean replacement PR #47: [PPP Express + Voice — clean port onto current main](https://github.com/takatakca/pppmtl/pull/47), branch `port/ppp-express-voice-20261210`, latest head `16775b8649cc92d9c6caff333a7d2a275eddfd16`.
- Compare current main `256e200a2edc933e165381d05eb83928fb8c8c0d` → PR head: 5 commits ahead / 0 behind; only the 17 intended Express/Voice source/test paths appear in compare; mergeable=true at last read. Published history was preserved by merge commits, not rebases/force-pushes.
- Included: browser-local Express favourites/availability rail; EN/FR/ES voice intent, quantity, multi-item and modifier parsing with negation/ambiguity safeguards; review/confirmation UI; support bubble; browser-language default and acquisition-prompt state. Voice never initiates payment.
- Deliberately excluded: cookie-consent implementation and privacy-policy officer attribution awaiting privacy/legal approval; all merchant/payment/refund/pricing/hours/DNS/deployment changes.

### Exact CI for the latest port
- Run [48657767135](https://github.com/takatakca/pppmtl/actions/runs/48657767135), head `16775b8649cc92d9c6caff333a7d2a275eddfd16`, COMPLETED SUCCESS 2/2.
- Nitro Node build, TypeScript validation and ESLint passed.
- Vitest: 36 files passed / 4 skipped; 330 tests passed / 14 skipped. Express: 4/4; Voice: 31/31.
- PostgreSQL 16 ephemeral integration: migration validation/application, limited application role, tenant isolation, atomic payments, fenced worker leases, durable Clover orders and courier dispatch all passed; the PostgreSQL test step reports 4 files / 14 tests passed.
- This certifies source/CI only. No browser/mobile E2E, microphone test, real customer journey, paid transaction, refund, or production DB check was performed.

### Production / public verification
- Current main CI is green, but the GitHub Actions Coolify fallback for main `256e200...` is [48657785238](https://github.com/takatakca/pppmtl/actions/runs/48657785238) = SKIPPED. This workflow is opt-in; SKIPPED is not proof that native Coolify deployed or did not deploy. No authenticated Coolify view or current runtime SHA is available.
- Web crawler could retrieve homepage and `/order` on 2026-12-10. Homepage shows the NDG storefront, 173 products, pickup/delivery, 17 categories and the truthful inactive Rewards copy. `/order` shows the NDG 17-category catalogue; the crawler still returns the old footer email-offers input/button although current main source contains an unavailable notice. Treat this as a source-vs-public-crawl discrepancy requiring runtime/browser verification, not a definitive SHA claim.
- Latest retrieved Saint-Léonard location page (crawl age 2 days) lists 5839 Rue Jean-Talon E, Saint-Léonard, QC H1S 1M4 and (450) 999-4999, and says “Hours not confirmed for this location yet”. The claimed 11:00–23:00 is not confirmed there. Do not publish/alter hours from inference.
- `https://pppmtl.com/healthz` could not be retrieved through the Web verifier. No HTTP status or running SHA can be claimed from that attempt.

### Remaining blockers
- Browser/mobile EN/FR/ES + microphone + keyboard/screen-reader + order/cart acceptance: NOT RUN; an authorized isolated preview/browser is unavailable. Previously declined Opera/browser access must not be retried.
- Rewards: inactive; `backendEnabled=false`; LOY4LTY issue #5, merchant installation, webhook/refund semantics/idempotency, Food Hub bridge and approved economics/customer terms unresolved.
- Schedule: no PPP `scheduledAt`/slot/capacity contract, no approved provider path/per-location proof; no fake future-order promise.
- Group: no durable tenant-scoped group/invite/member/payer/cart/cancellation contract.
- Privacy/cookies/coupons: privacy-officer/legal review, effective consent enforcement and owner-approved promotion terms/service still required.
- Production: current Coolify SHA, DB migration/backup/restore, signed webhook/replay, print-once and operational order/payment/refund remain unverified. No test payment was made.
- Drive: `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive connector is available in this session. GitHub notes only; do not reconnect or attribute status to plan without evidence.

**Status: EN COURS — NON FINALISÉ.** No production deploy or live runtime certification, payment, purchase, refund, merchant mutation, DNS change, Android signing/upload, or completion email. Keep PR #47 draft pending human review and browser/production gates.


## Public crawl records
- Home: https://pppmtl.com/ — crawl 2026-12-10; NDG selection, 173 items, menu and Rewards inactive message present.
- Order: https://pppmtl.com/order — crawl 2026-12-10; NDG, 17 categories, pickup/delivery. Footer extraction still shows Get our offers / Subscribe, which differs from current main source code.
- Saint-Léonard: https://www.pppmtl.com/locations/saint-leonard — last crawler capture aged 2 days; address and phone recorded; opening hours not confirmed.
- Health: https://pppmtl.com/healthz — Web verifier could not retrieve it; no status code or runtime SHA established.

## Exact GitHub workflows
- PR47 head 16775b8649cc92d9c6caff333a7d2a275eddfd16: [48657767135](https://github.com/takatakca/pppmtl/actions/runs/48657767135) SUCCESS 2/2.
- Main 256e200a2edc933e165381d05eb83928fb8c8c0d: [48657663436](https://github.com/takatakca/pppmtl/actions/runs/48657663436) SUCCESS 2/2.
- Coolify Actions fallback on main: [48657785238](https://github.com/takatakca/pppmtl/actions/runs/48657785238) SKIPPED; native Coolify status remains unknown.
- Vitest summary from PR47 log: 36 passed / 4 skipped files; 330 passed / 14 skipped tests. Express 4/4; Voice 31/31. PostgreSQL job 4 files /14 tests passed plus migration/tenant/atomic-payment/lease/durable-order/courier-dispatch steps.

## Code and scope boundaries
- PR47 is a safe replacement/port for the long-diverged PR36; 17 Express/Voice source/test paths, no force-push or rebase. Current main PRs #44/#46/#48 remain intact.
- Favorites are browser-local; no TAKATAK sync because backendEnabled=false.
- Voice parser and UI supports FR/EN/ES with conservative ambiguity handling. Customer must review and confirm each item; no voice payment.
- No rewards activation, scheduling contract, group cart or persistent invites implemented.
- Cookie consent / privacy officer identity change excluded pending legal/privacy approval.

## Outstanding evidence
- Authorized browser/mobile E2E and preview.
- Current native Coolify running SHA and exact deployment/health response.
- Production DB migrations, backup/restore, signed webhook replay and physical print-once verification.
- Owner/provider/merchant terms for Rewards, Schedule, Group, coupon and privacy/legal.
- Drive journal reconciliation only when Drive is enabled; current state is DISABLED_BY_ADMIN / NOT_AVAILABLE.

No purchase, order, payment, refund, deployment, merchant mutation, DNS change, Android signature/upload or completion email was performed. **Status: EN COURS — NON FINALISÉ.**
