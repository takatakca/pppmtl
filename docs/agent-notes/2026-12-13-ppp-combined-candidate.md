# PPP — combined candidate acceptance, #88 + #91

Source pins: main 7cc84e276b8323e09517a9ecbb91cae1c931620d; #88 7c7ddeb67a328b00a54711225452eec24025d3c8; #91 8bdaabcd10658984c9cda13ca4c458b46df3afb0. This is a draft acceptance candidate, single parent main, no merge of either PR, no deployment. The 13 non-documentation blob IDs were selected exactly from those two heads after recursive tree comparison: seven #88 paths and six #91 paths, no overlap, no other non-documentation delta. Existing main docs preserved; separate branch handoff added. Neither original PR is modified.

Scope: catalogue availability, stale-item deep links, cart safety, location-specific homepage CTA/marketplaces, fail-closed /order, picker labels. Isolated #88 and #91 results are not automatically transferable to this candidate. Require exact CI 2/2, combined isolated browser regression, cross-condition stale link after location switch and mobile catalogue parity against snapshot and fresh public Clover read (no production mutation). Keep draft.

Pizza Pizza benchmark already in #91 notes: locality-dependent menu, saved addresses/reorder/future orders/tracking. Concrete gap here is combining truthful local routing and current availability so repeat navigation cannot reopen an unavailable offer. No additional features or prices asserted.

LIVE baseline last check: 173/174 on apex/www, Noël only unexpected; SHA ae555f10 != main, 22/32 limited LIVE grid and 0/6 real business proofs. Matt explicit release approval and redacted Coolify active SHA/image/rollback snapshot are mandatory before any release. No reset, merge/deploy, purchases, orders, payments, email, merchant writes or excluded sites.
