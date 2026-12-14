# Po Poulet — continuation recheck, 11 December 2026, 13:14 HNE

Continues the existing Po Poulet PR #45 work; no reset. All public pages were opened read-only. This note lists the current owner/operator/admin blockers and exact next actions.


## Po Poulet — continuation audit, 11 December 2026, 13:14 HNE

- Current main at checkpoint: `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`. Its exact CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) was **IN PROGRESS** on the last check; previous main `9768779` CI [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) completed SUCCESS 2/2. Latest delta `9768779` → `9f1d13e` is one commit with six changed paths, all documentation/WORKLOG; no application source/config/test files changed.
- Before latest-main sync, Po Poulet PR #45 branch was `ba49cb56d0d5c0fbf5d42eb6f0b75fcfaabbf55c`; exact-head CI [48841595919](https://github.com/takatakca/pppmtl/actions/runs/48841595919) SUCCESS 2/2. Its branch was 16 ahead / 4 behind `9768779` before the current main doc-only commit. The next merge keeps latest main first parent and previous PR head second parent, without rebase/amend/squash/force-push.
- PR #45 is OPEN / DRAFT / UNMERGED; stale API base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and changed-file count `130` are inconsistent with direct documentation-only compare. Keep draft; do not merge until the new-head CI and API presentation are reconciled.

