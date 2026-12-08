# PPPMTL — downstream modules continuation audit (2026-12-08 11:45 EST)

## Starting point and scope

Resumed from PR #36 head `c0a8dca512caeff208d29bc7ea4f7a4cc79f13f2`. Fresh GitHub check: PR #36 OPEN, DRAFT, UNMERGED; base `1d368f1499d6cfc79580dfa879ba2acb037a6e18`; exact-head CI run `48097365458` / run 626 COMPLETED SUCCESS 2/2. No source or production changes assumed from prior turn.

Google Drive read/write: the Google Drive connector requested user approval and the request was declined. Per owner's explicit instruction, do not reconnect and do not retry this authorization. No Drive file was read or modified in this pass. GitHub is the only source re-read here; Drive reconciliation remains open.

## Rewards / LOY4LTY — still blocked, more precise Clover event finding

PPP:
- `src/routes/rewards.tsx` remains a truthful FR/EN/ES placeholder: it explicitly says points are not earned or tracked and registration is unavailable.
- `src/lib/customer/repositories.ts` remains `backendEnabled = false`; every auth/customer/address/favourite adapter returns unavailable. No PPP-owned customer database or loyalty ledger is permitted.
- No Rewards activation, registration, points, redemption, Clover write or payment was performed.

Sibling `takatakca/LOY4LTY`:
- Issue #5 is OPEN and explicitly says refund reversals are not to be implemented until Clover's authoritative refund event/payload and idempotency semantics are confirmed. It also records no verified merchant installation, webhook auth, Food Hub balance-bridge configuration, supported device phone-capture path or current Clover portal status.
- `lib/domain/index.ts` handles only Clover `P CREATE`; `lib/domain/loyalty.ts` awards on successful payment and currently has no refund reversal path.
- Official Clover webhook documentation lists webhook object keys `A, C, CA, E, I, IC, IG, IM, O, M, P, SH`; `P` is Payments (created or updated). The envelope supplies `objectId`, `type` (`CREATE|UPDATE|DELETE`) and timestamp. It does NOT document a separate refund webhook prefix/key or guarantee the exact `P UPDATE` semantics for a refund.
- Clover's Orders FAQ says an order may show `paymentState = Credited` after a refund and recommends retrieving the order with `expand=refunds` to inspect refund details. This is a read/reconciliation route, not proof of a specific webhook delivery sequence.
- Clover's REST Pay Display refund docs require an `Idempotency-Key`; its Ecommerce refund API is a different API surface. The exact refund API/permission applicable to LOY4LTY's merchant app, refund object lifecycle, partial/full refund aggregation, voided refund handling, replay order, and retry behavior still require a documented integration contract and test payloads from the authorized merchant environment.
- Therefore no refund handler was added. Do not map `P UPDATE` to a reversal by assumption; doing so could double-debit or debit before a confirmed successful refund.
- Defaults in LOY4LTY (1 point per $, 5 cents/point, 100-point minimum) are code defaults only, not approved customer economics. Written owner approval remains required for earn rate, value, threshold, expiry, eligible items/locations, liability, terms, refund policy and merchant/device rollout.
- Next LOY4LTY work only after the issue #5 gate: confirm current Clover dashboard/merchant permissions and provide sanitized authoritative payment/refund webhook fixtures; document event ordering and idempotency before implementing full/partial/duplicate/replayed/refund-before-award/concurrent tests. Never write to protected merchant `RNVTBYMCKXEJ1`.

Official references:
- Clover webhooks and event type keys: https://docs.clover.com/dev/docs/webhooks
- Orders FAQ (`paymentState=Credited`, `expand=refunds`, and Platform API refund limitation): https://docs.clover.com/dev/docs/orders-faqs
- Clover REST Pay Display refund / required idempotency header: https://docs.clover.com/dev/reference/refund
- Clover refund API FAQ on retaining Idempotency-Key and reconciling refund/payment IDs: https://docs.clover.com/dev/docs/payments-and-refunds-faqs

## Schedule — no false future-order promise

