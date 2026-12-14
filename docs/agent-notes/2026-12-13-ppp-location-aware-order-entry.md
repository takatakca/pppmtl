# PPP — Phase 2 location-aware order entry

Date: 13 December 2026 (HNE)
Scope: PPP Pizzeria only. No other brand or franchise project is included.

## Decision and priority

The highest-priority safe customer-facing improvement identified in the latest #37 handoff is to make the first homepage order action respect the selected restaurant. The existing homepage hero and "Order PPP your way" section previously linked directly to `/order` and rendered marketplace links from a brand-wide registry. The selected restaurant is stored separately in `selectedLocationId`; the legacy menu's `locationId` defaults to NDG. A visitor who selected Saint-Léonard could therefore be sent into the NDG direct-order experience or see NDG marketplace links.

The source-of-truth guard is `canOrder(RestaurantLocation)`: a location may start PPP Direct only when its lifecycle is `open` and `ordering.direct` is true. Saint-Léonard currently has `ordering: emptyOrdering` and `menuScope: "not-published"`. No marketplace URL is currently configured in that location record. Do not infer availability from its public Uber Eats menu link or old DoorDash references.

## Implementation in this branch

Branch: `fix/ppp-location-aware-order-entry-20261213`
Base: `main` at `7cc84e276b8323e09517a9ecbb91cae1c931620d`.

Files changed:
- `src/components/home/hero.tsx`: import `useSelectedRestaurantLocation` and `canOrder`; direct-order CTA now links to `/order` only when the selected location passes the guard. Otherwise it opens the existing location-specific order options. The mobile top-deal card uses the same guard so its deep link cannot bypass the primary CTA.
- `src/components/home/order-your-way.tsx`: reads the selected restaurant, shows the direct-order link only when eligible, and otherwise presents truthful location-details and location-switching actions. Marketplace cards are resolved from that restaurant's configured URLs only. No configured URLs means no marketplace cards and a clear status message.
- `src/lib/location-ordering.ts`: pure resolver that returns only marketplace channels explicitly configured on the supplied location. It does not inherit brand-wide links.
- `src/lib/__tests__/location-ordering.test.ts`: tests NDG's configured marketplace set and ensures Saint-Léonard inherits no NDG marketplace destinations.

## Exact customer-facing copy

English:
- Direct-eligible: "Pickup or delivery straight from our NDG kitchen on Somerled — full menu, every option."
- Not eligible: "Online ordering is not available for this location on our website yet. Check its details or choose another kitchen."
- No configured marketplace: "No verified delivery-app ordering link is listed for this location yet."
- Actions: "Location details" and "Choose another location".

French:
- Direct-eligible: "Cueillette ou livraison directement de notre cuisine NDG sur Somerled — menu complet, toutes les options."
- Not eligible: "La commande en ligne sur notre site n’est pas encore offerte pour cette succursale. Consultez ses détails ou choisissez une autre cuisine."
- No configured marketplace: "Aucun lien de commande par application de livraison n’est confirmé pour cette succursale."
- Actions: "Détails de la succursale" and "Choisir une autre succursale".

Spanish:
- Direct-eligible: "Recogida o entrega directamente desde nuestra cocina de NDG en Somerled — menú completo y todas las opciones."
- Not eligible: "Los pedidos en línea desde nuestro sitio aún no están disponibles para esta sucursal. Consulta sus detalles o elige otra cocina."
- No configured marketplace: "Todavía no hay un enlace de pedido por aplicación de entrega confirmado para esta sucursal."
- Actions: "Detalles de la sucursal" and "Elegir otra sucursal".

## Acceptance / QA checklist

