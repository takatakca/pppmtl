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