- PPP order search contract still has no `scheduledAt` or slot field; order UI exposes pickup/delivery only.
- The only configured Clover Online Ordering URL is the historical NDG link `https://www.clover.com/online-ordering/6280`; Saint-Léonard is not configured for Clover online ordering. The existing docs state Clover Online Ordering cannot accept a cart from another website or accept an external per-item/cart handoff; PPP's own cart uses Hosted Checkout.
- Fresh official Clover documentation search did not establish a supported public future-pickup scheduling contract for this PPP integration. General order creation/type APIs do not prove a future fulfillment slot or kitchen capacity reservation.
- No date picker, promised time, scheduled order property, OLO environment variable, merchant configuration or external order was changed.
- Required before implementation: owner-selected provider/path and exact per-location merchant OLO URL/enablement; written confirmation of supported future-order semantics; timezone, verified operating/special hours, closure handling, prep-time, slot capacity, cutoff, stale-slot rejection, cancellation/refund and payment timing. If Clover OLO is chosen, clearly state it is an external ordering handoff and cannot receive the PPP cart. Otherwise design a server-authoritative PPP scheduling contract with provider acceptance before showing slots.

Official references:
- Clover Manage orders data: https://docs.clover.com/dev/docs/working-with-orders
- Clover order creation reference: https://docs.clover.com/dev/reference/postorders
- PPP integration decision on external OLO/cart handoff: `docs/integrations/clover.md` in this branch.

## Group — no safe persistence contract

- No group-cart, invite token, contributor, shared session or durable participant API was found in PPP's current branch.
- No browser-localStorage workaround was added; it would not provide tenant-safe cross-device persistence or enforce one authoritative cart.
- Owner must approve participant permissions, invite link scope/expiry/revocation, merge and price/modifier revalidation, cart ownership, payer/split-payment behavior, item removal, cancellation/refunds, age/abuse controls and support responsibility.
- Implementation must use an authorized tenant-scoped durable service and must not create a PPP-local customer database. No UI promise or activation until that service and policy exist.

## Privacy / consent / deletion

- `public/privacy.html` is FR/EN, last updated 2026-11-21; no ES version in this file. It describes optional account, saved addresses/favourites/rewards and essential cart/session cookies.
- `public/data-deletion.html` describes email-based identity verification and manual deletion within 30 days, with paid orders/invoices retained up to six years. However PPP customer/auth persistence remains disabled, and automated access/correction/deletion workflows are not implemented or certified.
- Marketing persistence is still `false`; the preference panel is disabled and the signup subscription form prevents submission while explicitly saying subscriptions are not saved. No cookie-preference settings component was found by repository search in this pass.
- There is a material legal accuracy gap between the public policy/deletion page's account/rewards claims and current disabled backend state. Do not rewrite legal promises or claim Loi 25 compliance without privacy officer/legal approval. Next: privacy officer to approve actual data inventory, purposes, retention schedule, processor list, cookie/analytics classification, consent mechanism, access/correction/deletion workflow, identity verification, exceptions and French/English/Spanish publishing requirements; then implement only against the authorized backend. No privacy policy change or consent capture occurred.

## Discounts / coupon path

- `src/lib/promotions.ts` exposes only real catalog reductions where `compareAtPrice > price`; `/offers` renders the published catalog price and comparison price. No coupon validation/redemption service or code-based promotion endpoint was found.
- `src/components/acquisition/acquisition-popup.tsx` explicitly promises no coupon and no reward and no fake account creation. `backendEnabled=false` remains.
- No amount, eligibility, expiry, stacking, item/location exclusion, first-order rule or owner approval exists in this source context. No coupon was invented, shown, stored or redeemed.
- Next: obtain written approval of the exact promotion terms and funding/merchant responsibility, then design server-side eligibility + idempotent redemption against durable tenant order/customer identity. Keep the current catalog-only Offers behavior until then.

## Exact boundaries and handoff

No merge, deploy, production browser test, Clover merchant change, payment, refund, subscription, customer/account reopening, Rewards activation, coupon redemption, or completion email. PR #36 stays draft/unmerged.

Owner actions still required:
1. Current Clover Developer Dashboard status and authorized merchant/test fixtures for LOY4LTY; explicit Rewards economics and terms.
2. Chosen Schedule provider and merchant-specific proof of future-order capability/URL.
3. Group participant, payer, cancellation and liability decisions.
4. Privacy officer/legal approval of current data map and policy corrections.
5. Exact coupon amount/eligibility/terms approval.
6. Opera/Vercel isolated preview access for previously unrun browser/mobile E2E.
7. Drive note reconciliation is still outstanding; do not reconnect Drive. If approval remains declined, owner must provide the relevant Drive note content/export in chat or authorize access separately.

The previous Voice certification remains intact: Voice 30/30; run 48097365458 exact-head CI SUCCESS 2/2; 325 passed / 14 skipped. No new Voice code was changed in this continuation.