- [ ] Exact branch-head CI passes: production build, TypeScript, lint/Prettier, unit tests.
- [ ] NDG selected: hero direct CTA still opens the NDG order page; "Order PPP your way" still offers direct ordering and only the NDG-configured marketplaces.
- [ ] Saint-Léonard selected: hero CTA does not navigate to `/order`; it opens the existing location options. The mobile top-deal card cannot bypass the guard.
- [ ] Saint-Léonard selected: the conversion section shows location details and choose-another-location actions; no NDG Uber Eats, DoorDash or Skip cards appear.
- [ ] Closed, temporarily closed and coming-soon locations never get a direct-order CTA.
- [ ] Switching from Saint-Léonard back to NDG restores the eligible direct-order CTA and NDG's configured channels.
- [ ] Verify EN/FR/ES copy, desktop/mobile layouts, keyboard focus, accessible names, and no horizontal overflow.
- [ ] Verify the selected location persists after refresh and every CTA still reflects it.
- [ ] Re-run the existing #88 candidate QA and the #90 catalog/API probe after the change; do not attribute their earlier results to this new head.
- [ ] Only after owner approval, a redacted read-only Coolify active-revision/rollback snapshot, and all release checks: consider a separately authorized release. This branch/PR is not deployed.

## Remaining dependencies and owners

- Engineering: review the code, resolve any CI findings, complete interactive tests.
- Matt / owner: explicit approval is required before merge or publication.
- Coolify operator: provide a timestamped redacted read-only active revision, container health and rollback snapshot.
- Merchant/operator: do not activate Saint-Léonard Uber Eats, DoorDash or Skip until its official merchant/storefront state and destination are confirmed and added to the location registry.
- Privacy owner: review any later analytics expansion under Loi 25 before instrumentation.

## Safety and release boundary

No order, cart submission, payment, refund, merchant write, email, external send, purchase, secret, DNS, deploy, restart or production data access was performed. No branch was merged. The six production proof gates remain separate and open; this UI change does not certify checkout or production operations.

## Defense-in-depth route guard (added after CTA audit)

A repository-wide search for `to="/order"` found additional deep links outside the homepage hero. Rather than attempting to rewrite every secondary link, the order route itself now fails closed based on the selected restaurant. `src/routes/order.tsx` checks `canOrder(useSelectedRestaurantLocation())` before rendering the menu/cart ordering interface. A location that is not eligible sees a translated unavailable page with links to its own details and the location selector. This protects all legacy/secondary links to `/order`, including links from offers, account/help and other pages. Unit coverage now asserts `canOrder(NDG) === true` and `canOrder(Saint-Léonard) === false` as well as location-scoped marketplace links.

Additional acceptance tests:
- [ ] Direct navigation to `/order` with Saint-Léonard selected renders the unavailable page, not the NDG menu or cart.
- [ ] A legacy deep link `/order?item=...` cannot bypass the route guard for non-direct locations.
- [ ] NDG still renders the ordering interface.
- [ ] Switching locations then navigating to `/order` respects the new selected location after state persistence.
- [ ] Closed, temporarily closed and coming-soon locations all fail closed.


## CI correction checkpoint — 13 Dec 2026, 22:40 HNE

The first exact-head CI run 49206205490 on f3b055264409363fd03eedaf352934b67834768e completed with server build and TypeScript success, PostgreSQL schema/tenant-isolation success, but lint failure. The lint log identified Prettier formatting in hero.tsx and order.tsx and a real React Hooks violation: useMemo was called after the early return for non-direct locations. Corrected hero destructuring format in commit 039134d17cafaf27c74555a0adc06e9117378a4d; moved useMemo above the conditional return and formatted the translated CTA expression in commit 8c912c304ec575c5c94356463aa852d1cdaefaf2. Main remains unchanged. No new workflow run was returned for corrected head by pull_request or push lookup; exact-head CI remains pending/unverified. Browser QA is not run because the connected browser requires its originating browser context. PR #91 remains OPEN/DRAFT/UNMERGED. Next: exact-head CI, browser matrix (four location lifecycle states × direct/item deep link × EN/FR/ES × desktop/mobile), then catalog/API probe. Owner approval and redacted Coolify rollback snapshot required before release. No production mutation or transaction.


## Saint-Léonard marketplace source reconciliation — 13 Dec 2026, 22:42 HNE