### Public proof — read-only
- [popoulet.ca](https://popoulet.ca/) still says “Notre nouveau site arrive bientôt”; its menu/order CTA opens [ON2GO Po Poulet](https://on2go.ca/restaurants/po-poulet/).
- The directly opened ON2GO detail identifies Po Poulet as Saint-Léonard, 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; says “Pas encore sur les applis de livraison : passez au comptoir”; and displays daily hours **09:00–21:00**. It marks prices as counter prices, taxes extra; delivery apps have their own prices.
- ON2GO page data date is **11 December 2026** and the detail explicitly says its published hours, menu and orders must be confirmed with the restaurant. This is current public directory display evidence, not real-time open status, accepted online checkout, delivery-app activation or native deployment proof.

### Owner / merchant / source blockers
- Current source/tests/docs scope Po Poulet to Saint-Léonard only; the test expects exactly `["st-leonard"]`; DoorDash `27982486` remains excluded.
- Source/test hours remain **11:00–23:00**, while ON2GO displays **09:00–21:00**. **Matt must confirm actual daily hours in writing** before any source/listing changes.
- DoorDash `34494017` remains `live:false`; its source note describes an inactive Hochelaga store intended to become Jean-Talon, not approval. **Matt must confirm whether `34494017` is the exact approved Po Poulet/Jean-Talon store ID or provide the exact correct ID.** `32501399` belongs to separate Poulet Poulet; `27982486` remains excluded. No listing edit/activation.

### Deployment / Drive
- Latest main fallback [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) completed **SKIPPED**. This conditional GitHub Actions fallback does not confirm native Coolify success or failure. Native host/app mapping, served SHA, readiness and release logs remain unverified.
- **Coolify operator:** provide a sanitised strictly read-only dossier with `popoulet.ca` and `www.popoulet.ca` host/app mapping, current served commit SHA, GET-only `/healthz` or readiness and latest native release/log status. No credentials, secrets or customer data; no deploy/restart.
- Google Drive discovery confirms **`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`**. No Drive action is available; no note read/written/synced. **Workspace administrator:** restore/install Drive, then update the existing Po Poulet Drive record and verify by read-back. No sync is claimed.

### Exact next actions
1. **Matt:** confirm actual daily hours at 5839 Rue Jean-Talon E and exact approved DoorDash merchant/store ID (`34494017` or a precise replacement); preserve source hours and marketplace flags until confirmation.
2. **Coolify operator:** provide the redacted host/app mapping, served SHA, GET-only health/readiness and native release/log state; no deploy/restart.
3. **Workspace administrator:** restore Drive availability, then sync the existing Po Poulet record and verify read-back.
4. **Merchant E2E:** no checkout or transaction attempted. Any E2E must be separately authorised and sandbox/no-charge; never create a paid/live order.
5. **PR #45:** recheck latest main, exact-head CI, direct compare and API base/diff metadata after sync; retain DRAFT until all external gates clear.

**Status: BLOCKED — NOT FINALIZED.** Previous current-main and PR-head CI are green, but the latest main CI was in progress at this checkpoint; owner hours/store ID, native runtime/deployment evidence, Drive restoration/sync and authorised no-charge merchant proof remain open. No purchase, order, payment, refund, listing/hour edit, DoorDash activation, deployment/restart, DNS/secret change, personal-data approval/sharing or email was performed.

## Final CI recheck — 11 December 2026, 13:16 HNE

- Current main remains `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`; exact main CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) **SUCCESS 2/2**.
- Synced PR head remains `f412d3bbd98d9320c5796e15f360f24798bf8f8b`; exact CI [48845392825](https://github.com/takatakca/pppmtl/actions/runs/48845392825) has now completed **SUCCESS 2/2**. PostgreSQL schema/tenant isolation and typecheck/lint/tests/server build jobs both completed successfully.
- Direct compare remains **17 ahead / 0 behind**, merge base exactly current main; eight changed paths all documentation only.
- PR #45 remains OPEN / DRAFT / UNMERGED; GitHub API still reports stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and `changed_files=131`, unlike the eight-path direct compare. Keep draft; do not merge while API presentation and external gates remain open.
- Latest fallback [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) **SKIPPED**; native Coolify state still not proved. Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no sync.
- Owner blockers unchanged: Matt confirms real hours (source/test 11:00–23:00 vs ON2GO 09:00–21:00) and exact approved DoorDash store ID (`34494017` remains inactive); operator supplies redacted native host/SHA/health/release read-only evidence; Workspace administrator restores Drive before sync/read-back.

**Result: exact main and PR CI green; documentation branch reconciled; Po Poulet not 100% LIVE certified pending external gates.** No merchant writes, paid/live order, purchase, payment, refund, deployment/restart, personal-data approval/sharing or email.

## Final verification after latest-main sync — 11 December 2026, 13:20 HNE

- `main` `b8641ade1fb31fc400a42c4bf929fc3604d2007b`: exact push CI [48845685129](https://github.com/takatakca/pppmtl/actions/runs/48845685129) **SUCCESS 2/2**.
- PR #45 head `979f26ff11cf345c0013d0de64497b8e380e6def`: exact-head CI [48845958242](https://github.com/takatakca/pppmtl/actions/runs/48845958242) **SUCCESS 2/2**. PostgreSQL schema/tenant isolation and typecheck/lint/tests/Nitro build jobs both passed.
- Current direct compare: **23 ahead / 0 behind**, merge-base exactly current main. The nine changed paths are WORKLOG, handoff/status/queue/deployment and four Po Poulet audit notes; no application source, config or test file changed.
- PR remains OPEN / DRAFT / UNMERGED. API reports `mergeable=true`, but stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and changed-file count `132` conflict with the nine-path direct compare. Do not merge until this API diff presentation is reconciled; retain draft.
- Latest Coolify fallback [48845946971](https://github.com/takatakca/pppmtl/actions/runs/48845946971) **SKIPPED**. Native Coolify deployment, served SHA, readiness and release logs remain unverified.
- Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive note was read, written or synced. Workspace administrator must restore/install connector, then update the existing Po Poulet record and verify read-back.
- Owner/operator gates remain: Matt confirms actual hours (source/tests 11:00–23:00 versus ON2GO 09:00–21:00) and exact DoorDash store ID (`34494017` stays inactive); operator supplies redacted read-only host/app mapping, served SHA, GET health/readiness and native release status; any E2E must be separately authorised and sandbox/no-charge.

**Result: GitHub documentation is synced and exact main + PR CI are green. Po Poulet is not 100% LIVE certified** because owner hours/store ID, native deployment/runtime proof, Drive restoration/sync and authorised no-charge merchant evidence remain outstanding. No purchase/order/payment/refund, listing/hour edit, marketplace activation, deploy/restart, DNS/secret change, personal-data approval/sharing or email.

## Final exact-head verification — 11 December 2026, 13:21 HNE

- Current main `b8641ade1fb31fc400a42c4bf929fc3604d2007b`: exact CI [48845685129](https://github.com/takatakca/pppmtl/actions/runs/48845685129) **SUCCESS 2/2**.
- Current PR #45 head `31923ec2b952045de6b902a12bf200bfc6bf9dc4`: exact CI [48846330267](https://github.com/takatakca/pppmtl/actions/runs/48846330267) **SUCCESS 2/2**. Both the PostgreSQL schema/tenant isolation job and the Nitro/TypeScript/lint/test build job passed.
- Direct compare: **29 ahead / 0 behind**, merge base exactly current main. Nine files differ, all documentation/WORKLOG; no source/config/test paths changed.
- PR #45 is OPEN / DRAFT / UNMERGED; GitHub API says `mergeable=true` but continues to report stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and `changed_files=132`, inconsistent with the direct compare. Leave draft; do not merge until this presentation issue and the external gates are resolved.
- Latest Coolify fallback [48846402871](https://github.com/takatakca/pppmtl/actions/runs/48846402871) **SKIPPED**. Native Coolify deployment/served SHA/health/release remains unverified.
- Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive action is available, no note read/written/synced. Workspace admin must restore it, then update the existing Po Poulet record and verify by read-back.
- Matt must confirm actual hours (source/test 11:00–23:00 vs ON2GO public display 09:00–21:00) and exact authorised DoorDash store ID; `34494017` remains inactive; `32501399` is Poulet Poulet; `27982486` remains excluded.
- Coolify operator must provide sanitised read-only host/app mapping for popoulet.ca + www, served SHA, GET-only health/readiness and native release/log proof. Any E2E must be separately authorised and sandbox/no-charge.

**Result: GitHub docs branch aligned and exact current main + PR CI are green. Po Poulet is not 100% LIVE certified** until owner, native operator, Drive administrator and non-paid merchant-proof gates close. No purchase, order, payment, refund, source/listing/hour edit, DoorDash activation, deployment/restart, secrets/DNS change, personal-data approval/sharing or email.


## Continuation recheck — 11 December 2026, 13:38 HNE

### GitHub state (read-only recheck)
- Default branch `main` is at `f15dc59063b9bf12186043fa25616a45ead8238e`. Exact main push CI [48848193724](https://github.com/takatakca/pppmtl/actions/runs/48848193724) completed **SUCCESS 2/2**; both the TypeScript/lint/tests/Nitro build job and PostgreSQL schema/tenant-isolation job succeeded.
- PR #45 remains **OPEN / DRAFT / UNMERGED**. Its existing head before this note update was `5da7cb947582be6a2d3cde8ff77344af3f7855b2`, whose exact-head CI [48846660048](https://github.com/takatakca/pppmtl/actions/runs/48846660048) completed **SUCCESS 2/2**.
- Direct current-main → PR-branch compare: **30 ahead / 3 behind**, merge base `b8641ade1fb31fc400a42c4bf929fc3604d2007b`. Exactly nine changed paths, all documentation: `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, and the four Po Poulet audit/recheck notes under `docs/agent-notes/`. No application source, config or test file differs.
- PR API still reports stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52`, `changed_files=132`, and `mergeable=false`, inconsistent with the direct nine-path documentation compare. Do not merge; retain OPEN/DRAFT/UNMERGED pending reconciliation and external approvals. The new documentation head must receive its own exact-head CI verification.
- Latest optional GitHub Actions → Coolify fallback runs on current main, [48848458043](https://github.com/takatakca/pppmtl/actions/runs/48848458043) and [48848318160](https://github.com/takatakca/pppmtl/actions/runs/48848318160), both completed **SKIPPED**. These conditional fallback runs prove neither native Coolify success nor failure.

### Public Po Poulet LIVE surface (read-only, checked 13:38 HNE)
- [popoulet.ca](https://popoulet.ca/) says “Notre nouveau site arrive bientôt”; its “Voir le menu et commander” CTA leads to [ON2GO Po Poulet](https://on2go.ca/restaurants/po-poulet/).
- The current ON2GO detail page identifies 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; displays **09:00–21:00 daily** and “Pas encore sur les applis de livraison : passez au comptoir.” It labels menu prices as counter prices (taxes extra), says delivery apps have their own prices, and dates its data snapshot 11 December 2026 with an instruction to confirm hours/menu/orders with the restaurant.
- The public page and directory snapshot are not proof of real-time opening, live online checkout/order acceptance, delivery marketplace activation, or the native deployment SHA. The web reader could not retrieve `www.popoulet.ca` or either domain's `/healthz`; this is a reader-access limitation, not evidence of failure. Native runtime evidence remains outstanding.

### Current source / tests and exact owner gate
- Current `main` source and tests define Po Poulet as **Saint-Léonard only**; `listKitchens(popoulet)` returns only `st-leonard`, and the brand test expects exactly `["st-leonard"]`.
- The current source and test retain Jean-Talon hours **11:00–23:00**, while the current ON2GO public snapshot displays **09:00–21:00**. **Matt must confirm the actual daily opening/closing hours in writing** before any source or listing edit.
- DoorDash store `34494017` remains `live:false`; its source note identifies it as an inactive former Hochelaga store intended to become Jean-Talon, not an approval. **Matt must confirm whether `34494017` is the exact approved Po Poulet / Jean-Talon merchant-store ID, or provide the precise correct approved ID.** Store `32501399` belongs to separate Poulet Poulet; `27982486` remains prohibited. Do not activate or edit any listing.

### Native deployment, Drive and remaining actions
1. **Coolify operator:** provide a sanitised, strictly read-only mapping of `popoulet.ca` and `www.popoulet.ca` to the native Coolify application/resource, the served commit SHA for each host, a public GET-only health/readiness response if available, and latest native release/log status. No credentials, secrets, cookies or customer information; no deploy/restart.
2. **Matt / owner:** confirm the actual daily hours and exact approved DoorDash store ID in writing. Keep source hours and all marketplace flags unchanged until then.
3. **Workspace administrator:** Google Drive recheck still returns `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Restore/install the connector, then update the existing Po Poulet Drive record and verify by read-back. No Drive note was read, written or synced in this pass.
4. **Merchant proof:** no checkout, cart submission, purchase, order, payment or refund was attempted. Any future verification must be separately authorised and use a genuine sandbox/no-charge path; no live transaction is permitted in this mandate.
5. **PR #45:** reconcile its stale API base SHA and file counter with the direct compare; keep it draft until this is resolved and owner/operator gates close.

**Status: BLOCKED — NOT FINALIZED / not 100% LIVE certified.** No application source/config/test change, merchant listing/hour write, DoorDash activation, order, payment, refund, deployment/restart, DNS/secret change, personal-data approval/sharing or email was performed.


## Po Poulet — revalidation du 11 décembre 2026, 17 h 53 HNE

- main courant: d937aaeb39fb81eec41836eb3ce7c4aa5e5bb839; CI exacte [48892837989](https://github.com/takatakca/pppmtl/actions/runs/48892837989) SUCCESS 2/2. Les deux jobs ont réussi: TypeScript/lint/tests/build Nitro et PostgreSQL schema/tenant isolation.
- PR #45 / branche Po Poulet avant ce merge: be0ed7f3d937ce2a3f110e6e8a8921f98c6a6c4b. Aucun workflow ni statut CI exact associé à ce SHA. Le workflow CI est configuré pour push sur main, PR ciblant main, et workflow_dispatch; pas de CI push sur toutes les branches. Ne pas réutiliser les anciens runs verts d'autres SHA.
- Comparaison avant sync: 31 commits d'avance / 9 de retard, merge-base b8641ade1fb31fc400a42c4bf929fc3604d2007b; neuf paths branch-only, tous documentation/notes. Synchronisation documentaire prévue en merge commit à deux parents, main en premier parent, sans écraser les nouvelles notes main, sans changer source applicative.
- PR #45 reste OPEN/DRAFT/UNMERGED. Métadonnées API toujours incohérentes: base SHA 321c910e3dc623aacbae6a8c1e952a6261553c52, changed_files=132, mergeable=false. À recontrôler après sync; ne pas fusionner.
- Fallback Coolify [48892971489](https://github.com/takatakca/pppmtl/actions/runs/48892971489) SKIPPED. L'état natif Coolify et le SHA servi par les hôtes Po Poulet ne sont pas établis.
- Web public, ouvert aujourd'hui: [popoulet.ca](https://popoulet.ca/) affiche « Notre nouveau site arrive bientôt » et son CTA renvoie à [ON2GO Po Poulet](https://on2go.ca/restaurants/po-poulet/). ON2GO affiche 5839 Rue Jean-Talon E, Montréal QC H1S 1M4, comptoir seulement / non disponible sur les applis de livraison, et 09 h–21 h tous les jours. La fiche précise que les données sont un instantané daté du 11 décembre 2026 et que les heures, menus et commandes doivent être confirmés auprès du restaurant. Ce n'est pas une preuve de commande en ligne ou d'activité réelle.
- Source/test main revérifiés: Po Poulet = Saint-Léonard seulement; horaires source/test 11 h–23 h. DoorDash 34494017 demeure live:false; 27982486 reste exclu. Matt doit confirmer par écrit les heures réelles et l'ID marchand exact autorisé. Aucun changement marchand/code.
- Drive recontrôlé par découverte des connecteurs: DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Aucun connecteur utilisable; aucune note Drive lue, écrite ou synchronisée. Administrateur Workspace doit restaurer l'intégration avant qu'une synchronisation et un read-back soient possibles.
- Action opérateur: dossier Coolify expurgé, strictement read-only — mapping de popoulet.ca et www.popoulet.ca vers ressource/app native, SHA servi par domaine, GET health/readiness, dernier statut release/log. Aucun secret, cookie, renseignement client, deployment ou restart.
- Aucun checkout, achat, commande, paiement, remboursement, activation DoorDash, écriture de fiche, partage de donnée personnelle ou email; aucun déploiement/redémarrage.

**Statut: NON FINALISÉ — preuves externes requises.**


## Correction post-sync — 11 décembre 2026

- Synchronisation terminée: merge commit cf354d2162c2efcacc6700cb3485ce45b53c4ab9, avec main d937aaeb39fb81eec41836eb3ce7c4aa5e5bb839 en premier parent et ancien head Po Poulet be0ed7f3d937ce2a3f110e6e8a8921f98c6a6c4b en second parent. Historique conservé; aucun code applicatif changé.
- Direct compare current main → Po Poulet branch: 32 ahead / 0 behind, exactement neuf fichiers documentation/notes.
- PR #45 base a été rafraîchie en sélectionnant à nouveau main; base SHA d937aaeb..., changed_files=9. La réponse GitHub de mergeability est en recalcul (champ null); PR reste OPEN/DRAFT/UNMERGED. Aucun merge.
- HEAD cf354d2162c2efcacc6700cb3485ce45b53c4ab9 n'a toujours aucun workflow run ou statut CI exact associé. Main exact CI 48892837989 SUCCESS 2/2; Coolify fallback 48892971489 SKIPPED.
- Notes relues après écriture sur les neuf chemins. Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune synchronisation.
- Blocages inchangés: Matt confirme heures réelles (code 11–23 vs ON2GO 09–21) et identifiant DoorDash approuvé; opérateur fournit preuve native Coolify redacted/read-only; Workspace admin réactive Drive; preuve E2E seulement sur autorisation distincte et sandbox/no-charge.

**Ne pas fermer ni fusionner** avant recalcul PR + preuves externes.

## Po Poulet — P0 live-domain / ordering mismatch, 14 décembre 2026, 02 h 08 HNE

- Public popoulet.ca now serves an order UI: 193 items / 17 categories, “Po Poulet NDG”, direct ordering from 6280 Av. Somerled; /order says “Commander NDG”; /locations lists NDG and Saint-Léonard; /locations/saint-leonard labels the store “Bin Molle & Bin Dure” and its Uber Eats link opens that storefront. The public order menu is generic, not the configured Saint-Léonard-only brand menu.
- Source main restricts Po Poulet to st-leonard; tests reject 27982486; DoorDash 34494017 remains live:false. canOrderDirectly(popoulet) should return false because no NDG kitchen exists. Shared /order route is hard-coded for PPP Pizzeria NDG, with its selected-location default NDG_LOCATION_ID. Public page and current main therefore diverge. Cause is not proven: stale release, wrong app/host mapping or routing/cache remain possibilities.
- Po Poulet public page hours 11–23/source tests 11–23 conflict with ON2GO snapshot dated 11 Dec showing 09–21 and counter-only. Matt must confirm actual hours. The Uber storefront title Bin Molle & Bin Dure is not proof of approved Po Poulet merchant identity.
- Main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63 CI 49232512427 SUCCESS 2/2; latest fallback deploy runs 49232644769 / 49232567793 / 49232518663 all SKIPPED. Native Coolify SHA/app mapping remains unknown.
- Matt: confirm locations/scope, hours, and exact approved Uber/DD store identities. Operator: supply redacted strictly read-only mapping of apex/www to native app/resource, image/digest/served SHA per host, release/readiness/logs and timestamped GET /healthz. Workspace admin: Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; restore before sync/read-back.
- No code, merchant listing, hours, flags, DNS, secret or production change; no purchase/order/payment/refund/email/deploy/restart. No Drive sync.

**P0 — NON FINALISÉ.**


## Po Poulet — preuve finale du HEAD documentaire, 14 décembre 2026, 02 h 08 HNE

- Main contrôlé: 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; exact main CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- Branche Po Poulet avant cette entrée: 1fc75279ab061ef77c02ac1905d100dfe3970289. Exact PR CI [49233552334](https://github.com/takatakca/pppmtl/actions/runs/49233552334) **SUCCESS 2/2**; TypeScript/lint/tests/Nitro build et PostgreSQL schema/tenant isolation réussis, y compris la vérification catalogue sur transaction READ ONLY.
- Le merge commit de synchronisation a main comme premier parent et l'ancien historique Po Poulet comme second parent. Compare direct après cette synchronisation: 34 ahead / 0 behind, merge-base current main, dix chemins seulement, tous documentation/notes. Aucun code app, config, test ou migration modifié.
- PR #45 est OPEN/DRAFT/UNMERGED, base rafraîchie sur main, changed_files=10, mergeable=true au dernier relevé. Ne pas fusionner: la preuve publique révèle un P0 de routage/domaine et des décisions propriétaire/opérateur manquantes.
- Main CI est verte; les fallbacks Coolify 49232644769, 49232567793 et 49232644769 SKIPPED (run 49232644769 est le fallback sur SHA main actuel; 49232567793 et 49232644769 observés ensemble dans la vérification). Aucun de ces SKIPPED n'atteste le Coolify natif.
- Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun read/write/sync Drive.
- P0 public: popoulet.ca expose NDG/Somerled et Commander NDG, tout en affichant Po Poulet Saint-Léonard; la fiche locale s'intitule Bin Molle & Bin Dure et le lien Uber ouvre un storefront sous ce nom. Current main source/test Po Poulet = Saint-Léonard seulement, no NDG direct order; store DoorDash 34494017 live:false, 27982486 excluded. Ne modifier aucun canal ni code avant l'accord écrit Matt et le rapport opérateur.
- Exact owner/operator actions sont dans docs/agent-notes/2026-12-14-po-poulet-public-routing-p0.md: Matt confirme les magasins autorisés, les heures et l'ID/URL exact Uber/DD; opérateur Coolify fournit mapping apex/www, app/ressource native, image/digest/SHA servi, health/readiness et logs/events en lecture seule; administrateur Workspace rétablit Drive.
- Aucun achat/commande/paiement/remboursement, panier/checkout, écriture marchand, changement source/heure/listing, DNS/secret, déploiement/redémarrage, partage de données personnelles ou courriel.

**Statut: P0 NON FINALISÉ; CI/documentation validées, runtime/identité marchand non certifiés.**


## Po Poulet — exact latest documentation HEAD CI, rechecked 14 December 2026

- Documentation branch HEAD at this checkpoint: 4f42e70186ebec88f8cc30c19954d5d98af6e87f. Exact PR run [49234024922](https://github.com/takatakca/pppmtl/actions/runs/49234024922) **COMPLETED SUCCESS 2/2**.
- Both jobs succeeded: Typecheck, lint, tests and Nitro server build; PostgreSQL schema and tenant isolation. The database job also passed catalog readiness using only SELECT in a READ ONLY transaction, tenant isolation, atomic payments, fenced worker leases, and durable-order/courier database tests.
- Exact current main remains 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; main CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- Branch's current direct comparison to main: 35 ahead / 0 behind, 10 documentation-only paths. PR #45 remains OPEN/DRAFT/UNMERGED, base current main, changed_files=10, mergeable=true. No code or production release claim.
- Public P0 remains unresolved: homepage says Po Poulet Saint-Léonard and simultaneously shows Po Poulet NDG / direct Somerled ordering; /order says Commander NDG; local Saint-Léonard page is labelled Bin Molle & Bin Dure and links to an Uber storefront with that name. Current source/test is Saint-Léonard-only and has no direct ordering; exact host runtime SHA is not exposed to the web reader.
- Public reader cannot retrieve popoulet.ca/healthz, www.popoulet.ca or www.popoulet.ca/healthz. Operator must supply the sanitized read-only host/app/image/digest/served SHA/readiness/log evidence.
- Matt must confirm location scope, real daily hours, approved Uber storefront identity and exact DoorDash ID. Workspace Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync.
- No purchase, cart/checkout, order, payment, refund, merchant write, deployment/restart, DNS/secret change, personal-data sharing or email.

**P0 — NON FINALISÉ; CI et documentation validées, runtime et autorisations métier non certifiés.**
