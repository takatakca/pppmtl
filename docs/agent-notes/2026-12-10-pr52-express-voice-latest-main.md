# PPP finalization audit — current main, PR #52 Express/Voice port, and LIVE gaps

**Date:** 2026-12-10  
**Repository:** takatakca/pppmtl  
**Current main:** `b1eae300092dfc85c72301630234fa2d26cc07a4`  
**New clean replacement:** PR #52 — branch `port/ppp-express-voice-current-main-20261210`

## Main and concurrent work
Main PR #50 (Pita Libanais public listing/menu/hours) is merged as b1eae3 and its CI [48659731601](https://github.com/takatakca/pppmtl/actions/runs/48659731601) passed 2/2. Pita Libanais remains a distinct brand task; no Pita-specific code was copied into PPP Express. Current main also includes #42/#44/#46/#48/#49. Other separate brand PRs #43 and #45 remain out of scope.

## New clean PR #52
Single-parent branch based on b1eae3, source-only 17 Express/Voice files + 6 notes. Includes favorites locally stored only, active item availability filtering, EN/FR/ES voice order intent parsing, multi-item/quantity/modifier handling, ambiguity/negation suppression, per-item review/confirmation, support bubble, browser-language default and post-signup popup state. Additional regression covers blank/duplicate favorite IDs. Voice cannot trigger checkout/payment. Customer backend remains disabled, so no cross-device favourites.
Privacy officer attribution and cookie-consent implementation excluded pending legal review. No merchant, payment/refund, pricing, hours, listing, DNS/deployment change.
PR #36 is historic and divergent; #47 and #51 are earlier superseded clean-port drafts; PR #52 is the current replacement. None is merged yet. Exact PR52 CI and browser acceptance are not yet available/complete.

## Main CI and LIVE evidence
Main b1eae3 CI [48659731601](https://github.com/takatakca/pppmtl/actions/runs/48659731601) completed SUCCESS 2/2: 33 test files passed /4 skipped, 293 tests passed /14 skipped; Nitro, TypeScript, lint, PostgreSQL migrations, limited role, tenant isolation, atomic payments, worker leases, durable orders and dispatch passed.
Coolify Actions fallback runs [48659736319](https://github.com/takatakca/pppmtl/actions/runs/48659736319) and [48659863492](https://github.com/takatakca/pppmtl/actions/runs/48659863492) SKIPPED; native Coolify status unknown.
Recorded HTTP proof: issue #37 comment 7602085795 says 10 Dec 17:04:47 HNE GET /healthz HTTP 200 and SHA 240d64b on both domains; this predates #46/#48/#49/#50. No current b1eae3 runtime SHA. Codex 17:10 crawl same SHA. Current direct verifier and container DNS cannot retrieve /healthz.
Public crawls show 173 public item identifiers; prior Codex record claims 195 Clover items and all 173 public identifiers matched price/availability. Six location pages Chromium-checked 390/1440, axe tested 25 pages zero WCAG 2/2.1 A/AA issues. These are historical evidence; not current b1eae3 E2E.
Saint-Léonard 5839 Rue Jean-Talon E / H1S 1M4 / (450) 999-4999; official page hours unconfirmed. Prior record says the 17:10 footer had DoorDash NDG link; verify canonical Saint-Léonard store ID 33598081 before claiming correct.

## Production operational checks
Issue #37 tracks the six controls: PostgreSQL and recovery; persisted order/Hosted Checkout; signed webhook/replay; refund/idempotency; kitchen print once; SMTP. No 6/6 completion evidence. Other remaining catalogue owner decisions and 2 Canva originals/6 active missing images are separately recorded in #37. R/H/G (Rewards, Schedule, Groups), privacy/legal, coupons and marketplaces remain blocked or not run. Drive unavailable.
No purchase, order, payment, refund, production deploy, merchant write, DNS write, secret read/change, Android signing/upload, or completion email occurred.

**Status: EN COURS — NON FINALISÉ.**
