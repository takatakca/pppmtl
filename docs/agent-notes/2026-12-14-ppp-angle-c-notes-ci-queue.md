# PPP — successeur angle C : revalidation des notes/CI et file décisionnelle

Date : 14 décembre 2026 (America/Toronto)
Dépôt : [takatakca/pppmtl](https://github.com/takatakca/pppmtl)
Branche de revendication : `docs/ppp-angle-c-refill-20261214`
PR documentaire : [#101](https://github.com/takatakca/pppmtl/pull/101), OPEN / DRAFT / UNMERGED (CI exacte en attente de la tête finale).
Base exacte : `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` (main, 14 décembre 2026 08:39 HNE)
Statut : **NON FINALISÉ — audit documentaire / CI / queue; aucune certification de production.**

## Revendication et contrôle de chevauchement

Cette passe revendique **angle C — relecture indépendante des notes canoniques, CI par SHA, cohérence documentaire et priorités décisionnelles**. Elle n’est pas une seconde passe angle A et n’exécute pas les tests LIVE/catalogue/navigateur déjà documentés ailleurs.

- Angle A est déjà revendiqué sur [`docs/ppp-angle-a-slot-1-15-20261214`](https://github.com/takatakca/pppmtl/tree/docs/ppp-angle-a-slot-1-15-20261214), note [`2026-12-14-ppp-angle-a-notes-repo-pr-ci.md`](https://github.com/takatakca/pppmtl/blob/docs/ppp-angle-a-slot-1-15-20261214/docs/agent-notes/2026-12-14-ppp-angle-a-notes-repo-pr-ci.md). Cette branche est basée sur le même main `c7b0e57...`; compare main→branche : 4 commits ahead / 0 behind, seulement `WORKLOG.md` et la note angle A.
- Recherche GitHub des branches `angle-b` : aucune branche retournée. Recherche des branches `angle` : seule la branche angle A ci-dessus. Les 263 commentaires de l’issue #37 ont été inspectés; aucune revendication explicite angle B / slot 2/15 / angle C n’y apparaît. La recherche de texte « angle B » dans le code a renvoyé des faux positifs de CSS/composants et n’est pas utilisée comme preuve.
- Le rapport parallèle [issue #37, commentaire #7700871637](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7700871637) existe et couvre déjà la revalidation LIVE/catalogue/navigateur après 08:35 HNE. Son travail n’est ni repris ni relancé ici.
- Aucune note Drive n’a été trouvée par les recherches de la bibliothèque Files; l’état du connecteur Google Drive dans cette session est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Le commentaire parallèle #7700871637 rapporte néanmoins que son auteur a réussi une mise à jour + relecture du journal Drive dans son autre session. Ces deux constats sont contextuels et ne sont pas fusionnés en une affirmation globale. Aucune lecture/écriture/synchronisation Drive n’est revendiquée par cette passe.

## Cycles indépendants read-only (preuve et limites)

1. **Récupération identité/dépôt :** dépôt public `takatakca/pppmtl`, branche par défaut `main`, permissions de lecture/écriture GitHub disponibles.
2. **Relecture des notes canoniques :** `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`. Les premières entrées de WORKLOG/AGENT_HANDOFF/PROJECT_STATUS/TASK_QUEUE/DEPLOYMENT sont soit GoogleAds, soit OOEUF, soit des instantanés PPP plus anciens; le contexte PPP le plus récent était dispersé dans les PR/notes de continuité.
3. **Drive / bibliothèque :** deux recherches de la bibliothèque sur les notes PPP et la revendication angle B ont renvoyé zéro résultat. La recherche du répertoire de plugins indique Google Drive `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucun outil Drive disponible. État Drive non synchronisé ici.
4. **Contrôle des revendications :** branche angle A retrouvée; aucune branche angle B/angle C; scan des 263 commentaires #37 sans revendication explicite B/C. Le rapport parallèle #7700871637 est enregistré comme périmètre déjà couvert.
5. **Main / branche / protection :** ref relue deux fois; main exact `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`. API branche indique `protected=false`, `protection.enabled=false`, `required_status_checks.enforcement_level=off`; endpoint rulesets retourne `[]`. L’endpoint de détails de protection renvoie exactement : `403 Resource not accessible by integration`. La configuration requise ne peut donc pas être auditée au-delà des champs de branche/rulesets visibles.
6. **Delta main récent :** compare `3f86496e5b45fa9e58a41ec31c0eed409b904ea8...c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` = 1 commit ahead / 0 behind; uniquement `WORKLOG.md`, `docs/AGENT_HANDOFF.md` et ajout de la note GoogleAds `2026-12-14b-googleads-correction.md`. Aucun fichier PPP applicatif dans ce delta.
7. **CI main exacte :** run [49299355648](https://github.com/takatakca/pppmtl/actions/runs/49299355648), push sur SHA `c7b0e57...`, SUCCESS 2/2. Job `151687225488` quality/build/typecheck/lint/tests = SUCCESS; job `151687226141` PostgreSQL schema/tenant isolation = SUCCESS.
8. **Diagnostic déploiement exact :** run [49299355553](https://github.com/takatakca/pppmtl/actions/runs/49299355553), même SHA, SUCCESS. Le job ne lit que l’état booléen de l’activation fallback et la présence des secrets; ne publie aucune valeur secrète et n’exécute aucune requête HTTP ou action de déploiement.
9. **Inventaire des PRs :** PR #96 fusionnée normalement au commit `e3681d5881a2e3fa691f45988eda38ff341c79b9`; PR #97/#98/#99 et #95/#94/#92/#90/#91/#89/#88 restent ouvertes/brouillons selon l’inventaire courant. #45 Po Poulet et #84 Pi Pita sont d’autres marques et restent hors périmètre PPP.
10. **PR documentaire #97 :** head `4cfde15685c327f365f91ae3c73f652f74fadccc`; compare avec current main `c7b0e57...` = diverged, 109 commits ahead / 28 behind, merge base `97c65d2...`, huit chemins tous documentaires. Aucun workflow exact-head n’a été retourné pour push ou pull_request. **Ne pas merger cette branche telle quelle**; réconcilier ses documents contre main courant.
11. **PR #98 :** CI exacte sur head `a53ee34dbd60b6b57e9636aac2fa9d5261b90624`, run [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) SUCCESS 2/2. Le run LIVE associé [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) a échoué sur transport et navigateur hydraté. Le commentaire parallèle #7700871637 rapporte 12/48 cas LIVE, 7UP 12/12 et échecs des 36 cas liés aux trois articles périmés; mutation=0. Pas de nouveau run lancé ici.
12. **PR #99 :** head `2ae1a79133bc0a40bd88c870d261c52d6717f437`; run exact [49274744070](https://github.com/takatakca/pppmtl/actions/runs/49274744070), SUCCESS 2/2. PR toujours OPEN/DRAFT/UNMERGED et `mergeable=false`; revue humaine encore nécessaire.
13. **Issue / queue :** issue [#37](https://github.com/takatakca/pppmtl/issues/37) reste OPEN; 263 commentaires. Dernier rapport connu #7700871637: NO-GO LIVE, main alors `3f86496...`, runtime public précédent `ae555f102112fd0a69e0fa07660c889e158552e5`, écart annoncé 47 commits incluant des changements applicatifs; preuve historique horodatée 08:41 HNE, pas une nouvelle sonde de cette passe. Le main actuel n’a qu’un delta documentaire depuis ce SHA, mais le runtime n’est pas re-sondé.
14. **Workflows / dépendances / releases :** `.github/workflows/ci.yml` utilise `bun install --frozen-lockfile`, build Nitro, TS, lint, Vitest, tests logique mobile, et PostgreSQL 16 éphémère avec migrations 0001–0004 / rôle limité. Ce PostgreSQL est CI, non production. `deploy-coolify.yml` ne déclenche le fallback que si `PPPMTL_DEPLOY_VIA_ACTIONS == 'true'` avec deux secrets requis et vérification SHA; le commentaire du workflow interdit de combiner le fallback et l’application GitHub native Coolify. Le diagnostic #100 est un contrôle en lecture seule. `package.json` + `bun.lock` présents; dépendances/runtime en place mais pas d’audit CVE complet exécuté ici. API Releases = `[]`; Git matching-refs/tags = `[]`.
15. **Fraîche relecture finale :** relecture du ref `main` après les contrôles ci-dessus a confirmé de nouveau `c7b0e57...`, `protected=false`, CI main 49299355648 SUCCESS 2/2 et diagnostic 49299355553 SUCCESS sur ce même SHA.

## État consolidé — vérifié vs non vérifié

### Vérifié dans cette passe
- Main courant `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`; CI 2/2 verte et diagnostic configuration 1/1 vert.
- Dernier delta main comparé : documentation uniquement; aucune modification PPP application dans ce commit.
- Main sans protection effective visible et rulesets vides; détail branch protection partiellement inaccessible (403 cité ci-dessus).
- PR #97 diverge et n’a pas de CI exacte retournée; PR #98 build/tests verts mais audit LIVE en échec; PR #99 CI exacte verte mais PR reste brouillon/non mergeable.
- Aucun angle B/slot 2/15 explicite dans les branches GitHub ni dans l’issue #37; angle A existe sur sa propre branche; aucun angle C préexistant sur GitHub.
- Aucune release/tags trouvés dans les API interrogées.

### Non vérifié par cette passe (ne pas extrapoler)
- SHA/runtime actuel servi par `pppmtl.com` et `www.pppmtl.com`, publication Coolify native, image/container digest, événements/logs Coolify, readiness et rollback. Pas de session/console native disponible; aucune requête à la production effectuée ici. Aucun 503 Coolify observé dans cette passe.
- Six attestations opérationnelles de production, toujours annoncées **0/6** par le dernier rapport parallèle : PostgreSQL/RLS/backup-restore réel; commande/paiement Clover durables; webhook HMAC/rejeu/idempotence; refund autorisé et réconcilié; impression cuisine exactly-once/recovery; preuve préexistante SMTP accepted→delivered.
- Parité de catalogue et parcours hydratés LIVE après un déploiement; ne pas reprendre les tests du rapport parallèle sans nouvelle version approuvée.
- Protection complète de branche requise (endpoint 403); statut Drive global (seule la connexion de cette session est désactivée); tags/releases au-delà des endpoints vides accessibles.
- Décision de Matt sur SHA de release/rollback, arbitrages métier ou texte marketing. Aucune décision n’est inférée de cette vérification.

## File décisionnelle suivante — sans action implicite

1. **Opérateur hébergement/Coolify (lecture seule)** : fournir une capture expurgée horodatée de la ressource `r13hz1mmbi4eeoc6ssxbvxnv`: mapping domaine↔application↔branche, mode d’intégration natif, révision SHA, image digest/container, readiness, dernier Deployment/Events/Logs et rollback disponible. Aucun secret, aucune donnée client, aucun restart/deploy/config change. Ne pas activer le fallback tant que l’état natif n’est pas établi.
2. **Matt / propriétaire** : décider expressément quel SHA doit être candidat de release et valider le plan de rollback avant toute publication; confirmer les claims marketing en attente dans la revue [#96](https://github.com/takatakca/pppmtl/pull/96) si toujours pertinents. Aucune approbation supposée.
3. **Après décision et une seule publication autorisée** : relancer les probes read-only exact SHA sur apex/www, ensuite catalogue attendu 173/173 sans entrée mobile périmée, puis scénarios navigateur hydratés 48/48. Ne pas lancer avant le contrôle du chemin de déploiement afin d’éviter double déploiement.
4. **Opérateur données/commerce** : déposer les six preuves préexistantes expurgées listées ci-dessus. Si une preuve n’existe pas, garder le gate ouvert; aucune commande/refund/print/send créée pour le test.
5. **PR #97** : réconcilier les huit fichiers docs contre main `c7b0e57...` en préservant l’historique; lancer CI exacte sur la tête réconciliée avant demande de revue. Ne pas merger #97 actuel.
6. **PR #98/#99 et autres drafts** : #98 reste bloquée par la preuve LIVE en échec; #99 conserve son état Draft/non mergeable malgré CI verte. Ne pas merger les PR #95/#94/#92/#90/#91/#89/#88 sans revue propre de leurs têtes exactes et décision de propriétaire.
7. **Administrateur GitHub** : activer protection de `main` et required checks; les métadonnées visibles indiquent `protected=false`, rulesets `[]`, endpoint de protection inaccessible en 403.
8. **Workspace admin** : restaurer l’accès Drive si le journal doit être synchronisé depuis cette session; ensuite seulement faire une copie et un read-back. Ce rapport GitHub ne prétend pas être synchronisé vers Drive.

## Non-actions

Aucune modification du code applicatif/main; aucun merge, déploiement, redémarrage, suppression, réglage Coolify, DNS ou secret; aucune action Clover/marchande, commande, achat, paiement, remboursement ou impression; aucun email, reset, déconnexion ou logout. `docs/DECISIONS.md` reste intact, faute de nouvelle décision propriétaire.

**Verdict : NON FINALISÉ.** Cette note est la revendication angle C et le handoff documentaire correspondant, pas une autorisation de release ni une preuve de production LIVE.
