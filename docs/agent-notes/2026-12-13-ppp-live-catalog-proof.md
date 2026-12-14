# PPP live catalogue — independent acceptance proof

Follow-up to #37 and #88. No app code or merchant data is changed. #88 remains untouched and requires explicit owner approval before publication.

Run from repository root:
```sh
python3 -m unittest discover -s scripts -p 'test_ppp_live_catalog_proof.py' -v
python3 -u scripts/ppp_live_catalog_proof.py
```

The probe uses only anonymous HTTPS GET on the two fixed PPP hosts, rejects redirects, bounds response size, compares site slots using the committed one-to-one Clover map (never guesses by name), checks exact cents and modifier IDs/limits/prices, excludes suggested cross-sells and unavailable options like siteGroupsFor, and checks both host catalogues and stable health SHAs before/after. It prints counts, known public item IDs, status and hashes, not full bodies or any customer data. A non-public/unmapped Clover item is not expected in the site catalogue. A public mapped offer missing from mobile or a mobile offer missing from Clover fails; do not change prices or availability automatically. A malformed feed or network failure is unverified, not a pass.

The three stale deep links and positive 7up control receive GET-only HTTP/HTML checks. These do NOT prove the hydrated ItemSheet, keyboard interaction, closing the notice, or locale switches; those require anonymous browser QA in FR/EN/ES after publication. A matching health SHA does not certify merchant operations. No order, payment, email, refund or deployment. The workflow only runs on this audit PR; the existing deploy workflow requires successful main push, not PR.

Baseline from #37: main 7cc84e27 / served ae555f10, 10/10 routes HTTP 200, 0/6 business proofs. Last direct catalogue read 18:38 HNE: 173/174 offers matched; Noël 434.88 absent from live feed. Rerun this probe after #88 is authorized and published; require dynamic exact parity (173/173 if live inventory unchanged) and separately verify exact published SHA with the existing strict release probe. Do not treat a stale snapshot or passing offline tests as LIVE.
