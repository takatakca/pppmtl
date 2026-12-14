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


## First live evidence — 2026-12-13, 21:56:30–40 HNE

Exact audit source `38469570503f9268d7e442d19e770206d5016328`; [PR #90](https://github.com/takatakca/pppmtl/pull/90) OPEN/DRAFT/UNMERGED. [Runner job 151360952469](https://github.com/takatakca/pppmtl/actions/runs/49201831827/job/151360952469): 10/10 offline fixtures passed; 16/16 anonymous HTTP 200 (4 health, 4 API, 8 deep links). Both hosts stable release `ae555f102112fd0a69e0fa07660c889e158552e5`; main unchanged `7cc84e276b8323e09517a9ecbb91cae1c931620d`. Clover 195 items/18 categories/226 groups, identical raw hash e7d51fca393e526f on both hosts; 176 mapped slots, 173 expected offers, 174 mobile offers/17 categories, 173/174 exact on each host. clean-water and cheesecake absent in both catalogs; 7up present in both; service-traiteur-noel absent in Clover but present mobile on each host. Exactly two failures unexpected_offer:service-traiteur-noel; no price/options drift among 173 common offers; no cross-host normalized difference. No hydrated browser evidence. Main PR #88 head unchanged 7c7ddeb6; requires authorization and Coolify snapshot. Full CI for audit source [49201831783](https://github.com/takatakca/pppmtl/actions/runs/49201831783) still running at last check; docs-only checkpoint will produce its own head. Do not claim full CI until read back.

Single next priority: prove hydrated ItemSheet for the three stale links and 7up in FR/EN/ES on the authorized published #88 SHA (or prepare an isolated browser test if no production access); rerun this audit after release and require exact dynamic parity, 173/173 if inventory unchanged. Exact main release and six operational gates still unproven. No merge/deploy, no real transaction or outbound email, no secrets or paid service. No duplicate changes to #88.


## Revalidation publique la plus récente — 13 décembre 2026, 22:11 HNE

- [Runner 49203367808](https://github.com/takatakca/pppmtl/actions/runs/49203367808), job 151365850280, sur la tête audit antérieure `51acbc469b11b6babb2472a933b834d34b25167d`. Aucun changement applicatif entre cette tête et le head audit courant `33066825b43d5419df0d9b7f73059ea5fb15529d`; les ajouts ultérieurs concernent l'outillage browser/docs.
- Deux hôtes : 10/10 fixtures et 16/16 GET HTTP 200; 195 articles Clover, 18 catégories, 226 groupes; 176 associations, 173 offres attendues et 174 mobiles. Concordance exacte 173/174 par hôte; seul écart `service-traiteur-noel` absent de Clover et présent mobile. Aucun drift de prix/options sur les 173 offres communes. SHA health stable avant/après : `ae555f102112fd0a69e0fa07660c889e158552e5`, toujours différent du main `7cc84e276b8323e09517a9ecbb91cae1c931620d`. Échec du probe = deux écarts Noël attendus, pas un GET en erreur.
- [CI audit #90](https://github.com/takatakca/pppmtl/actions/runs/49203632114) SUCCESS 2/2 sur la tête courante `33066825`; [QA navigateur candidat](https://github.com/takatakca/pppmtl/actions/runs/49203632071) SUCCESS 24/24 sur le SHA exact #88. Ces preuves locales ne changent pas l'état LIVE.
- Le site public ne sert toujours pas le SHA main exact; PR #88 reste non publiée. 0/6 preuves métier. L'audit doit être rejoué après publication autorisée et exiger une concordance exacte dynamique (173/173 seulement si le catalogue n'a pas changé).



## Dernier relevé public — 13 décembre 2026, 22:17 HNE
- [Run 49204300704](https://github.com/takatakca/pppmtl/actions/runs/49204300704), job 151368842938, tête audit `562a919374f0cba741f0971e951fa0c9b1d9c40c` : fixtures offline PASS, 16/16 GET anonymes HTTP 200; les deux hôtes restent stables au SHA `ae555f102112fd0a69e0fa07660c889e158552e5` avant/après.
- Chaque hôte : Clover 195 articles/18 catégories/226 groupes; mobile 174 offres/17 catégories; 173/174 exactes. Seul écart `service-traiteur-noel` absent Clover mais présent mobile. Les 173 offres communes conservent prix/options identiques. Échec du probe = exactement deux `unexpected_offer:service-traiteur-noel`; aucun échec GET. Le SHA servi ne correspond toujours pas à main `7cc84e276b8323e09517a9ecbb91cae1c931620d`.
- Ce relevé confirme le run 49203367808, sans correction de l'écart Noël. Ne pas déclarer la parité catalogue ni la release main exacte.
- CI standard #90 sur la tête `562a919` [49204300740](https://github.com/takatakca/pppmtl/actions/runs/49204300740) SUCCESS 2/2; navigateur candidat [49204300714](https://github.com/takatakca/pppmtl/actions/runs/49204300714) SUCCESS 24/24.


## Recontrôle du dernier head — 13 décembre 2026, 22:20 HNE
- Head audit `771ecb10533e91f184b960c33169d76207dacf4b`; [probe 49204604625](https://github.com/takatakca/pppmtl/actions/runs/49204604625), job 151369838363 : fixtures offline PASS, 16/16 GET HTTP 200, health stable avant/après à `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Clover 195/18/226, offres attendues 173, mobiles 174, exact 173/174 sur chaque hôte; seul écart = `service-traiteur-noel` mobile mais absent du flux Clover. Deux erreurs `unexpected_offer`, aucun GET en échec. SHA servi ≠ main `7cc84e276b8323e09517a9ecbb91cae1c931620d`.
- [CI standard #90](https://github.com/takatakca/pppmtl/actions/runs/49204604603) SUCCESS 2/2 sur le head `771ecb10`; [QA candidat](https://github.com/takatakca/pppmtl/actions/runs/49204604671) SUCCESS 24/24 sur le SHA #88 exact. Le run précédent 49204300704 est confirmé; aucune parité catalogue n'est revendiquée.
