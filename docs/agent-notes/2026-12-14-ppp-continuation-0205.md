# PPP Pizzeria — reprise du 14 décembre 2026, 02 h 05 HNE

**Verdict : PPP NON FINALISÉ à 100 %.** Cette relève sépare strictement les preuves de code/CI/recette des preuves d’exploitation en production. Aucun ordre réel, paiement, remboursement, écriture marchande, email, partage de données personnelles, reset, changement secret/DNS, déploiement ou redémarrage n'a été effectué.

## Références exactes

- Dépôt : `takatakca/pppmtl`.
- `main` au début de ce checkpoint : `6e57d7bc9731f784998944eaf94e1c7755927d3f`. L'API de branche retourne `protected=false`.
- CI de la tête `6e57d7bc9731f784998944eaf94e1c7755927d3f` : [49231981981](https://github.com/takatakca/pppmtl/actions/runs/49231981981), **QUEUED/PENDING** lors de la relève; les poussées documentaires intermédiaires sont annulées. La dernière CI antérieure, sur `825f71d220dd160d74e530db3515e0976e5a1be1`, [49215634464](https://github.com/takatakca/pppmtl/actions/runs/49215634464), était **SUCCESS 2/2**.
- Déploiement fallback le plus récent observé pour `6e57d7bc9731f784998944eaf94e1c7755927d3f` : [49231987515](https://github.com/takatakca/pppmtl/actions/runs/49231987515), **SKIPPED**. Aucun log natif Coolify / revision / image / container n'est accessible ici; aucun déploiement n'est affirmé.
- Le compare public runtime `ae555f102112fd0a69e0fa07660c889e158552e5` → `main` `6e57d7bc9731f784998944eaf94e1c7755927d3f` retourne 9 commits / 0 behind, six chemins modifiés, tous documentation/worklog : `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, note historique OOEUF. Aucun fichier applicatif n'est différent; cela ne remplace pas une preuve du SHA Git exact dans le runtime.

## Sonde publique, GET-only

- [P0, run 48892512200, tentative 39, job 151456641111](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/39) : **10/10 GET HTTP 200** sur `pppmtl.com` et `www.pppmtl.com` pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf`. Les deux health checks annoncent `status=ok` et le même SHA servi `ae555f102112fd0a69e0fa07660c889e158552e5`.
- La tentative 39 attendait alors `825f71d...`; le contrôle strict a échoué sur les deux comparaisons SHA (`MAIN_RELEASE_MATCHES_BOTH=False`, deux erreurs SHA uniquement). Sur la tête maintenant `6e57d7bc9731f784998944eaf94e1c7755927d3f`, la preuve exacte n'est pas encore établie. La tentative 40 du même workflow est en file d'attente; une deuxième sonde catalogue indépendante [49210563517, tentative 4](https://github.com/takatakca/pppmtl/actions/runs/49210563517) est également en file d'attente. Lire leurs journaux avant toute nouvelle conclusion. Ces deux workflows sont anonymes GET-only; aucune mutation n'est effectuée.
- Le lecteur web a crawlé aujourd'hui la page [menu](https://pppmtl.com/menu) : 17 catégories, 174 produits et **service traiteur NOEL à 434,88 $ avec CTA « Add »** (section Family Combos). C'est un défaut public confirmé; la correction catalogue de #92 n'est pas publiée.
- La page [Saint-Léonard](https://pppmtl.com/locations/saint-leonard) indique l'établissement « In operation », 5839 Rue Jean-Talon E, (450) 999-4999, tous les jours 11 h–23 h, mais affiche « Online ordering unavailable here » et seulement un lien Uber Eats.
- [Rewards](https://pppmtl.com/rewards) indique que les points ne sont pas encore accumulés/suivis et que l'inscription n'est pas disponible.
- La page /franchise crawled il y a deux jours gardait les anciennes promesses; dans le source #94, les six piliers EN/FR/ES sont corrigés, mais la meta description SEO mentionne encore « loyal customer base » / « digital-first ordering ecosystem ». L'acceptation navigateur #96 ne teste pas cette meta; revue éditoriale requise avant publication.

## PRs PPP et recette intégrée

Les PR #92/#94/#95/#96 restent **OPEN / DRAFT / UNMERGED**. Elles ne sont pas fusionnées ni rebasées dans ce checkpoint; leur base commune pour #94/#95/#96 reste `825f71d...`, et #92 part de `7cc84e2...`. Par rapport au `main` actuel `6e57d7bc9731f784998944eaf94e1c7755927d3f`, les comparaisons GitHub sont divergentes et les PR sont signalées non mergeables jusqu'à resynchronisation/revue :

- [#92 — catalogue #88 + localisation #91](https://github.com/takatakca/pppmtl/pull/92), head `d236f298f691ce986f8f2bf4c040c4fe3758ec3f`, compare actuel : 2 ahead / 15 behind; CI exact [49219531555](https://github.com/takatakca/pppmtl/actions/runs/49219531555) SUCCESS.
- [#94 — texte de franchise EN/FR/ES](https://github.com/takatakca/pppmtl/pull/94), head `94112163a50a9ba8d7cfc2bb3482e79499904e90`, 3 ahead / 9 behind; CI exact [49223740597](https://github.com/takatakca/pppmtl/actions/runs/49223740597) SUCCESS.
- [#95 — garde panier/checkout contre mismatch de succursale](https://github.com/takatakca/pppmtl/pull/95), head `b76706bd78175cf2471300dc2b602951c571a2dc`, 2 ahead / 9 behind; CI exact [49225774287](https://github.com/takatakca/pppmtl/actions/runs/49225774287) SUCCESS 2/2.
- [#96 — recette isolée intégrant les blobs source/tests exacts de #92 + #95 + #94](https://github.com/takatakca/pppmtl/pull/96), head `ea70c713590f7f8ca24171998c557a10c9cc560c`, parent unique historique `825f71d...`, compare actuel 1 ahead / 9 behind. Aucun chevauchement parmi les 18 blobs source/test sélectionnés (13 de #92, 4 de #95, 1 de #94). PR #96 comprend 25 fichiers au total (source, tests, workflow, notes) et reste Draft/non fusionnée.
- CI standard exacte #96 [49231250124](https://github.com/takatakca/pppmtl/actions/runs/49231250124) : **SUCCESS 2/2**; TS, lint, tests, build Nitro et test PostgreSQL éphémère. Les tests DB/validateur s'exécutent sur base CI jetable, pas sur la base de production.
- Recette navigateur #96 [49231250261, job 151455488911](https://github.com/takatakca/pppmtl/actions/runs/49231250261) : **SUCCESS**, journal intégral lu, `BROWSER_QA_PASS=72/72`; 24 scénarios articles, 36 localisation, 6 panier/checkout, 6 franchise, EN/FR/ES, desktop/mobile; `HERO_LABEL_CHECKS=108 HERO_LABEL_GAPS=0`. La préparation/l'exécution se fait sur le candidat local `127.0.0.1:4173`, namespace réseau loopback-only, navigateur limité aux lectures, requêtes externes bloquées. Le panier utilisé est synthétique/local; les lignes périmées sont retirées et une ligne valide conservée; `mutation=0` sur les contrôles checkout. Aucun formulaire de commande n'est soumis, aucun paiement/commande n'est déclenché, aucun réseau marchand n'est joint. **Ces tests ne sont pas des preuves LIVE ou métier.**
- #96 n'est pas mergeable par rapport à la tête courante, car la base a avancé de neuf commits documentaires. Ne pas rebase/merge/publier automatiquement; synchronisation et review exactes nécessaires après décision du propriétaire.

## Production : six preuves toujours absentes (0/6)

1. **PostgreSQL production** : registre migrations, RLS/roles least-privilege (`ppp_app`), sauvegarde et restauration vérifiée sur l'environnement réel.
2. **Clover** : commande durable, Hosted Checkout, événement de paiement autoritatif et rapprochement.
3. **Webhook** : HMAC vérifié en production, idempotence/rejeu durable et reprise après redémarrage.
4. **Refund** : preuve préexistante d'un remboursement autorisé ou test sandbox distinctement approuvé; aucun remboursement exécuté.
5. **Cuisine** : impression physique exactly-once, outbox/worker/scheduler et recovery après panne.
6. **SMTP** : preuve expurgée d'un reçu déjà délivré ou sink sandbox non délivrant; aucun email envoyé.

## Actions externes exactes

- **Opérateur Coolify / hébergement**, ressource `r13hz1mmbi4eeoc6ssxbvxnv` : remettre un relevé strictement read-only, horodaté et expurgé : release/image/container actif, readiness, events/deployment logs et rollback connu; migrations DB/RLS/role `ppp_app`; date de dernière sauvegarde et résultat du dernier restore-test; outbox/worker/scheduler; présence/état webhook sans valeur de secret; file imprimante/état de dispatch; présence/état SMTP et traces existantes sans contenu client. Ne pas envoyer de secret, cookie, identifiant client ou donnée personnelle; aucun restart/deploy/config write.
- **Matt / propriétaire PPP** : confirmer par écrit Poutine Steak master 7,56 $ vs Clover 9,00 $; cheesecake entier 60,00 $ vs Clover 66,58 $; approuver les photos Pizza Tacos, Combo #5, Combo #7 et Cheesecake Fraise; confirmer heures et canaux/store IDs par succursale; examiner le SHA candidat avant toute autorisation de publication. Les changements catalogue/marchands restent gelés sans confirmation.
- **Administrateur Workspace** : Google Drive répond toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Réactiver/autoriser le connecteur; seulement après cela copier cette note dans le journal PPP existant et relire la copie. **Aucune lecture, écriture ou synchronisation Drive n'est revendiquée.**
- **Administrateur GitHub** : `main` retourne `protected=false`; activer les règles de branche et exiger les checks avant toute fusion. L'endpoint détaillé de protection retourne 403 à cette intégration; aucun changement de règles n'a été fait.

## Garde-fous maintenus

Pas de merge, rebase, force-push, deploy, restart, fallback activation, DNS, secret, merchant write, test d'achat, commande, paiement, refund, client PII, email, reset ou disconnect. Les changements de notes de cette reprise restent sur une branche doc dédiée et une PR Draft; `main` et les branches source #92/#94/#95/#96 restent inchangées.


---

## Revalidation delta — 14 décembre 2026, 02 h 07 HNE

Cette section remplace les statuts « en file » du checkpoint initial ci-dessus.

- Main a avancé de 6e57d7b à 97c65d2. Le compare runtime ae555f102112fd0a69e0fa07660c889e158552e5 → ce HEAD est 20 commits ahead / 0 behind, avec seulement sept chemins documentaires (worklog, handoff, deployment, status, queue, audit OOEUF et note Google Ads). Aucun fichier applicatif n'est différent; le SHA complet du runtime reste différent de main.
- Main HEAD 97c65d2 a sa CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) **IN_PROGRESS** au relevé; son fallback [49232518663](https://github.com/takatakca/pppmtl/actions/runs/49232518663) **SKIPPED**. Branch API: protected=false.
- P0 [48892512200, tentative 40, job 151458057883](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/40) a résolu 78c65b10da3f31c2ccc5ab2888d1415f95bd284c comme SHA expected (main a avancé à 97c65d2 juste après). Il a refait 10/10 GET 200; apex et www servent le même SHA ae555f102112fd0a69e0fa07660c889e158552e5; la validation stricte échoue uniquement sur les deux comparaisons SHA. Pas de déploiement.
- Probe catalogue [49210563517, tentative 4, job 151457857611](https://github.com/takatakca/pppmtl/actions/runs/49210563517/attempts/4) : 10 tests locaux du validateur SUCCESS; GET anonymes sur healthz, API Clover et API mobile. Résultat par domaine : Clover 195 items / 18 catégories / 226 groupes; attendu 173; catalogue mobile 174 produits / 17 catégories; parité 173/174. service-traiteur-noel est absent de Clover mais offert par le mobile sur apex et www. clean-water et cheesecake-chocolat-chips sont absents des deux offres; 7up présent des deux côtés. La sonde échoue uniquement sur l'offre mobile inattendue Noël, sur les deux hôtes. Les liens profonds vérifiés par ce script sont HTML-only; le navigateur hydrated est couvert par #96.
- PR #96 garde ses résultats de candidat : CI 49231250124 SUCCESS 2/2; recette locale [49231250261](https://github.com/takatakca/pppmtl/actions/runs/49231250261) SUCCESS, BROWSER_QA_PASS=72/72, HERO_LABEL_CHECKS=108 / HERO_LABEL_GAPS=0; aucun checkout soumis, panier synthétique, mutation=0. Toutefois #92/#94/#95/#96 restent OPEN/DRAFT/UNMERGED et divergentes de main; comparer head→main requiert synchronisation/review, pas de fusion automatique.
- Google Drive a été vérifié le 14 décembre : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Aucune lecture/écriture/synchronisation Drive.

Le dossier opérationnel reste 0/6. Les actions attendues restent inchangées : opérateur Coolify fournit le snapshot strictement read-only expurgé; Matt confirme tarifs, photos, horaires, canaux et autorise explicitement une révision exacte; administrateur Workspace réactive Drive; administrateur GitHub active la protection de main et les checks. Aucun email/achat/commande/paiement/refund/PII, mutation de production, secret, DNS, déploiement ou redémarrage n'a été effectué.


## Publication des notes — PR #97

Cette relève documentaire est publiée en [PR #97](https://github.com/takatakca/pppmtl/pull/97), OPEN / DRAFT / UNMERGED, base 97c65d2e821c1a2b92012da0aa7b48d7afa78c63. GitHub indique mergeable=false; le compare base→head est 12 ahead / 2 behind et les six fichiers du diff sont uniquement documentaires; ne pas fusionner. La PR contient uniquement les notes/handoff/status/queue/deployment/worklog, pas de source applicative. La base main a deux commits documentaires de plus que la branche de départ.

## Dernier read-back — 14 décembre 2026, 02 h 08 HNE

- Main demeure 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) terminée **SUCCESS 2/2**. Les deux jobs typecheck/lint/tests/build et PostgreSQL schema/tenant isolation ont réussi. Fallback Coolify [49232518663](https://github.com/takatakca/pppmtl/actions/runs/49232518663) **SKIPPED**.
- Comparaisons de PR contre main 97c65d2 : #92 2 ahead / 17 behind; #94 3 ahead / 11 behind; #95 2 ahead / 11 behind; #96 1 ahead / 11 behind. Toutes sont diverged; aucune n'a été fusionnée/rebasée.
- La PR de notes #97 reste OPEN / DRAFT / UNMERGED / mergeable=false; compare 12 ahead / 2 behind, six fichiers uniquement documentaires; checks PR spécifiques non encore publiés dans l'API de checks. Ne pas fusionner automatiquement.
- Le read-back intégral ciblé de la note, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT et WORKLOG confirme le statut, SHA, preuves, blockers, Google Drive disabled et lien PR #97.

Ce read-back clôt la passe documentaire seulement; il ne certifie pas le runtime, les opérations privées ou le 100 % métier.


## Probe P0 final — 14 décembre 2026, 02 h 11 HNE

- [Run 48892512200, tentative 41, job 151461320332](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/41) a résolu exactement le main actuel 97c65d2e821c1a2b92012da0aa7b48d7afa78c63 (lecture de la ref pendant le job).
- 10/10 requêtes anonymes GET ont répondu HTTP 200 sur apex et www pour /healthz, /orders, /support/order, /locations/saint-leonard et /marques/ooeuf. /healthz annonce status_ok=true, sha_valid=true, mais les deux hôtes servent ae555f102112fd0a69e0fa07660c889e158552e5, pas 97c65d2e821c1a2b92012da0aa7b48d7afa78c63.
- APEX_WWW_SHA_MATCH=True; MAIN_RELEASE_MATCHES_BOTH=False; PROBE_VALID=False failures=2. Les deux seules erreurs sont pppmtl.com_sha_does_not_match_expected_main et www.pppmtl.com_sha_does_not_match_expected_main. Le workflow indique explicitement qu'aucun déploiement n'a été effectué.
- Le compare final ae555f→97c65d2 reste 20 commits ahead/0 behind et sept chemins documentation seulement, zéro fichier applicatif différent. La parité de code applicatif est donc observée, mais pas le SHA Git exact de la release. Pas de certificat de version LIVE exacte.

Le test local candidat #96 inclut également catalog-copy.test.ts (4 tests SUCCESS dans job 151455488955). Il vérifie que le snapshot marque service-traiteur-noel available=false, que mobileCatalog() filtre les items non disponibles et que catalog.items n'inclut pas cette offre. Cette preuve unitaire de correction locale ne contredit pas le probe public : l'API LIVE expose encore l'offre jusqu'à publication autorisée et nouvelle mesure.


---

## Nouvelle continuité #96 synchronisée — 14 décembre 2026, 02 h 24 HNE

### Candidate #96 exact-head actuel

- Main reste `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`, CI exacte [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2; dernier fallback observé [49234797226](https://github.com/takatakca/pppmtl/actions/runs/49234797226) SKIPPED. Main `protected=false`.
- PR [#96](https://github.com/takatakca/pppmtl/pull/96) est maintenant OPEN / DRAFT / UNMERGED / mergeable=true. Nouvelle tête exacte `9b93a2a91e051cff6f44335ff7c929648665abeb`, premier parent main `97c65d2...`, second parent branche candidate précédente `611092b...`. Le compare current main → #96 est **6 ahead / 0 behind**, sans commits main-only. Réconciliation faite par merge commit à deux parents, en conservant les blobs fonctionnels du candidat; aucun rebase destructif.
- CI exacte du nouveau HEAD [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2. Job PostgreSQL 16.16 éphémère [151463624100](https://github.com/takatakca/pppmtl/actions/runs/49233774173) : schéma, isolation, durable-order/dispatch 34 tests PASS. Job typecheck/lint/tests/build [151463624351](https://github.com/takatakca/pppmtl/actions/runs/49233774173) : 46 fichiers test PASS / 4 SKIPPED; 351 tests PASS / 34 SKIPPED; build Nitro, TypeScript et lint réussis.
- QA navigateur exacte [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239), job [151463624005](https://github.com/takatakca/pppmtl/actions/runs/49233774239/job/151463624005), SUCCESS. Journaux : CANDIDATE_SHA = LOCAL_CANDIDATE_SHA = `9b93a2a...`, `isolated_network=loopback_only`, `BROWSER_QA_PASS=72/72`, `HERO_LABEL_CHECKS=108 HERO_LABEL_GAPS=0`. 24 articles, 36 sélections de succursale, 6 paniers/checkout, 6 franchise, EN/FR/ES et desktop/mobile. Six checkout locaux déclarent `mutation=0`; pas de soumission, endpoint marchand, commande, paiement, remboursement ou email.
- P0 public sur le PR/candidat [49233774184](https://github.com/takatakca/pppmtl/actions/runs/49233774184) **SKIPPED**; la synchronisation candidate n'est donc pas une preuve LIVE.
- PR #96 commentaire de revue [7691295056](https://github.com/takatakca/pppmtl/pull/96#issuecomment-7691295056) : la méta-description SEO franchise garde « loyal customer base » et « digital-first ordering ecosystem », alors que le contenu visible explique la disponibilité par succursale et les limites fidélité/compte. La QA actuelle ne teste pas `meta[name=description]` ni `og:description`. Revue éditoriale du propriétaire + assertion SSR/browser requises avant de sortir Draft; aucune réécriture marketing non autorisée.

### LIVE / catalogue inchangés

- P0 [48892512200 tentative 41](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/41), attendu main exact `97c65d2...`: 10/10 GET HTTP 200, apex et www servent `ae555f102112fd0a69e0fa07660c889e158552e5`; les 2 échecs sont uniquement les égalités SHA. Compare runtime → main : 20 commits / 7 chemins documentaires, aucun delta applicatif, mais le SHA runtime exact n'est pas main.
- Sonde catalogue [49210563517 attempt 4](https://github.com/takatakca/pppmtl/actions/runs/49210563517/attempts/4) : Clover 195 items, attendu 173; mobile 174; l'offre `service-traiteur-noel` reste inattendue côté mobile sur apex et www, absente du catalogue Clover vendable. Parité 173/174. La correction existe dans le candidat et est couverte par tests locaux, mais aucun nouveau P0 LIVE n'a validé la correction.
- 6 portes de preuve opérationnelle production restent 0/6 (PostgreSQL/RLS/backup-restore; Clover commande/paiement durable; webhook HMAC/replay; refund autorisé; impression exactly-once/recovery; SMTP reçu déjà délivré). Tests PostgreSQL CI = environnement éphémère, non preuve production.
- Google Drive est toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture/synchronisation. Workspace admin doit réactiver le connecteur puis une copie/lecture de retour peut être faite.
- Aucun snapshot opérateur Coolify read-only n'a été reçu; pour la ressource `r13hz1mmbi4eeoc6ssxbvxnv`, demander revision/image/digest/conteneur/readiness/events/rollback; DB migration/RLS/ppp_app et backup/restore; outbox/worker; webhook sans secrets; queue imprimante et traces SMTP préexistantes, expurgées. Matt doit approuver prix, photos, heures/canaux et toute release SHA. GitHub admin doit protéger main/required checks.

Aucun merge, déploiement, restart, reset, email, achat, commande, paiement, refund, impression en production, secret, DNS, écriture marchande ou partage PII n'a été effectué.


---

## FLEET PASS — 14 décembre 2026, 02:25 EST (preuves revalidées jusqu'à 02:45 EST)

### 1. Read-back initial GitHub + Drive

- Main exact `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- PR #96 OPEN/DRAFT/UNMERGED, head exact `9b93a2a91e051cff6f44335ff7c929648665abeb`, compare current main→head 6 ahead / 0 behind; compare lists 23 changed paths. PR REST still reports `changed_files=29` and base snapshot `825f71d220dd160d74e530db3515e0976e5a1be1`; the six extra paths relative to that stored base are documentation only: WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE and the OOEUF audit note. Resolve/refresh this diff for owner review; don't assume 29 are all app files or ignore the six doc paths.
- PR #96 formal review list is empty. Main branch object reports `protected=false`; rulesets endpoint returned []; detailed protection endpoint 403 to this integration. GitHub admin review/protection remains required.
- PR #97 (this documentation branch) OPEN/DRAFT/UNMERGED, head `3959cf46ec67e45b39038fd24bda7498f17d4107`; current main→PR97 compare 37 ahead / 0 behind, six files, all documentation; CI [49237642446](https://github.com/takatakca/pppmtl/actions/runs/49237642446) SUCCESS 2/2; its P0 run [49237642353](https://github.com/takatakca/pppmtl/actions/runs/49237642353) SKIPPED. PR97 review list empty.
- Google Drive PPP continuation document was successfully read in this session (89 paragraphs) and was previously updated with the 02:42 QA addendum. This corrects the stale note in this PR that claimed Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; that state is not current for this session. This fleet pass appends the new evidence below to the same Drive document. No inntime.ca access or change.

### 2. PR #96 exact-head and CI recheck

- Exact candidate: `9b93a2a91e051cff6f44335ff7c929648665abeb`; PR #96 remains OPEN/DRAFT/UNMERGED. No approval/review has been submitted.
- Exact CI [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173): SUCCESS 2/2; quality job 151463624351 (Nitro build, TypeScript, lint; 46 files PASS / 4 SKIPPED; 351 tests PASS / 34 SKIPPED; lint 0 errors / 21 warnings); PostgreSQL job 151463624100 (PostgreSQL 16.16 disposable DB, migrations 0001–0004, readiness 7/7, DB tests 34/34).
- Exact local browser QA [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239), job 151463624005: SUCCESS; exact SHA verified twice, loopback-only; 72/72, 108 hero-label checks / 0 gaps, EN/FR/ES desktop/mobile, synthetic cart, zero mutation attempts, external requests blocked.
- Candidate P0 [49233774184](https://github.com/takatakca/pppmtl/actions/runs/49233774184) SKIPPED. These local tests do not certify production.

### 3. Public strict P0 endpoints — attempt 42

Latest exact log inspected: [run 48892512200, attempt 42](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/42), job 151476985251, 2026-12-14 07:45:15 UTC / 02:45:15 EST. The run was on dedicated branch `audit/ppp-p0-strict-parity-main-20261211`; expected SHA was read dynamically from current public main.

All 10 anonymous GETs returned HTTP 200:

| Path | apex | www |
|---|---:|---:|
| `/healthz` | 200 | 200 |
| `/orders` | 200 | 200 |
| `/support/order` | 200 | 200 |
| `/locations/saint-leonard` | 200 | 200 |
| `/marques/ooeuf` | 200 | 200 |

Additional log markers: `HEALTH status_ok=True sha_valid=True`; orders HTML marker true and old opening notice false; support route marker true and initial checkbox true; Saint-Léonard raw SSR has no inactive 33598081 or NDG 28040070 markers; OOEUF/Big Matt/Clover CTA all true; `APEX_WWW_SHA_MATCH=True`.

**Only two strict failures:** both hosts serve `ae555f102112fd0a69e0fa07660c889e158552e5`, while expected current main is `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`. Thus `MAIN_RELEASE_MATCHES_BOTH=False`, `PROBE_VALID=False failures=2`. Runner explicitly states no deployment occurred. Runtime→main compare remains 20 commits ahead / 0 behind, seven documentation-only paths, no app-source differences; exact Git SHA nevertheless does not match.

The P0 workflow on main uses:
- `pull_request` to main only when `github.head_ref == audit/ppp-p0-strict-parity-main-20261211`;
- `workflow_dispatch` only when `github.ref == refs/heads/main`;
- the proof script resolves current `refs/heads/main` dynamically and tests that SHA on public production.
Therefore PR #96 and PR #97 P0 jobs are skipped. Merely adding #96 to the current branch allowlist would still test the public site's current main SHA, not the PR candidate SHA. A true pre-merge candidate public proof requires an owner-approved non-production preview target and a separate GET-only proof that expects the PR head SHA. Do not point a candidate-SHA test at production before deployment. No workflow change or dispatch was made.

### 4. Public catalogue parity blocker

Latest previous public GET-only catalogue run [49210563517 attempt 4](https://github.com/takatakca/pppmtl/actions/runs/49210563517/attempts/4), job 151457857611:
- Clover: 195 raw items, 18 categories, 226 groups; 173 expected sellable mapped slots.
- Mobile catalog: 174 offers / 17 categories.
- Parity 173/174 on apex and www.
- `service-traiteur-noel` is absent from Clover's sellable public menu but still offered by mobile on both hosts. clean-water and cheesecake-chocolat-chips absent both; 7up present both.
- 10 local validator tests passed; public parity probe failed only on the unexpected mobile Noël offer.
Candidate unit tests filter unavailable catalogue items, but this local correction is not a live fix. Owner must choose: remove mobile-only Noël offer until a valid Clover sellable mapping exists, or approve a properly categorized/configured Clover product and revalidate. No catalogue/Clover change was made.

### 5. Exact owner approval package — ready for decision, not sent

**Release candidate:** PR #96, SHA `9b93a2a91e051cff6f44335ff7c929648665abeb`; CI 49233774173 PASS 2/2; local browser QA 49233774239 PASS 72/72. Candidate is still DRAFT; no formal reviews. Public production P0 attempt 42 has 10/10 GET200 but fails exact release SHA (runtime ae555f vs main 97c65d2). Production operations remain 0/6.

**Decisions requested from PPP owner (separate approvals; no implied authorization):**
1. **Candidate/review:** approve PR #96 for formal review and confirm the 23 current-main candidate paths; resolve the six documentation-only PR REST diff paths and stale base metadata. No merge implied.
2. **Pre-merge candidate proof:** approve a non-production preview hostname/resource for exact-SHA anonymous GET-only proof of PR #96. The existing production P0 script checks current main, not PR head; do not weaken its SHA contract or run candidate SHA against production. If no preview exists, keep HOLD.
3. **Franchise SEO copy:** approve or reject the current meta description: “a proven multi-location kitchen system, loyal customer base and digital-first ordering ecosystem.” The claims “loyal customer base” and “digital-first ordering ecosystem” are not substantiated by the current availability/loyalty QA. If rejected, owner must approve a factual replacement before code is changed; add SSR/browser assertions for `meta[name=description]` and `og:description`.
4. **Noël catalogue:** choose one: (A) keep `service-traiteur-noel` unavailable on mobile until Clover has a sellable category mapping; (B) owner approves the exact Clover item/category/price/modifiers and availability, then a fresh public 173/174 parity check must pass. No product/price change without approval.
5. **Commercial facts:** confirm per-location ordering modes, hours, delivery links/store IDs and the approved pizza/combos/catalogue/prices; no assumptions or automatic edits.
6. **Release authorization:** after candidate review, pre-merge proof, catalogue arbitration and owner acceptance, separately authorize the exact main SHA and production deployment window. Require operator-supplied read-only active Coolify revision/image digest/container/readiness/events and known rollback before any deployment. Merge approval and deployment approval are distinct.

**GitHub admin:** main currently reports `protected=false`; rulesets returned []; branch-protection details 403 to integration. Admin must verify and establish required checks / protected main before any merge. No branch-protection change was made.

### 6. Production proof checklist — 0/6, all require pre-existing evidence or authorized read-only operator output

1. **PostgreSQL / RLS / backup-restore:** version/instance and migration ledger with checksums; app role `ppp_app` flags (`rolsuper`, `rolbypassrls`), membership and least privilege; table `relrowsecurity` + `relforcerowsecurity`; `pg_policies` for orders, payments, webhook and outbox; proof server sets transaction-local tenant context from verified entitlement (not browser payload); backup timestamp/size/checksum/retention and report of a prior restore test on isolated target. Read-only SQL only; no DDL/DML/production restore.
2. **Clover durable order/payment:** pre-existing pseudonymized order row correlated to provider checkout/payment ID, amount/currency, tenant/store, state transitions, provider event and reconciliation; persistence after an already-observed restart. No test order, capture or merchant call.
3. **Webhook signature/idempotency:** historical HMAC/signature verification outcome and algorithm/version (never key), timestamp/replay window, hashed event ID, durable unique record, duplicate rejected without double effect, outbox result. No replay or new event.
4. **Refund:** existing authorized refund record, actor/role, pseudonymized original payment, amount/currency, provider-confirmed result and accounting reconciliation. If none exists, remain NOT PROVED; no refund.
5. **Kitchen exactly-once/recovery:** historical outbox/idempotency key, lease/fencing token, attempts, pseudonymized job ID, printer ACK and order correlation; prior isolated recovery test proves ambiguous job is not automatically reprinted. No physical print/requeue/restart.
6. **SMTP receipt delivery:** pre-existing provider accepted→delivered events, timestamps, hashed message ID, masked recipient, receipt type and no bounce, correlated to pseudonymized order. No new email/test send.

All evidence must state source, environment, timestamp/timezone, resource/revision/SHA, method (read-only query or pre-existing log), outcome and limits. Redact credentials, tokens, cookies, card data and customer PII. PostgreSQL CI (34 tests) is ephemeral and cannot substitute for production evidence. Gates remain **0/6**.

### 7. Competitor scan — current PPP storefront catchments

Sources use review snapshots collected 1 December 2026; third-party ratings are directional and not directly comparable with PPP's own Google widget.

- NDG/CDN-DG listing: 29 pizzerias, mean 4.1/5; Massalia 4.9/292, Pizzeria Slize NDG 4.9/233, Pizza Prima 4.6/558. Pizza Prima is within ~1 km of PPP NDG and differentiates on thin crust, fresh in-house dough, 2-for-1 specials and online delivery. Pizzeria Melrose is within ~750 m and positions Neapolitan pizza with 72-hour dough, dine-in/patio, takeout and delivery. Pizza Pizza competes on late hours and chain familiarity; Mr Smoke Et Slice on pizza + burgers/wings/pitas. Massalia is a wider-catchment premium kosher/Neapolitan and mobile-catering benchmark, not a same-block competitor.
- Saint-Léonard listing: 13 pizzerias, mean 4.0/5; Boulangerie Pita & Pizza 4.6/383, Pizza Jumbo 4.8/35, Pizza Pizza 4.3/1,029; Pizza Manou 4.2/190 on the business listing. Boulangerie Pita & Pizza combines pizza, pitas/man'ouché, poutine and wings; Pizza Jumbo competes with broad combos (pizza/poutine/subs/wings); Pizza Manou on Jean-Talon is a classic value competitor; La Bella Italiana offers wood-fired pizza, pasta and gelato; Pizzeria Gusto offers wood-fired Italian dine-in; Pizza 2 pour 1 competes on deals.
- PPP's public website currently shows NDG Google 4.0/21 reviews (widget last synced 9 Aug 2026), $10–$20 and 16:00–03:00 hours. This is a small public review base; don't compare rating figures directly to the aggregator. PPP's Saint-Léonard page says direct online ordering is not available there yet. That is the clearest digital conversion gap against nearby takeout/delivery competitors.
- Strategic implications: preserve NDG's late-night position but distinguish from Pizza Pizza with accurate menu/fast pickup; resolve Saint-Léonard direct-order availability or clearly route to approved third-party channels; build non-incentivized post-order review volume; make bundle/value positioning explicit; fix 173/174 catalogue parity before promoting the Noël offer. No prices, menu, hours, or channel changes were made.

### 8. Guardrails and completion status

No merge, deployment, production change, restart, Coolify mutation, Clover/menu write, order, payment, refund, physical print, email, purchase, reset, disconnect, comment or external message. `inntime.ca` untouched. The exact public P0 routes pass HTTP, but exact runtime SHA does not match main; candidate QA is local-only; production gates 0/6. **PPP remains NOT FINALIZED / HOLD.**


## Reprise PPP — cycle 1, 14 décembre 2026, 03 h 20 HNE

### Vérification indépendante du dépôt, CI, runtime et LIVE

- Dépôt accessible : `takatakca/pppmtl`, branche par défaut `main`, publique, non archivée. HEAD confirmé par l'API commits : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`.
- CI exacte de ce HEAD : run push `49232512427`, terminé `success`. Jobs terminés `success` : `151459690638` (Nitro build, TypeScript, lint, tests) et `151459690924` (PostgreSQL éphémère, migrations, rôle limité, contrôle readiness SELECT-only/READ ONLY, isolation tenant et tests commandes durables/worker). Cela prouve la CI, pas la vraie base PPP.
- Déploiement : fallback workflow `49234797226`, job `151466978172`, conclusion `skipped`. Aucun journal Coolify natif, digest/image/conteneur actif ni SHA de déploiement n'est exposé dans cette session; aucune commande deploy/restart n'a été exécutée.
- Comparaison du dernier SHA runtime historique `ae555f102112fd0a69e0fa07660c889e158552e5` vers main : 20 commits ahead / 0 behind, sept chemins, exclusivement WORKLOG et notes Markdown; aucun fichier applicatif/configuration/menu/migration n'a changé dans ce delta.
- P0 main [run 48892512200, attempt 42](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/42), job `151476985251` : 10/10 GET anonymes HTTP 200 sur apex et www pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf`. Les deux health payloads servent `ae555f102112fd0a69e0fa07660c889e158552e5`, au lieu du SHA attendu `97c65d2...`; `APEX_WWW_SHA_MATCH=True`, `MAIN_RELEASE_MATCHES_BOTH=False`, `PROBE_VALID=False`, exactement deux échecs SHA. Aucune route en échec HTTP et aucun déploiement lors de cette sonde.
- Vérification publique de la fiche PPP Saint-Léonard : la page confirme 5839 Rue Jean-Talon E, (450) 999-4999, 11:00–23:00 chaque jour, mentionne Uber Eats mais dit explicitement « Online ordering unavailable here ». Le lecteur Web n'a pas pu ouvrir `/healthz` directement; seule la sonde GitHub ci-dessus fournit les réponses de santé.

### Action utile du cycle 1

- Prise de travail consignée en tête du WORKLOG dans le commit `d9e4c848d1f5aba7d247d9c6b701bb7ff516ec29` sur la branche documentaire PR #97; le read-back a confirmé l'entrée `active`.
- Ajout de ce relevé factuel au journal PPP existant, sans toucher à `main`, au code produit, à la configuration de déploiement ou aux données de production.

### Limites maintenues

Le code applicatif public est dans une lignée identique à main pour le différentiel comparé, mais le SHA Git complet en production ne correspond pas au main attendu. Cela reste un écart de release non résolu, pas une preuve d'outage ni une autorisation de déploiement.


## Reprise PPP — cycle 2, 14 décembre 2026, 03 h 25 HNE

### Candidat applicatif et QA indépendante

- PR [#96](https://github.com/takatakca/pppmtl/pull/96) toujours OPEN / DRAFT / UNMERGED / mergeable=true; HEAD `9b93a2a91e051cff6f44335ff7c929648665abeb`. Comparaison avec le main actuel `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`: 6 ahead / 0 behind, 23 chemins applicatifs/tests. Aucune fusion ou publication.
- CI exacte [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2. Job général: build Nitro, TypeScript, lint, 46 fichiers testés / 4 ignorés, 351 tests passés / 34 ignorés. Job PostgreSQL: schéma, migrations, rôle limité, lecture READ ONLY de readiness, isolation tenant/atomicité/worker, 34 tests éphémères réussis.
- QA navigateur exacte [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239), job `151463624005`, SUCCESS. Journal brut: checkout du SHA candidat exact, serveur local/loopback seulement, EN/FR/ES desktop/mobile, 72/72 PASS, 108 hero labels / 0 gaps; paniers synthétiques, appels externes bloqués, checkout mutation=0. P0 candidat [49233774184](https://github.com/takatakca/pppmtl/actions/runs/49233774184) SKIPPED: aucun contrôle LIVE candidat.
- Reviews GitHub formelles de #96: tableau vide. Le commentaire [#7691295056](https://github.com/takatakca/pppmtl/pull/96#issuecomment-7691295056) reste à arbitrer: promesse SEO « loyal customer base » / « digital-first ordering ecosystem » non validée par une assertion de méta-description/OG; approbation éditoriale propriétaire requise. Aucune réécriture automatique.

### Catalogue public, divergence à ne pas masquer

- Audit [49210563517, attempt 4](https://github.com/takatakca/pppmtl/actions/runs/49210563517/attempts/4), job `151457857611`, FAILED sur la parité (et non sur HTTP): les deux domaines répondent HTTP 200. Pour chaque hôte: Clover 195 items / 18 catégories / 226 groupes, attendu 173; mobile 174 items / 17 catégories; exact parity 173/174=false. `service-traiteur-noel`: `live_offer=False`, `mobile_offer=True`; erreurs exactes `pppmtl.com:unexpected_offer:service-traiteur-noel` et `www.pppmtl.com:unexpected_offer:service-traiteur-noel`.
- Le snapshot `src/data/clover/inventory.snapshot.json` du candidat est SHA `7977e809d75be81bcdc588781771c37b635007fa`; celui de main est SHA `ca8e5cf07def33f052bf3abc224219a24e36b029`. Recherche exacte du slug dans les deux snapshots: zéro occurrence. Le test navigateur de page de détail ne prouve donc pas la vente Clover de l'article; aucune mapping/activation/retire n'a été faite.
- Décision restante au propriétaire: retirer l'offre mobile jusqu'à mapping vendable Clover, ou approuver l'entrée Clover exacte (catégorie, prix, modificateurs) avant toute modification.

### CI de la PR documentaire #97 — exact HEAD

- La branche documentaire #97 est au HEAD `82a815e456603304142be622a1b46c617a5feb31`. CI push [49243562734](https://github.com/takatakca/pppmtl/actions/runs/49243562734) terminée SUCCESS 2/2; jobs `151495994538` et `151495994803` et toutes les étapes terminés success. P0 documentaire [49243562648](https://github.com/takatakca/pppmtl/actions/runs/49243562648) SKIPPED, attendu pour une PR docs-only.
- Read-back du code des workflows: `.github/workflows/ci.yml` se déclenche sur push main et pull_request vers main; il ne définit pas d'exception paths-ignore pour les notes. Le run exact 49243562734 a finalement été retrouvé via check-suites/check-runs et suivi jusqu'à conclusion.

### Accès, correction de continuité et garde-fous

- Vérification Plugin Management fraîche dans cette session: Google Drive = `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun outil Drive disponible, donc aucune lecture/écriture/synchronisation Drive possible. La ligne antérieure de ce handoff indiquant un accès Drive positif est non reproductible à cette session; retenir le statut frais et demander à l'administrateur Workspace de rétablir l'accès. Ne pas prétendre à une synchronisation.
- GitHub GET `/branches/main/protection` retourne exactement HTTP 403 `Resource not accessible by integration`; les notes antérieures rapportent main non protégée, mais cette intégration ne peut pas revalider l'objet protection maintenant.
- Aucun email, achat, commande, paiement, refund, print, reset, secret, DNS, merge, deploy, restart ou écriture production.


## Cycle 7 — fleet pass, live release and per-store channels — 14 décembre 2026, 04:10–04:16 HNE

**Statut : HOLD / NON FINALISÉ / production 0/6.** Périmètre exclusif PPP Pizzeria, dépôt takatakca/pppmtl. Cette passe a relu GitHub et les journaux Drive canoniques, puis relancé uniquement le job P0 GET-only déjà échoué; aucun travail d'une autre PR n'a été réimplémenté.

### GitHub / PR / CI exacts
- Main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63, CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- Runtime ae555f102112fd0a69e0fa07660c889e158552e5 → main compare : 20 commits ahead / 0 behind; exactement sept fichiers docs/worklog, aucun fichier source application différent. Le SHA complet servi reste différent et le P0 strict doit continuer à échouer sur ce critère.
- PR #96 OPEN/DRAFT/UNMERGED, HEAD 9b93a2a91e051cff6f44335ff7c929648665abeb; main→head 6 ahead/0 behind, 23 chemins candidat. REST affiche 29 changed_files à cause de son base snapshot historique 825f71d; les six chemins additionnels sont docs seulement. CI [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2; browser [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239) 72/72 local-candidate-only; P0 49233774184 SKIPPED; reviews formelles absentes. Ne pas toucher la branche #96 active.
- PR #97 reste sur sa branche docs existante, OPEN/DRAFT/UNMERGED, HEAD 94f7ccaa93defa78a5ab2fe04bb015be62776ab1; main→head 46 ahead/0 behind, sept chemins documentaires seulement. CI [49247835041](https://github.com/takatakca/pppmtl/actions/runs/49247835041) SUCCESS 2/2; P0 docs 49247835098 SKIPPED. Ce cycle ajoute uniquement de la documentation à cette branche existante.
- PRs #90/#91/#92/#94/#95 sont toujours des travaux distincts ouverts; pas de branche ou correctif concurrent créé.
- Main branch API protected=false; rulesets []; endpoint détaillé protection 403 à l'intégration. Aucune règle modifiée.

### Preuve publique stricte — P0 attempt44
- Workflow/script inspectés avant action : permissions contents:read, checkout persist-credentials:false, git ls-remote public pour résoudre le main attendu, cinq chemins HTTPS anonymes GET par hôte, sans cookies, Authorization, POST, panier, checkout ou mutation.
- Rerun du job déjà échoué uniquement : run [48892512200 attempt44](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/44), job 151524202474, terminé 09:14:23Z / 04:14:23 HNE.
- 10/10 GET HTTP200 sur apex et www pour /healthz, /orders, /support/order, /locations/saint-leonard, /marques/ooeuf. Santé true, SHA valide, marqueurs orders/support/SL/OOEUF/Big Matt/Clover présents; aucun ancien avis d'ouverture, aucun ID SL inactif 33598081 ou NDG 28040070 dans le SSR SL.
- SHA attendu main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; SHA servi sur les deux domaines ae555f102112fd0a69e0fa07660c889e158552e5. APEX_WWW_SHA_MATCH=True, MAIN_RELEASE_MATCHES_BOTH=False, PROBE_VALID=False failures=2, les deux échecs étant uniquement les mismatches SHA. Le log précise qu'aucun déploiement n'a été effectué.

### Pages et canaux publics — GET/lecture uniquement
- [Menu](https://www.pppmtl.com/menu) : 17 catégories, 174 produits; service traiteur NOEL est encore affiché dans Family Combos à 434,88 $ avec bouton Add. Dernière comparaison structurée Clover/mobile reste 173/174 (run 49210563517 attempt4); Noël est absent du flux Clover vendable et visible côté mobile. Aucun changement catalogue.
- [Locations](https://www.pppmtl.com/locations) : NDG 6280 Av. Somerled, H3X 2B6, tous les jours 16:00–03:00; Saint-Léonard 5839 Rue Jean-Talon E, H1S 1M4, tous les jours 11:00–23:00.
- [NDG](https://www.pppmtl.com/locations/ndg) expose PPP Direct, Uber Eats, DoorDash et Skip. Son [Uber listing](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q) correspond au 6280 Somerled et aux heures 16:00–03:00, affiche Delivery Available, mais le code postal est H4B 2V5 contre H3X 2B6 sur le site PPP. Big Matt est à 12,00 $ sur Uber vs 10,00 $ sur le site; l'écart est cohérent avec l'ancienne règle v3 de majoration plateforme 20 %, mais le catalogue maître est daté/version 2026-10-23 et ne justifie pas une correction sans confirmation Matt. Le lien DoorDash du site mène à une URL dont le slug contient le store 28040070, correspondant à l'ancien registre maître; la page était bloquée par un écran cookie, donc seule la cible URL a été vérifiée.
- [Saint-Léonard](https://www.pppmtl.com/locations/saint-leonard) : 5839 Rue Jean-Talon E, 11:00–23:00; lien Uber Eats mais texte explicite “Online ordering unavailable here”; pas de PPP Direct ou DoorDash dans la section de commande du lieu. Le [Uber listing](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw) confirme nom/adresse/rue/heures, affiche “Delivery unavailable” et un sélecteur Pickup. Aucune adresse de livraison saisie; ni disponibilité pickup ni livraison n'est certifiée. L'ancien DoorDash SL ID 33598081 reste non confirmé; ne pas l'utiliser/réactiver sans confirmation officielle. Le P0 SSR ne trouve ni 33598081 ni 28040070 sur la page SL.
- Aucun login, adresse client, panier, commande, paiement ou action marchand n'a été tenté.

### Drive — hiérarchie des sources
- Journal de continuité PPP 1GkquxRZQwhKP-7AavzJNxAxyC0Y7PVN8ZvmzDw3fRkk (modifié 08:50:54Z) et journal global 1INKCVRpKyGi7i91Fi4hOwoaP51lQiBb2rrsd7MLDk_A (modifié 08:35:23Z) relus avant écriture.
- Fiche maître distincte 00 — FICHE MAÎTRE — PPP Pizzeria modifiée 2026-12-09, corps daté 2026-10-26; catalogue maître v3.md modifié 2026-12-10, version du corps 2026-10-23. Les traiter comme références historiques, pas comme preuve fraîche des canaux ou du storefront. Aucun de ces deux fichiers historiques n'a été modifié.
- Ce cycle est append-only dans les journaux PPP et global; aucun contenu historique remplacé.

### Blocages / décisions / production
- Matt/propriétaire : arbitrer Noël (retirer mobile jusqu'au mapping Clover ou approuver item/catégorie/prix/modificateurs), approuver/rejeter les claims SEO franchise, confirmer H3X vs H4B et les heures/prix/canaux/store IDs par lieu, confirmer l'identité DD Saint-Léonard, autoriser distinctement le SHA de release et le rollback.
- Opérateur Coolify : snapshot horodaté, expurgé, strictement read-only de la ressource r13hz1mmbi4eeoc6ssxbvxnv : active revision/image digest/container/readiness/events/rollback; DB migration ledger/RLS/ppp_app; backup + rapport restore isolé; outbox/worker; webhook signé sans secret; printer ACK/recovery; logs SMTP historiques.
- GitHub admin : protéger main et required checks (protected=false, rulesets [], détail 403).
- Production reste 0/6 : PostgreSQL/RLS/backup-restore; Clover order/payment durable; webhook signature/idempotence/anti-rejeu; refund autorisé historique; impression exactly-once/recovery; SMTP accepted→delivered préexistant.
- Lecteur web n'a pas pu récupérer /healthz, robots.txt, sitemap.xml ni /fr,/en,/es; ces échecs du lecteur n'établissent aucun statut HTTP du site. Le runner GET-only est la preuve brute de /healthz. Aucun autre changement sûr et indépendant ne ferme les portes sans décisions owner/opérateur.

Aucun merge, déploiement, production write, email/envoi externe, achat, commande, paiement, refund, impression, reset, logout ou disconnect. inntime.ca intact.


## PPP — cycle 8 — 14 décembre 2026, 04:35–04:42 HNE

**Verdict : HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** Cette passe a relu le dépôt, les PR ouvertes, le journal PPP Drive et le journal global, puis exécuté deux nouvelles sondes strictement anonymes GET-only. Les résultats confirment les blocages; aucun correctif métier ne peut être publié sans décision propriétaire/opérateur.

### Main, PR et CI — preuves exactes
- Main : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; CI push [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- Branche `main` : API `protected=false`; dépôt rulesets `[]`; détail de branch protection inaccessible (403). Aucun changement de protection tenté.
- PR #96 : OPEN / DRAFT / UNMERGED / mergeable=true; HEAD `9b93a2a91e051cff6f44335ff7c929648665abeb`. Compare du main courant vers le HEAD : 6 ahead / 0 behind, 23 chemins candidats. CI exacte [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2; navigateur [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239), job 151463624005 SUCCESS, 72/72 en environnement local/loopback uniquement; P0 candidat [49233774184](https://github.com/takatakca/pppmtl/actions/runs/49233774184) SKIPPED. Aucune review formelle ni thread de review retourné. Ces résultats ne prouvent pas la production.
- PR #97 : branche documentaire existante OPEN / DRAFT / UNMERGED / mergeable=true; HEAD au début de ce cycle `a90fd70086f60e5256f6f0c9216d08ff11255a48`; 7 fichiers documentaires seulement, compare main→head 47 ahead / 0 behind. CI exacte [49253201391](https://github.com/takatakca/pppmtl/actions/runs/49253201391) SUCCESS 2/2; P0 docs [49253201390](https://github.com/takatakca/pppmtl/actions/runs/49253201390) SKIPPED, attendu et non preuve LIVE.
- Note de cohérence #96 : le champ REST `base.sha` expose encore l'ancien `825f71d...`; le compare explicite depuis le main actuel donne néanmoins merge-base `97c65d2...`, 6 ahead / 0 behind. Ne pas utiliser le nombre de fichiers REST (29) comme delta courant; le compare exact liste 23 chemins.

### P0 public — tentative 45
- [Run 48892512200 / attempt45](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/45), job `151539575426`, mesure 09:39:52Z / 04:39:52 HNE.
- 10/10 requêtes anonymes HTTP 200 sur apex + www : `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf`. Les marqueurs HTML testés sont présents; les deux health checks sont valides et les hôtes ont le même SHA.
- SHA servi sur les deux hôtes : `ae555f102112fd0a69e0fa07660c889e158552e5`; SHA main attendu : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`. `APEX_WWW_SHA_MATCH=True`, `MAIN_RELEASE_MATCHES_BOTH=False`, `PROBE_VALID=False`, exactement deux échecs SHA. Le log confirme qu'aucun déploiement n'a été fait.
- Compare runtime→main : 20 commits ahead / 0 behind, sept chemins documentaires uniquement, aucun delta source applicatif. Le code applicatif semble identique par chemins/blob, mais le SHA Git complet en service n'est pas le SHA main exact exigé.

### Catalogue public — tentative 5
- [Run 49210563517 / attempt5](https://github.com/takatakca/pppmtl/actions/runs/49210563517/attempts/5), job `151540155316`, mesure 09:40:58Z / 04:40:58 HNE.
- 16/16 GET anonymes HTTP 200 sur apex + www : health, API Clover, API catalogue mobile, quatre deep links HTML par hôte, health après contrôle. SHA avant/après stable sur chaque domaine : `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Les deux domaines : Clover 195 items / 18 catégories / 226 groupes; 173 offres vendables attendues; catalogue mobile 174 items / 17 catégories; exact 173/174, parité false.
- `service-traiteur-noel` : `live_offer=False`, `mobile_offer=True` sur apex et www. Les tests offline du comparateur passent; l'audit échoue avec deux erreurs exactes `unexpected_offer:service-traiteur-noel`. Deep links contrôlés = HTML seulement; dialogues hydratés/locales restent du ressort de la QA navigateur.
- Aucun changement catalogue ou Clover effectué. Décision Matt/propriétaire requise : masquer l'offre mobile jusqu'à un mapping Clover vendable, ou approuver l'item/catégorie/prix/modificateurs exacts.

### Portes de production — toujours 0/6
1. PostgreSQL production : migrations, rôle limité, RLS/tenant isolation, backup et restauration déjà éprouvée.
2. Commande/paiement Clover durables et réconciliation sur enregistrements existants.
3. Webhook signé, identité marchand, idempotence et anti-rejeu prouvés sur événements historiques.
4. Remboursement autorisé déjà exécuté et réconcilié (aucun nouveau remboursement).
5. Impression cuisine exactly-once, ACK et recovery sur preuves historiques (aucune impression/requeue).
6. SMTP accepted→delivered sur trace préexistante (aucun nouvel email).

### Blocages / prochaines actions sûres
- Matt/propriétaire : décision Noël; approuver/rejeter les formulations SEO franchise « loyal customer base » et « digital-first ordering ecosystem »; confirmer H3X 2B6 (site NDG) vs H4B 2V5 (Uber), prix Big Matt 10 $ vs 12 $, heures/canaux/IDs par lieu et identité DoorDash Saint-Léonard 33598081; autoriser séparément le SHA de release et le plan rollback.
- Opérateur Coolify : fournir un snapshot horodaté, expurgé et strictement read-only de `r13hz1mmbi4eeoc6ssxbvxnv` (revision/image digest/container/readiness/events/rollback) et les preuves historiques DB/RLS/backup-restore/outbox/webhook/print/SMTP. Aucun secret/token/cookie/PII.
- Admin GitHub : établir la protection de main et les checks requis; état actuel protected=false / rulesets [].
- Aucun autre correctif indépendant sûr ne ferme ces portes. Garder #96 et #97 Draft/non fusionnées jusqu'aux autorisations et preuves; ne pas déclencher le fallback Coolify.

Aucun merge, déploiement, restart, reset, changement secret/DNS, achat, commande, paiement, refund, print, email/envoi externe, login/logout ou écriture marchande. `inntime.ca` reste hors périmètre.

## PPP — cycle 13 — 14 décembre 2026, 05:49–06:04 HNE

**Verdict : HOLD / NO-GO / production non certifiée.** Relecture des notes PPP et du journal global Drive, relecture GitHub complète, nouvelles vérifications des PR/CI et des deux sondes publiques; avancement d'un volet indépendant confidentialité/Loi 25. Aucun merge, déploiement, redémarrage, achat, commande, paiement, remboursement, impression, courriel, envoi externe, reset, logout ou écriture marchande.

### État de main / PR / CI
- Main : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; `protected=false`, rulesets `[]`. Le job de déploiement le plus récent [49270948799](https://github.com/takatakca/pppmtl/actions/runs/49270948799) est SKIPPED; aucun déploiement n'est revendiqué.
- PR #96 : OPEN / DRAFT / UNMERGED, HEAD `f226c2935d052b80ec4c44bd5978b6e3a8fb915c`; compare main→HEAD 10 ahead / 0 behind, 23 fichiers. CI exacte [49271121612](https://github.com/takatakca/pppmtl/actions/runs/49271121612) SUCCESS 2/2; acceptation intégrée [49271121639](https://github.com/takatakca/pppmtl/actions/runs/49271121639) SUCCESS. Playwright local isolé : `BROWSER_QA_PASS=72/72`, scope `local_candidate_only`, réseau loopback-only, mutation=0. Le candidat `src/components/order/item-sheet.tsx` (blob `5387c13f37120109086c5929aaea20b3909058ca`) ajoute le garde `isItemAvailableAt` et un dialogue exit-only sans Add/formulaire; le fichier main (blob `6275bb30abcafe112808d53dc637639162327f21`) n'a pas ce garde. Test ciblé (blob `a75bef2f6ae28103d6e0b8be315c4804af41181d`) vérifie un seul bouton de sortie pour les indisponibles et le maintien du parcours 7UP. Ce candidat n'est pas live.
- PR #97 : OPEN / DRAFT / UNMERGED, HEAD avant ce cycle `f8f5c144dda7637c172aaf7c4da4d8e0ff43fffa`; compare main→HEAD 53 ahead / 0 behind, sept fichiers docs uniquement. CI exacte [49264638242](https://github.com/takatakca/pppmtl/actions/runs/49264638242) SUCCESS 2/2. Ce cycle est ajouté sur cette branche documentaire existante; aucun changement à main.
- PR #98 : OPEN / DRAFT / UNMERGED, HEAD `da15f4adc37da7679984cbcae1778a39a6c1543e`; CI [49264346550](https://github.com/takatakca/pppmtl/actions/runs/49264346550) SUCCESS 2/2. Diagnostic navigateur public [49264346536](https://github.com/takatakca/pppmtl/actions/runs/49264346536) FAILED 36/48 : les 12/12 contrôles positifs 7UP passent; les 36 cas des trois items indisponibles échouent sur l'absence du texte « indisponible en ligne ». Le log OBSERVE montre Add visible pour clean-water et service-traiteur-noel; le cheesecake expose encore son sélecteur de taille/options. Deux hôtes × desktop/mobile × EN/FR/ES; aucune mutation (mutation=0), appels externes bloqués. Ne pas modifier les attentes pour faire passer ce test : il démontre l'état public actuel.
- PR #85 — volet indépendant Loi 25 : OPEN / DRAFT / UNMERGED, HEAD `436ff815bafb64b14b85d3321c7a321e90d27433`; CI [49271008397](https://github.com/takatakca/pppmtl/actions/runs/49271008397) SUCCESS 2/2; P0 docs SKIPPED. Mise à jour de la politique FR/EN/ES : détail des champs BMO pour Interac et des destinataires/données SMS Twilio (client, personnel autorisé, livreur); ajout de `/data-deletion.html` au sitemap; polices auto-hébergées, aucun appel Google Fonts dans le code candidat. Compare current main→branche : 8 ahead / 41 behind; chevauchement des chemins depuis la base seulement `WORKLOG.md` et `docs/AGENT_HANDOFF.md`. Synchronisation vers main nécessaire avant fusion; aucune synchronisation/fusion tentée. Approbation Matt et revue juridique restent requises.
- PR #97 CI exacte au HEAD actuel avant cycle : SUCCESS 2/2; le P0 docs est SKIPPED, attendu pour les changements documentaires.

### Preuves publiques fraîches
- P0 [48892512200 attempt46](https://github.com/takatakca/pppmtl/actions/runs/48892512200), job `151549860389`, 09:56:48Z : 10/10 requêtes anonymes GET HTTP 200 sur apex et www (`/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf`). Les deux hôtes servent `ae555f102112fd0a69e0fa07660c889e158552e5`, différent du main attendu `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; APEX_WWW_SHA_MATCH=True, MAIN_RELEASE_MATCHES_BOTH=False, PROBE_VALID=False, deux échecs SHA. Le runner indique explicitement qu'aucun déploiement n'a été effectué.
- Catalogue [49210563517 attempt6](https://github.com/takatakca/pppmtl/actions/runs/49210563517), job `151549863140`, 09:56:50–09:57:02Z : 16/16 GET anonymes HTTP 200. Clover 195 items / 18 catégories / 226 groupes; 173 offres vendables attendues; mobile 174 items / 17 catégories; parité exacte 173/174 sur apex et www. `service-traiteur-noel` est absent du catalogue Clover vendable mais présent dans le catalogue mobile; deux erreurs `unexpected_offer`. SHA runtime `ae555f...` stable avant/après. Les deep links HTTP valident seulement le HTML brut; les dialogues hydratés sont testés séparément par PR #98.
- Le fallback Coolify précédent [49264072240](https://github.com/takatakca/pppmtl/actions/runs/49264072240) et le déploiement le plus récent [49270948799](https://github.com/takatakca/pppmtl/actions/runs/49270948799) sont SKIPPED. Aucun snapshot natif read-only de Coolify n'a été fourni; aucun 503 n'est démontré par ces workflows.

### Portes de production — toujours 0/6
1. PostgreSQL production : migrations, rôle limité, RLS/tenant isolation, backup et restauration éprouvée.
2. Commande/paiement Clover durables et réconciliation sur enregistrements existants.
3. Webhook signé, identité marchand, idempotence et anti-rejeu prouvés sur événements historiques.
4. Remboursement autorisé et réconcilié sur preuve historique.
5. Impression exactly-once, ACK et recovery sur preuves historiques.
6. SMTP accepted→delivered sur trace préexistante.

### Blocages exacts et actions suivantes
- **Matt / propriétaire :** aucune autorisation explicite du SHA de release et du rollback; décision Noël (masquer l'offre mobile ou approuver mapping Clover item/catégorie/prix/modificateurs); confirmation SEO, adresses, prix, heures, canaux et IDs de succursales.
- **Opérateur Coolify :** snapshot horodaté, expurgé et read-only de `r13hz1mmbi4eeoc6ssxbvxnv` (revision/image digest/container/readiness/events/rollback) et preuves historiques DB/RLS/backup-restore/outbox/webhook/print/SMTP manquants.
- **Admin GitHub :** protéger main et required checks; état observé `protected=false`, rulesets `[]`.
- **PR #85 :** approbation Matt + revue juridique, puis synchronisation contrôlée avec main (branche actuellement 41 commits derrière).
- **Drive :** première lecture parallèle temporairement refusée par Google Docs API `429 RESOURCE_EXHAUSTED`; les lectures suivantes ont réussi. Les deux journaux Drive sont donc à nouveau accessibles pour l'ajout et le read-back.

Aucun merge, déploiement, restart, transaction marchande, email, envoi externe, achat, reset, logout, secret/DNS change ou action sur `inntime.ca`.
