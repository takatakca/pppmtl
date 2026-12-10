# PPP Saint-Léonard — live continuation audit
Date: 2026-12-10 (Montréal / HNE)
Branch: `audit/ppp-saint-leonard-20261210`
Base: `main` at `3969c4490d45b84eaed8be104084ab12a2e07fb9`

## Scope and access
- Re-read repository instructions and canonical handoff/status/queue/deployment notes before acting.
- GitHub connector is installed and operational; public repository `takatakca/pppmtl` read/write access confirmed.
- Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive note was read or written. Do not assume this is a Free-plan restriction; the observed connector state is the evidence.
- Gmail connector is connected. No completion email sent because the project is not complete.
- No authenticated Coolify, ON2GO/Contabo, DNS, Clover merchant portal, production DB or Opera/isolated-preview access was available in this session.

## Current GitHub source and CI
- `main` HEAD: `3969c4490d45b84eaed8be104084ab12a2e07fb9` (docs audit commit, 2026-12-10 07:10:05Z).
- Exact-head PPPMTL CI [48493336498](https://github.com/takatakca/pppmtl/actions/runs/48493336498): COMPLETED SUCCESS on that SHA.
- Coolify deploy workflow [48493441395](https://github.com/takatakca/pppmtl/actions/runs/48493441395): COMPLETED SKIPPED. No deployment is evidenced by this workflow.
- PR #36 `PPP Express — favorites and repeat orders`: OPEN / DRAFT / UNMERGED, head `31862cfecce7826e3205d14517d93f5964e6f54b`, base `1d368f1499d6cfc79580dfa879ba2acb037a6e18`. Current compare against main is DIVERGED: PR branch is 21 commits ahead and 184 commits behind main; GitHub reports dirty / not mergeable. Its exact-head CI [48170817390](https://github.com/takatakca/pppmtl/actions/runs/48170817390) passed on Dec 8, but does not certify the newer main or a rebased PR. Do not merge, rebase, force-push, or deploy this stale branch without owner/maintainer reconciliation and a fresh exact-head CI.
- PR #36 is not the Saint-Léonard location-link fix. Prior audit comments on PR #36 remain as history; this addendum is the current location-specific record.

## Live public-site verification (web retrieval 2026-12-10)
1. Official location page: [PPP Saint-Léonard](https://www.pppmtl.com/locations/saint-leonard) identifies the store as open at 5839 Rue Jean-Talon E, Saint-Léonard, QC H1S 1M4, phone (450) 999-4999. It explicitly says **hours not confirmed for this location yet**. Do not publish code's provisional 11:00–23:00 hours as owner-confirmed.
2. The location page's own DoorDash button points to [DoorDash store 33598081](https://www.doordash.com/en-CA/store/33598081/). DoorDash currently displays **“PPP Pizzeria is not active”** and says the restaurant is not available. Keep the channel disabled/inactive; a listing URL is not operational readiness.
3. The location page's footer marketplace links are global and misrouted:
   - PPP Direct → `https://www.pppmtl.com/order`; page heading is **Order NDG**, with selected location 6280 Av. Somerled. Not Saint-Léonard.
   - Uber Eats → NDG store `https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q`, address 6280 Avenue Somerled.
   - DoorDash footer → generic Montreal listing `https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/`, not the Saint-Léonard-specific store.
   - SkipTheDishes → `https://www.skipthedishes.com/ppp-somerled`, explicitly titled PPP Pizzeria (NDG), 6280 Av. Somerled.
4. Uber Eats Saint-Léonard listing exists at [canonical store URL](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw). Search-index snapshots conflict on current availability: one listing snapshot says delivery available and 09:00–23:00, while a more recent Uber index card reports “Non disponible pour le moment”. Treat its URL and menu presence as identified, but live orderability as **not conclusively verified**. It is not the location page's linked Uber Eats destination.
5. ON2GO's public PPP listing is an older snapshot and displays 09:00–23:00 for Saint-Léonard. This does not override the official location page's explicit “hours not confirmed” notice.

## Source configuration reviewed on main
- `src/config/locations.ts` defines `loc-saint-leonard`, address/phone, `lifecycleStatus: "open"`, but `openingHours` are 11:00–23:00 each day (unconfirmed by official public location page).
- Saint-Léonard `ordering` spreads `emptyOrdering` (`direct: false`, Uber Eats null, Skip null) and sets DoorDash URL `https://www.doordash.com/en-CA/store/33598081/`.
- `src/config/external-presence.ts` has a global Skip URL to NDG (`ppp-somerled`); footer links therefore cannot be assumed location-aware.
- No source/configuration changes were made in this audit.

## Work completed / not completed
Completed: current GitHub docs read; PR #36/main/CI/deploy state checked; public Saint-Léonard page and its outbound order links followed; main source location configuration inspected; this audit recorded on a dedicated documentation branch.
Not completed: no source fixes, no PPP Direct/Skip URL supplied by Matt, no Uber Eats activation/orderability confirmation, no DoorDash merchant reactivation, no owner-approved hours, no cart/order/pickup/delivery/payment/refund/print test, no production runtime SHA/health confirmation, no Coolify deployment, no database/backup verification, no Rewards/Schedule/Groups enablement, no Drive sync.

## Required owner/operator actions
1. Matt confirms official weekly and holiday hours for Saint-Léonard.
2. Matt supplies the actual Saint-Léonard PPP Direct URL (or confirms it is not yet enabled) and the correct Skip merchant URL (or confirms no Saint-Léonard Skip listing).
3. Restaurant merchant operator confirms Uber Eats listing ownership, activation, pickup/delivery status and actual availability; then test a controlled non-paid cart before any payment test.
4. DoorDash merchant operator reactivates the Saint-Léonard store if intended; only then retest store 33598081 and its menu/checkout.
5. Correct the global footer so each location renders its own validated provider URLs; leave unsupported channels hidden/inactive. This requires a separate code PR, preview acceptance and exact-head CI.
6. Provide approved read-only Coolify/runtime, DB/backup, Clover merchant and isolated browser/preview access. Verify exact served SHA, migrations/backup restore, signed webhook/replay, kitchen print-once, and merchant-authorized sandbox/live transaction/refund only under a separate explicit test authorization.
7. Resolve PR #36's 21-ahead/184-behind divergence and dirty merge state separately; do not merge this draft merely to close the Saint-Léonard task.

**Status: IN PROGRESS — NOT FINALIZED.** No production changes, orders, payments, refunds, domain/DNS actions or customer communications were made. Do not send the “TERMINÉ” email until the required live gates are actually passed.

## 2026-12-10 16:38 HNE — follow-up recheck after PR #41 opened
- main advanced by one documentation-only commit after the initial audit: current HEAD 361439ca2fed9c950b1017e60bd3d77376c0675e (message: docs: claim PPP PR 36 finalization audit), parent 3969c4490d45b84eaed8be104084ab12a2e07fb9. The audit branch is one commit ahead of that parent and one commit behind current main; compare is diverged, while GitHub PR #41 reports mergeable=true / unstable.
- Documentation PR #41: https://github.com/takatakca/pppmtl/pull/41, head bfae046d211fd0b40b52f5b8c6d097bd06d81e26, one added audit note only. Exact-head CI run 48653697966 is IN_PROGRESS; quality job is at Nitro build and PostgreSQL job is initializing containers. No CI success claim until completed.
- PR #36 remains a separate OPEN/DRAFT/UNMERGED feature branch; its last certified exact-head CI is 48170817390 on Dec 8. Do not treat that older run as certification of current main or a rebased PR.
- Fresh direct public retrieval confirms the official location page says hours are not confirmed and displays the global selected location as NDG in the footer. Its PPP Direct link resolves to /order, which says Order NDG and selects 6280 Av. Somerled. Its Uber Eats footer link resolves to the NDG listing at 6280 Avenue Somerled; its DoorDash footer link resolves to a generic Montréal listing; Skip footer link is the NDG ppp-somerled URL. The location page's own DoorDash button resolves to Saint-Léonard store 33598081, but that page still displays PPP Pizzeria is not active.
- Direct Uber Eats retrieval for the canonical Saint-Léonard store shows the correct address and menu, but displays Delivery unavailable; Pickup is a visible tab, not proof a checkout can be completed. No item was added to a cart and no checkout/payment was attempted.
- No live order, merchant login, payment/refund, webhook, print, runtime SHA, DB/backup, domain/DNS or deployment verification was performed. No source fix or production mutation made.
- Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE; Gmail is connected but no email sent because project is not finalized.