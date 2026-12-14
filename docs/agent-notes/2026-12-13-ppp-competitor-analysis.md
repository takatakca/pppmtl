# PPP Pizzeria — direct competitor benchmark: Pizza Pizza

Date: 13 December 2026 (Montréal time)  
Scope: public product and ordering-path comparison only. No competitor account access, purchases, orders, payments, or merchant actions.

## Competitor selected

Pizza Pizza is a direct Canadian QSR/pizza competitor serving overlapping occasions (pizza, wings, family meals, pickup and delivery). This is a capability benchmark, not a claim that the two businesses have equivalent scale or menu economics.

## Verified competitor capabilities

The official Pizza Pizza Google Play listing (updated 25 November 2026) describes:
- Saved profile and repeat of the last order, synchronized with the web profile.
- Delivery-time tracking.
- Future pickup and delivery orders.
- Multiple saved delivery addresses.
- Store locator map and hours.
- Online card / university meal-card payment.
- Pizza customization (size, dough and toppings).
- Store discovery by postal code.

The listing displayed 4.3 stars, 18.2K reviews and 1M+ downloads when inspected. These are marketplace listing metrics, not a direct quality comparison with PPP's Google business listing.

Sources:
- Google Play — Pizza Pizza: https://play.google.com/store/apps/details?gl=ca&id=com.pizzapizza.production
- Apple App Store — Pizza Pizza: https://apps.apple.com/ca/app/pizza-pizza/id425026119

## PPP's current public strengths and constraints

Public PPP homepage currently presents a broad 17-category menu and 174 items, with pickup/delivery entry, search, most-ordered items and marketplace paths. The public menu page has 17 categories and 173 products; this discrepancy (174 homepage claim vs 173 menu products / earlier 173-of-174 API parity) must be reconciled before using a single catalogue count in marketing or analytics.

PPP's location page currently identifies NDG and Saint-Léonard as operating; Hochelaga temporarily closed; Chambly and Brossard planned. Saint-Léonard's own page links to a location-specific Uber Eats storefront, but Uber Eats currently displays delivery as unavailable until a customer enters an address and exposes a Pickup option. PPP Direct is unavailable for Saint-Léonard. DoorDash/Skip storefront URLs for Saint-Léonard remain unverified and must not be inherited from NDG.

PPP's homepage says Rewards are in preparation and points are not earned/tracked; online gift-card purchase is unavailable. Do not promote these as working benefits. A Track order link exists, but an end-to-end live order lifecycle was not proven in this review.

Sources:
- PPP homepage: https://pppmtl.com/
- PPP menu: https://pppmtl.com/menu
- PPP locations: https://www.pppmtl.com/locations
- PPP Saint-Léonard location: https://pppmtl.com/locations/saint-leonard
- Official Saint-Léonard Uber Eats storefront: https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw

## Gap analysis and priority order

1. **Truthful location-aware ordering (P0).** Keep direct ordering available only for a location with confirmed PPP Direct. Render only that location's own marketplace URLs. PR #91 implements the first pass; Saint-Léonard's exact Uber Eats URL has now been verified from PPP's own location page and added to the isolated candidate. Delivery availability remains address-dependent. Keep NDG DoorDash/Skip out of Saint-Léonard.
2. **Catalogue parity and availability (P0).** Reconcile 174 homepage vs 173 menu count. Keep every product's availability, options and price synchronized with the public Clover feed; suppress products absent from the feed across desktop, mobile, deep links and order sheets. Re-run the 173/174 discrepancy probe after any source change.
3. **Trustworthy order lifecycle (P1).** Only show tracking as an active capability when a durable order state, signed/idempotent marketplace or payment events, dispatch/print recovery, and customer-visible status are proven. Avoid a decorative Track order promise.
4. **Repeat and future orders (P1).** After stable customer identity and durable order history are proven, add saved addresses, repeat-last-order and scheduled pickup/delivery. Revalidate menu, price, options, location, hours and availability before replaying a previous basket.
5. **Loyalty and gift cards (P2).** Build only after earning, balance, redemption, expiry, refund and reconciliation flows are tested end-to-end. Until then, keep current “in preparation / not available” copy.
6. **Measurement (P2).** Only after consent/Loi 25 review: measure location selection, direct vs marketplace click, item unavailable, add-to-cart, checkout start/success/failure, order support and call clicks. Keep payload minimal (locale, location, channel, product ID); never capture payment data or free-text personal data.

## Competitive positioning

PPP can differentiate with its broad multi-concept menu (pizza, chicken, poutine, subs, pita/wraps and other meals), a Montréal neighbourhood identity, trilingual public content, and a location-specific mix of direct and marketplace ordering. Pizza Pizza's visible strength is the more mature convenience layer: saved identity/address, repeat ordering, future orders and delivery-time tracking.

The best near-term response is not to imitate every feature before the foundations work. First make the selected location and menu availability truthful on every CTA; then prove the order lifecycle; then add repeat/future orders and loyalty. No pricing benchmark is asserted because menu prices are location/channel-specific and no normalized basket comparison was completed.

## Verification boundary

This benchmark uses official public pages only. It does not prove competitor reliability, customer satisfaction, actual order fulfillment, PPP checkout readiness, payments, refunds, print, backup/restore or SMTP delivery. PPP production operational proof gates remain open. No email, external send, purchase, order, payment, refund, merge or deployment was performed.
