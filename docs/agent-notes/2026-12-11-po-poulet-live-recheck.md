# Po Poulet — continuation live proof, CI and branch reconciliation

**Date:** 2026-12-11 11:39 HNE (America/Toronto)  
**Status:** BLOCKED — NOT FINALIZED  
**Scope:** Po Poulet, 5839 Rue Jean-Talon E, Saint-Léonard. Read-only public checks and documentation-only GitHub reconciliation.

## Repository / CI / deployment state

- Current `main`: `c3ae16f619436a7a34bd593b9f3c09ae863f4786`. Exact main CI run [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) was **PENDING** at the checkpoint; do not claim green on this SHA until the run completes.
- PR #45 old head: `c04b178825da0a4d06a27f64773ba7407207f1b3`. Exact-head CI [48682602571](https://github.com/takatakca/pppmtl/actions/runs/48682602571) completed **SUCCESS 2/2**, covering Nitro build, TypeScript, lint/tests and PostgreSQL migration/tenant isolation/durable-order checks. This does not certify a later merged-documentation head.
- Direct `main...PR branch` comparison at `c3ae16f619436a7a34bd593b9f3c09ae863f4786`: **10 ahead / 55 behind**, merge base `84cb2f461e51fa232c97e0a03db181f88c236e1a`. Six branch-only paths are docs only: WORKLOG, TASK_QUEUE, AGENT_HANDOFF, PROJECT_STATUS and the two 10-Dec Po Poulet audit notes. No application source file is branch-only. PR API metadata remains stale/inconsistent: base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52`, 122 files, `mergeable=false`; keep PR draft until post-reconciliation direct compare, metadata and exact-head CI agree.
- The last observed fallback deployment [48827137037](https://github.com/takatakca/pppmtl/actions/runs/48827137037) was **SKIPPED** for prior main `7e919ef`. The workflow is a conditional fallback and does not establish native Coolify success or failure. No native Coolify deployment logs/status or served runtime SHA are accessible here. No deployment/restart was requested or performed.
- The documentation branch is advanced using a non-rewriting merge commit with current `main` as first parent and the existing PR history as second parent. Current main documents are retained intact; the two prior Po Poulet audit notes are preserved and this current dated note is added. No source files are changed.

## Read-only public proof

- [popoulet.ca](https://popoulet.ca/) still says “Notre nouveau site arrive bientôt”; its “Voir le menu et commander” CTA links to ON2GO.
- [ON2GO Po Poulet detail](https://on2go.ca/restaurants/po-poulet/) displays 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; **09:00–21:00 daily**; and “Pas encore sur les applis de livraison : passez au comptoir.” It labels prices as counter prices, taxes extra, notes delivery apps have different prices, and displays data date 10 December 2026 with an instruction to confirm hours/menu/orders with the restaurant.
- [ON2GO homepage](https://on2go.ca/) agrees on 09:00–21:00 for Saint-Léonard and tags Po Poulet as counter-only/pickup. Earlier indexed sources still show 09:00–23:00; prior third-party snapshots show 11:00–23:00. Actual operating hours are not owner-confirmed.
- No checkout, purchase, order, payment, refund or delivery test was performed. These checks prove page contents, not merchant operation or live transaction capability.

## Current source facts and owner gates

- Current `src/config/brands.ts` and `src/lib/brand/__tests__/brands.test.ts` define Po Poulet as **Saint-Léonard only**; the test asserts exactly `["st-leonard"]`. Earlier audit sentences claiming the current source/test included Hochelaga are historical and superseded.
- The source/test still assert Saint-Léonard hours **11:00–23:00**, conflicting with the current ON2GO 09:00–21:00 display. Matt must provide the exact true daily hours before any code/listing adjustment.
- Po Poulet DoorDash store `34494017` remains `live:false`; its code note describes the inactive former Hochelaga store, intended to become the Jean-Talon Po Poulet store. That note is not approval to activate it. Store `32501399` is in the separate Poulet Poulet config, not Po Poulet. `27982486` remains prohibited. Matt must confirm the exact approved Po Poulet merchant/store ID.

## Exact blocker register / next action

1. **CI:** re-check run 48827426745 for exact `main` SHA `c3ae16f619436a7a34bd593b9f3c09ae863f4786`; after branch reconciliation, check the new branch-head CI run, not the old green run.
2. **PR consistency:** fetch current refs, direct compare and PR metadata; only proceed while all branch-only paths remain documentation-only. Keep PR #45 draft until GitHub base/diff is coherent and the exact new head is green.
3. **Matt/owner:** confirm actual daily hours and exact DoorDash store ID for 5839 Jean-Talon E. No hours, listing, `live` flag or DoorDash activation changes before written confirmation.
4. **Operator:** provide sanitized read-only evidence for the actual service/host serving `popoulet.ca` and its ON2GO relationship: application/host mapping, served commit SHA, health/readiness and latest release status. No secrets, customer information, restart or deploy.
5. **Workspace administrator:** restore Google Drive. Current canonical main notes still state `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false` and “do not retry.” No Drive note was read, written or synchronized; no sync is claimed. After admin restoration, append this note to the existing Po Poulet record and verify read-back.
6. **Merchant E2E:** only a separately authorized sandbox check with no charge; no live/paid order.

No email sent. No purchase, order, payment, refund, listing edit, DoorDash activation, deployment, restart, DNS/secret change, or personal-data approval/sharing.


## 2026-12-11 11:40 HNE — concurrent main advance, branch/CI refresh

- Main has since advanced to `a0dad53df658beed7172a55d93e0982bbba91f54`; previous main `c3ae16f` exact CI [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) completed SUCCESS 2/2, with both application and PostgreSQL jobs green. Current main exact push CI [48827910957](https://github.com/takatakca/pppmtl/actions/runs/48827910957) is IN_PROGRESS.
- After the first documentation reconciliation, PR branch head `80c3d4d38555df6c46b45fc9a36b7dcf20b67199` had exact PR CI [48827827107](https://github.com/takatakca/pppmtl/actions/runs/48827827107) IN_PROGRESS. Direct compare to the newly advanced main `a0dad53df658beed7172a55d93e0982bbba91f54` was 11 ahead / 1 behind, merge base `c3ae16f`; the only changed paths remained the three Po Poulet audit notes. This new note records this second main reconciliation attempt, not a production action.
- The latest observed fallback deployment for main `c3ae16f` [48827692178](https://github.com/takatakca/pppmtl/actions/runs/48827692178) was SKIPPED; the native Coolify status remains unavailable. Wait for current main CI and inspect its follow-up workflow; do not interpret SKIPPED as proof of native deploy success/failure.
- Public read-only pages remain as recorded above: popoulet.ca coming soon → ON2GO; ON2GO shows 09:00–21:00 and counter-only, but confirms that hours/menu/order information must be checked with the restaurant. Matt confirmation remains open.
- This branch is now being advanced to the latest main with a new non-rewriting two-parent merge, keeping current main tree as first parent and the prior audit branch as second parent. PR remains draft; exact new-head CI still must finish green.



## 2026-12-11 11 h 46 HNE — Po Poulet — nouvelle vérification publique et sync main

- Main `e19357be5aa6b7ab688fc6dce7558862b6f5b95a`; CI exacte [48828479925](https://github.com/takatakca/pppmtl/actions/runs/48828479925) **SUCCESS 2/2**. Depuis le parent de la dernière réconciliation `a0dad53`, main a ajouté deux commits OOEUF de documentation seulement (WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE et note OOEUF); aucune source Po Poulet ni source applicative n'a changé.
- PR #45 head antérieur `32a171d09a0c9a4d3fdff39ec4d5298a871ff184`; CI exacte [48828060310](https://github.com/takatakca/pppmtl/actions/runs/48828060310) **SUCCESS 2/2**. Comparaison à main courant avant la sync : 12 ahead / 2 behind, merge-base `a0dad53`, avec trois chemins branch-only qui sont les notes d'audit Po Poulet seulement. La branche est avancée par merge non réécrit, main courant premier parent et ancien head PR second parent; les ajouts main OOEUF sont préservés. Refaire le diff, vérifier le nouveau CI exact et la métadonnée PR après ce merge.
- PR est restée OPEN / DRAFT / UNMERGED; avant cette sync `mergeable=false` en raison du retard de deux commits. L'API garde le base SHA obsolète `321c910e` et 129 changed files, non conforme au diff direct.
- Fallback de déploiement actuel [48828651467](https://github.com/takatakca/pppmtl/actions/runs/48828651467) est **SKIPPED** sur main `e19357be5aa6b7ab688fc6dce7558862b6f5b95a`. Cela ne prouve ni réussite ni échec du Coolify natif; aucun log/served SHA natif n'est visible. Aucun déploiement/restart/fallback activé.
- Lecture directe [popoulet.ca](https://popoulet.ca/) : “Notre nouveau site arrive bientôt”; CTA menu/commande vers ON2GO. [Fiche Po Poulet ON2GO](https://on2go.ca/restaurants/po-poulet/) ouverte aujourd'hui : 5839 Rue Jean-Talon E, H1S 1M4, **09:00–21:00**, comptoir seulement / pas encore sur applis livraison; prix comptoir, taxes en sus, prix d'app différents; avis de confirmer horaires/menu/commandes auprès du restaurant. [Accueil ON2GO](https://on2go.ca/) date ses données du 11 décembre et affiche aussi Saint-Léonard **09:00–21:00**, Po Poulet au comptoir seulement. Un ancien index de la fiche (crawl du mois dernier) expose 09:00–23:00; cette divergence d'index ne remplace pas la page directement ouverte, et Matt reste l'autorité pour confirmer l'horaire réel.
- Configuration courante de main : Po Poulet Saint-Léonard seulement; test vérifie `["st-leonard"]`. L'heure de source/test est toujours 11:00–23:00 et contredit l'affichage ON2GO actuel 09:00–21:00. DoorDash `34494017` demeure `live:false`, note d'ancien store Hochelaga à convertir; `32501399` est Poulet Poulet, `27982486` interdit. Pas d'édition avant confirmation écrite de Matt sur heures et store exact.
- Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; main indique réactivation par Workspace admin et aucune sync revendiquée. Pas de lecture, écriture ou sync Drive. Administrateur doit rendre le connecteur disponible; ensuite ajouter cette relève au document Po Poulet existant et vérifier read-back.
- Aucun achat, commande, paiement, remboursement, changement d'horaire/fiche, activation DoorDash, déploiement/restart, DNS/secret, approbation/partage de données personnelles ou email. Pas de courriel TERMINÉ.

**Actions exactes :** (1) rechecker le head après merge, le diff main...branche, base/diff PR et CI exacte; (2) Matt confirme par écrit horaire quotidien 5839 Jean-Talon E et store ID DoorDash autorisé; (3) opérateur fournit preuves expurgées et GET-only pour le host/service `popoulet.ca`, commit servi, health/readiness et dernier déploiement; (4) Workspace admin restaure Drive, puis synchroniser le document existant avec read-back; (5) toute E2E doit être sandbox sans débit et autorisée séparément. **NON FINALISÉ.**