The official PPP location page for Saint-Léonard links to an Uber Eats menu. Following the exact link resolves to `https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw`, titled PPP Pizzeria (Saint-Léonard), with address 5839 Rue Jean-Talon E, matching the PPP location registry. The marketplace page indicates delivery is unavailable until a delivery address is entered and exposes Pickup; therefore the URL is verified, but delivery availability is not universal or guaranteed.

PR #91 now sets only `ordering.uberEats` for Saint-Léonard to that official URL. DoorDash and Skip remain null; no NDG marketplace destination is inherited. The location-ordering test asserts exactly one channel (`uber_eats`) and the exact URL. Commits: `6fad80b9ca484162df2cdaa144c00d87a5fe56fe` (registry) and `77c1fcb18f0e69a711329eda2e4d862704fcb16e` (test). Exact-head CI and browser QA are still outstanding. No marketplace order was placed and no merchant settings were changed.


## Direct competitor benchmark

Completed a public-source direct competitor benchmark of Pizza Pizza. Detailed findings and source links are in [the competitor analysis](2026-12-13-ppp-competitor-analysis.md). Key comparison: Pizza Pizza's app listings advertise saved identity/address, repeat orders, future ordering and delivery tracking; PPP's differentiators are its broad multi-concept menu and EN/FR/ES public site. PPP should prioritize truthful location/channel routing and catalogue availability, then prove durable order status before building repeat/future orders or loyalty. No price comparison, transaction, or competitor account access was performed.


## Second CI correction checkpoint — 13 Dec 2026, 22:47 HNE

Run 49206996440 on candidate code commit 77c1fcb18f0e69a711329eda2e4d862704fcb16e completed with Nitro build and TypeScript SUCCESS and PostgreSQL schema/tenant-isolation SUCCESS. Lint failed only on Prettier line width at hero.tsx line 24 and locations.ts line 298. Applied exact wrapping corrections: hero commit 592818db088b1d22b5e9326604954ffb8c332951; location registry commit 55f88420c05b40de2af59c65b395f5fb79967679. The GitHub workflow lookup for corrected code commit 55f8842 returned no run for pull_request or push; exact-head CI remains unverified. Browser QA not run. Do not release or merge.


## Corrected application-code CI success — 13 Dec 2026, 22:49 HNE

Application-code commit `55f88420c05b40de2af59c65b395f5fb79967679` passed [PPP CI 49207200192](https://github.com/takatakca/pppmtl/actions/runs/49207200192) SUCCESS 2/2. Verified Nitro build, TypeScript, ESLint, security/order/brand/integration tests; PostgreSQL schema, tenant isolation, atomic payments, worker leases and durable Clover order/courier dispatch tests. P0 anonymous release proof `49207200147` is SKIPPED on the unmerged PR and is not production proof. Later branch commits are documentation-only. PR #91 remains OPEN/DRAFT/UNMERGED; browser QA and LIVE release proof remain outstanding. No merge/deploy.


## 13 Dec 2026 — isolated browser matrix and selector correction

Audit #90 runner [49209084851/job 151384300143](https://github.com/takatakca/pppmtl/actions/runs/49209084851/job/151384300143) tested exact #91 `2c7fa3c35ecc8e8eff9de9009ee7a2dc59a626e5`: 36/36 core scenarios passed (six storefronts, EN/FR/ES, desktop/mobile; home CTA, scoped marketplace links, /order and /order?item=7up, real location switch + refresh persistence, no cart/transaction), but 30/30 non-NDG cases still displayed PPP NDG in the homepage Hero picker. Job failed intentionally. Cause: Hero label read legacy menu location via useSelectedLocation while guard used selectedRestaurant. Narrow fix: use selectedRestaurant.neighborhood for picker label and remove unused legacy hook/import. No change to menu, prices, CTA guard, marketplace registry, state, other brand or operational configuration. The top canonical NDG banner is outside this focused picker test. Exact new CI and same browser matrix are required before considering release; no merge/deploy. Main and #88 unchanged. Matt approval and Coolify rollback evidence still required; operational proofs 0/6.
