# Competitive review — Pizza Pizza Canada
**Reviewed:** 2026-12-08  
**Scope:** Canadian consumer ordering experience, digital ordering, loyalty and voice capability. Public claims only; no competitor account or transaction was accessed.

## Executive summary
Pizza Pizza is a material direct competitor for PPP Pizzeria in online ordering and customer retention. Its strongest publicly documented advantages are a mature cross-channel app/web account, saved favourites and repeat orders, delivery tracking and a branded loyalty program. The Canadian App Store listing also advertises a “Pizza Assistant” using voice recognition. PPP should not claim voice differentiation until its own voice flow is fully implemented, CI-certified and browser-tested.

## Verified competitor capabilities

| Area | Publicly documented Pizza Pizza capability | Implication for PPP |
|---|---|---|
| Ordering channels | Website and iOS/Android app; pickup and delivery; location-specific menu/pricing | PPP must keep pickup/delivery and location/menu correctness clear |
| Account convenience | Saved profile, favourites and repeat-last-order; saved delivery addresses | PPP Express favourites/repeat order are strategically relevant parity features |
| Delivery | Order tracking and guaranteed delivery-time messaging in app listing | PPP should distinguish its own status accuracy; do not promise tracking until live |
| Scheduling | Future pickup or delivery orders described in Android app listing | PPP Schedule needs complete customer and store-side behavior before promotion |
| Group ordering | Group Ordering appears in Pizza Pizza's current web menu navigation | PPP Group must have safe invitations, per-person attribution, consolidated totals and cancellation |
| Voice | Canadian Apple App Store listing explicitly advertises “Pizza Assistant” and voice recognition | Direct capability benchmark; PPP Voice must be reliable, accessible and tested rather than marketed prematurely |
| Loyalty | Club 11/11 earns 5% in loyalty “Dollars” on eligible orders; redemption follows five orders/visits under program terms; registered card/account required for digital earning | PPP Rewards needs a clear, owner-approved economic model and transparent eligibility/expiry terms |

## Loyalty details and caveats
Pizza Pizza's official Club 11/11 page describes 5% loyalty Dollars earned on every order and redemption after every fifth visit, with the collected value redeemable on the sixth visit. The page also says digital customers must register/link an eligible Club 11/11 or gift card to their online account to earn. Loyalty Dollars must be redeemed within 90 days after the fifth visit. This is Pizza Pizza's published scheme, not a recommendation to copy its economics. PPP Rewards remains disabled pending Matt's approval and the LOY4LTY prerequisites.

## Product positioning opportunities for PPP
1. **Voice safety over novelty:** support FR/EN/ES speech; match only exact catalog items/options; read back each item, quantity, selected modifiers and total; require an explicit per-item spoken or tactile confirmation; make cancel unambiguous. Do not submit payment or place an order through speech alone.
2. **Multi-item clarity:** queue one catalog line at a time, preserve the exact modifiers and quantity, and let the customer confirm or cancel each line independently. Ambiguous catalog matches must return to manual choice.
3. **Repeat and favourites:** maintain fast repeat/favourite flows, but revalidate availability and price before adding anything to cart.
4. **Group ordering:** make invitation roles, per-person edits, deadlines, payer responsibility, cancellation and refund behavior explicit before release.
5. **Trust:** publish accurate store availability, pickup/delivery constraints, fees and privacy controls. Never imply delivery tracking or rewards are live unless verified.

## Current PPP readiness (code review and CI; not browser/production certification)

- **PPP Express:** favourites remain browser-local; cross-device account persistence is not available while the TAKATAK customer repository is disabled. Repeat-order logic revalidates current catalogue items, modifiers, quantities and prices before adding to cart.
- **Voice:** the current PR implements FR/EN/ES speech capture, whole-word catalogue matching, conservative multi-item parsing, repeated product occurrences as separate lines, bounded quantities, product-scoped option hints, and per-item review. Each line requires explicit spoken or tactile confirmation; spoken cancel skips the current line, and cancel-order clears the queue. Conflicting positive/negative mentions of the same option are suppressed rather than guessed. Options remain suggestions until the customer selects them in the item sheet. No voice path submits checkout or payment.
- **Verification:** the latest code source SHA `990352401c04e790b284de7872d1516c3f25ebef` passed exact-head CI run `48170116023` (2/2). The subsequent documentation head `304b51392f6b69fac53be604b2d4840b4b1530c8` passed exact-head CI run `48170525637` (2/2). These runs cover TypeScript, lint, tests, Nitro build, PostgreSQL schema/tenant isolation and durable-order test paths. This is not browser acceptance or production payment proof.
- **Customer trust:** the nonfunctional footer email Subscribe form was removed and replaced by a trilingual availability notice until a real consent, persistence, retention and provider path is approved.
- **Still not at parity / intentionally gated:** no verified delivery tracking, future scheduling contract, shared group-cart persistence, live Rewards/LOY4LTY, coupon redemption, gift-card purchase, cross-device customer account or automated privacy-rights workflow. Do not advertise these as available. Production runtime SHA and merchant operations remain unverified.
- **Browser limitation:** the owner has not reconnected Opera and no isolated preview with the matching PR SHA is available. Do not claim UI/mobile voice acceptance or test against production.

## Sources
- [Pizza Pizza official online ordering and menu](https://www.pizzapizza.ca/) — group ordering, account, favourites, repeat-order and menu navigation.
- [Pizza Pizza official Club 11/11 terms](https://www.pizzapizza.ca/for-you/club-eleven-eleven-learn-more/) — loyalty earn/redeem rules and digital account requirements.
- [Pizza Pizza iOS App Store listing (Canada)](https://apps.apple.com/ca/app/pizza-pizza/id425026119) — app features, saved profile, tracking, future orders and Pizza Assistant voice recognition.
- [Pizza Pizza Android Google Play listing (Canada)](https://play.google.com/store/apps/details?id=com.pizzapizza.production) — pickup/delivery, repeat order, tracking, future orders, saved addresses and store locator.
- [Pizza Pizza official ordering page](https://www.pizzapizza.ca/store/1/pickup) — location-specific menus/pricing, app promotion, favourites and repeat-last-order messaging.

## Limitations
Public app-store feature descriptions do not prove that every feature is available in every location, account, device or app version. No controlled checkout, account signup, delivery tracking session, loyalty redemption or voice-order transaction was performed. Recheck live store behavior before making a release comparison or marketing claim.
