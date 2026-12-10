# PPP — clean Express/Voice port and coordination with live probe

Date: 10 Dec 2026
Current main: `f1d360674de8c570cd5c09ed6501198a2c069212`
Active candidate: PR #57, branch `port/ppp-express-voice-after-support-20261210`

## Avoiding duplicated work
PR #52 support shortcut is merged in main. The persistent /support component/root integration is intentionally excluded from this port. PR #56 is a distinct branch-only GET probe for /healthz apex/www and Careers/Franchise/support markup; it must not be modified or duplicated. Its run 48661033411 was QUEUED at last check.

## Express/Voice scope
15 source/test paths. Features: browser-local favorites/availability filtering; EN/FR/ES voice parsing for quantities, multi-item and modifier mentions; ambiguity and negation safeguards; item-sheet review/read-back and explicit user confirmation; browser locale and acquisition-prompt state. Blank/duplicate favorite IDs regression included. No voice payment; no cross-device favorites because backendEnabled=false. Cookie consent/privacy officer attribution excluded pending legal review. No merchant, payment, refund, pricing, hours, deployment, DNS or external-account change.

## CI evidence
Main f1d3606 CI 48660754420 SUCCESS 2/2. Coolify fallback 48660903254 SKIPPED. Earlier Express/Voice run 48657767135 was on older SHA 16775b8, before blank/duplicate favorite test, so it does not certify the current candidate. Exact PR #57 CI is pending. PR56 live probe run 48661033411 queued.

## LIVE and other gates
Last recorded public /healthz: 10 Dec 17:04:47 HNE HTTP 200 / SHA 240d64b on both hosts, before #46/#48/#49/#50/#52; no current runtime SHA. Public crawl shows 173 items/17 categories, Rewards inactive and no offers/gift card sale. Saint-Léonard address/phone present, hours unconfirmed; DoorDash store id 33598081 needs current runtime check. Historical Codex records 173/173 mapped price/availability, six location Chromium pages and 25-page axe scan with zero tested WCAG2/2.1 A/AA violations; manual review remains.

Six operation controls in issue #37: DB/RLS/migrations/backup, durable Hosted Checkout order, signed webhook/replay, refund idempotency, print-once, SMTP/TLS. Browser/mic/mobile E2E not run. R/H/G, legal/privacy, coupons and remaining catalogue/location decisions unresolved. Drive disabled.

Status EN COURS — NON FINALISÉ. No purchase/order/payment/refund/deploy/merchant/DNS write, Android signing/upload or completion email.