# PPP Pizzeria — continuation QA / canonical / tenant isolation
14 décembre 2026 — contrôle indépendant 02:20 HNE

**Statut global : NON FINALISÉ — aucune certification 100 % LIVE.** Travail documentaire et vérifications en lecture seule. Pas de merge, PR, commentaire GitHub, email, transaction, achat, reset, déconnexion, action marchande, restart ou déploiement.

## 1. Référence GitHub et CI

- `main` courant : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`.
- CI exacte de main : [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) **SUCCESS**; jobs 151459690638 (build/typecheck/lint/tests) et 151459690924 (PostgreSQL/tenant isolation) SUCCESS.
- API GitHub retourne `protected=false` pour main; aucune protection ni required checks n'a été modifiée.
- Runtime public apex + www : GET `/healthz` retourne `status=ok`, service `pppmtl`, SHA servi `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Compare exact runtime→main : **20 commits ahead / 0 behind**, sept chemins modifiés et tous documentaires (`WORKLOG.md`, handoff/status/queue/deployment et notes OOEUF/GoogleAds). Aucun fichier applicatif ne diffère. Le code applicatif servi est donc identique au code applicatif main observé, mais le SHA Git complet de main n'est pas servi. Ne pas appeler cela une release du SHA exact main.

## 2. PR #95 — exact-head CI et isolated QA

PR #95 reste OPEN/DRAFT, head `b76706bd78175cf2471300dc2b602951c571a2dc`, base observée `825f71d220dd160d74e530db3515e0976e5a1be1`, branche `fix/ppp-checkout-location-guard-20261214-0109`.

- CI exacte [49225774287](https://github.com/takatakca/pppmtl/actions/runs/49225774287) SUCCESS, deux jobs.
- Job 151437708509 : build serveur OK; TypeScript OK; ESLint 0 erreur / 21 avertissements; Vitest **44 fichiers passés / 4 ignorés**, **340 tests passés / 34 ignorés**; nouveau `ppp-checkout-location.test.ts` : **4/4**.
- Job 151437708899 : PostgreSQL 16 jetable, migrations 0001–0004 appliquées; readiness 7/7; `PPP_READONLY_SCHEMA_REPORT=PASS tables=4 functions=5 role_restricted=true`; PostgreSQL Vitest 4 fichiers / 34 tests passés.
- Contrôle P0 [49225774299](https://github.com/takatakca/pppmtl/actions/runs/49225774299) **SKIPPED**; aucun artefact CI. Le workflow ci.yml n'a que les jobs qualité et DB, pas de job navigateur.
- Revue statique : `canContinuePPPDirect` exige storefront sélectionné = cuisine/catalogue, `menuScope=verified`, et `canOrder`. Les deux IDs par défaut NDG sont `loc-ndg-somerled`; NDG est la seule cuisine configurée en direct/verified. `CartPanel` retourne une vue bloquée sans liens de commande; `CheckoutPage` ne monte `CheckoutForm` que si la garde est vraie. Les autres marques conservent leur politique.
- Les quatre tests ajoutés vérifient le helper, pas le vrai rendu React. La QA navigateur intégrée n'est donc **pas certifiée**. Matrice à exécuter sur un preview exact-SHA sans réseau marchand : (1) panier NDG avec un article → sélectionner Saint-Léonard → ouvrir panier : blocage et panier conservé; (2) ouvrir/recharger directement `/checkout` avec sélection Saint-Léonard et catalogue NDG : blocage, aucun formulaire, aucun RPC; (3) revenir NDG : panier/prix/options intacts; (4) ID inconnu, stockage invalide, panier vide : fail-closed; (5) marque non-PPP : comportement inchangé; (6) EN/FR/ES, clavier, mobile/desktop. Instrumenter zéro appel `placeOrder`, `getInteracOption`, `getCustomerSession` et zéro endpoint marchand dans les branches bloquées.
- Depuis le base PR95, main courant a 11 commits d'avance; les six chemins modifiés par main sont documentaires. Les quatre chemins applicatifs de #95 n'ont pas changé dans main depuis le base. Les docs partagés (`WORKLOG.md`, `docs/AGENT_HANDOFF.md`, etc.) exigent une réconciliation manuelle. Pas de rebase/merge aveugle.

## 3. Réconciliation #92 / #93

- #92 OPEN/DRAFT : head `d236f298f691ce986f8f2bf4c040c4fe3758ec3f`, base historique `7cc84e276b8323e09517a9ecbb91cae1c931620d`; CI exacte [49219531555](https://github.com/takatakca/pppmtl/actions/runs/49219531555) SUCCESS; P0 [49219531570](https://github.com/takatakca/pppmtl/actions/runs/49219531570) SKIPPED.
- #93 CLOSED sans merge : head `651336688df5d94b6873ddc1b01503e526487c33`; branche historique `integration/ppp-phase4-88-91-candidate-20261213` toujours existante; CI exacte [49210682304](https://github.com/takatakca/pppmtl/actions/runs/49210682304) SUCCESS; P0 [49210682326](https://github.com/takatakca/pppmtl/actions/runs/49210682326) SKIPPED.
- Comparaison des arbres par blob SHA : **13/13 chemins applicatifs/tests sont strictement identiques** entre #92 et #93. Aucun de ces 13 chemins n'a changé dans main depuis leur base commune. #93 est donc une copie historique fermée; #92 est le candidat ouvert à conserver. Ne pas supprimer la branche #93, rouvrir ou fusionner #93.
- #92 et #95 ont **zéro chevauchement de chemins applicatifs** (13 vs 4). Les 17 chemins source/test n'ont pas été modifiés par main depuis leurs bases respectives. Les deux candidats sont compatibles au niveau des chemins/blobs; cela ne prouve pas le build/QA combiné. Leurs docs partagées se chevauchent et doivent être réconciliées manuellement.
- #92 est 17 commits derrière main courant; #95 est 11 commits derrière. Aucun PR n'a été créé pour déclencher une nouvelle CI, afin de respecter l'interdiction de messages externes. Aucun nouveau candidat applicatif non testé n'a été poussé.

## 4. Canonical / EN-FR-ES — vérification publique indépendante

- GET apex et www : les deux restent sur leur URL (aucune redirection www→apex observée); le `<head>` brut de chacun contient `<link rel="canonical" href="https://pppmtl.com/">`. Le canonical est donc présent et cible l'apex.
- Aucun `hreflang` dans le head. Le sitemap public expose 32 URLs, sans routes de langue.
- `/fr`, `/en`, `/es` retournent 404. Le sélecteur de langue fonctionne côté client sur `/` sans changer l'URL.
- EN par défaut; le contenu FR et ES a été vérifié par interaction publique. Même storefront NDG, mode pickup, mêmes 12 produits populaires et mêmes prix.
- FR : texte traduit et `html lang=fr` rapporté. ES : texte traduit, mais l'automatisation navigateur a rapporté `html lang=en` après le clic. Le code main `HtmlLangSync` utilise `htmlLangFor(lang)`; `htmlLangFor("es")` retourne `es`. Écart à retester après stabilisation de l'effet React; ne pas affirmer un défaut source confirmé.
- La vérification brute du head corrige l'observation interactive antérieure : le canonical existe bel et bien. Pas de preuve de redirection HTTP de www.

## 5. Tenant isolation — preuve préparée

CI #95, job PostgreSQL 16 jetable, rôle `ppp_ci_role` limité, non-superuser et sans BYPASSRLS selon le validateur :
- `db/tests/tenant-isolation.sql` : A insère un ordre; B ne peut pas le lire; référence outbox cross-tenant rejetée; B ne peut pas écrire une ligne A; tout est ROLLBACK.
- `db/tests/atomic-payments.sql` : une session Clover du tenant A est invisible au tenant B; digest/delivery mismatches rejetés; ROLLBACK.
- `db/tests/fulfillment-leases.sql` : B ne lit, ne claim ni ne quarantine les tâches de A; fencing token; impression ambiguë non rejouée automatiquement; ROLLBACK.
- Le validateur émet explicitement `PPP_PRODUCTION_CERTIFICATION=NOT_PROVED external_business_evidence_required=true`. Les migrations `0001` et `0002` déclarent encore la fondation non appliquée et l'adaptateur de commandes en mémoire jusqu'à approbation/intégration PostgreSQL.

Préparation production strictement read-only à demander à l'opérateur : rôle réel et `rolsuper/rolbypassrls`; version/schema; `relrowsecurity` et `relforcerowsecurity` sur orders/webhooks/outbox; politiques `pg_policies`; preuve que le serveur dérive `SET LOCAL ppp.tenant_id` d'une entitlement TAKATAK vérifiée et non du payload navigateur; requêtes SELECT de visibilité sous deux tenants existants avec seulement des comptes agrégés expurgés. Ne pas exporter lignes, IDs client, secrets ou tenant IDs. Les tests d'écriture RLS restent en CI ou staging synthétique approuvé; un `BEGIN READ ONLY` en production ne peut pas prouver le refus d'écriture. Aucune migration ni DML production n'a été exécutée.

## 6. Prochaines actions exactes

1. Obtenir un preview exact-SHA ou un environnement local contrôlé pour exécuter la matrice UI #95; ajouter tests composant/navigateur qui prouvent panier conservé et zéro RPC/merchant call.
2. Construire, après approbation du flux CI, un candidat unique sur le main courant avec les 13 blobs #92/#93 et 4 blobs #95; préserver les deux branches sources et réconcilier uniquement les docs partagés. Pas de merge.
3. Retester après délai `html lang` espagnol; décider ensuite du correctif. Ajouter URLs/localized SEO et hreflang si l'objectif est l'indexation par langue.
4. Obtenir les sorties read-only opérateur pour la vraie base; ne pas prétendre que CI synthétique prouve la production.
5. Avant publication : autorisation explicite du propriétaire et snapshot Coolify actif/rollback expurgé; ensuite seulement exact-SHA GET apex/www et six preuves métier.

**Conclusion :** CI exacte #95 et CI main sont vertes; les 13 sources #92/#93 sont identiques et les quatre sources #95 n'ont aucun chevauchement. La QA UI combinée, la preuve tenant isolation production, l'identité exacte de release, le SEO multilingue et les preuves métier restent ouverts. Aucune publication ou action commerciale n'a eu lieu.


## UPDATE — PR #96 integrated candidate — 14 décembre 2026, 02:42 HNE

**QA candidate terminée; production toujours NON FINALISÉE.**

PR #96 `audit/ppp-integrated-92-95-94-20261214` est OPEN/DRAFT/UNMERGED, head exact `9b93a2a91e051cff6f44335ff7c929648665abeb`, mergeable=true. Le commit est à deux parents : current main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63` puis ancien candidat `611092b18346bc56453416451cecf5ee57df760e`; compare current main→#96 : **6 ahead / 0 behind**, 23 chemins candidats.

Vérification indépendante des blobs :
- Les **13/13** chemins applicatifs/tests de #92 et #93 sont identiques aux blobs de #96.
- Les **4/4** chemins applicatifs/tests de #95 sont identiques aux blobs de #96.
- L'unique chemin applicatif de #94, `src/routes/franchise.tsx`, est identique au blob de #96.
- #93 reste CLOSED sans merge; sa branche historique est conservée. #92 et #95 restent ouverts/brouillons; aucun des PR originaux n'a été modifié.

CI exacte de #96 :
- [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2.
- Job qualité 151463624351 : Nitro build, TypeScript, lint; 46 fichiers PASS / 4 SKIPPED; 351 tests PASS / 34 SKIPPED; ESLint 0 erreur / 21 avertissements.
- Job DB 151463624100 : PostgreSQL 16.16 jetable; migrations 0001–0004; readiness 7/7; RLS/tenant/payment/worker tests; Vitest PG 34/34 PASS. Le log dit encore `PPP_PRODUCTION_CERTIFICATION=NOT_PROVED`.
- [Browser QA 49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239), job 151463624005 SUCCESS : checkout exact du SHA confirmé deux fois; `LOCAL_CANDIDATE_SHA=9b93...`, `isolated_network=loopback_only`; `BROWSER_QA_PASS=72/72 scope=local_candidate_only`; `HERO_LABEL_CHECKS=108 HERO_LABEL_GAPS=0`.
- Couverture : 24 produits, 36 combinaisons location, 6 checkout/cart, 6 franchise; EN/FR/ES desktop/mobile. Les cas checkout ajoutent un item synthétique local, changent vers Saint-Léonard, vérifient retrait de l'article périmé et conservation de l'article valide, bloquent /checkout et reload sans formulaire, puis reviennent NDG et retrouvent le panier. `mutation=0`; requêtes externes bloquées; aucune commande/checkout/payment/refund/email.
- Les scripts exacts `ppp_integrated_browser_qa.py` / `ppp_location_browser_qa.py` vérifient aussi `html lang` EN/FR/ES (en-CA/fr-CA/es) dans le candidat local.
- Workflow P0 public anonyme [49233774184](https://github.com/takatakca/pppmtl/actions/runs/49233774184) SKIPPED. La QA 72/72 est **local-candidate-only**, pas une preuve publique/production.

Public/live SEO : le head brut apex et www a bien `rel=canonical` vers `https://pppmtl.com/`; www ne redirige pas; aucun hreflang; pas de routes /fr,/en,/es. Le test interactif public a vu les copies EN/FR/ES et mêmes 12 produits/prix; le snapshot ES html lang=en était incohérent avec la source et avec le candidat local qui passe es. Ne pas déclarer un défaut live confirmé sans un nouveau contrôle post-effect. Runtime public reste ae555f, status=ok, 20 commits docs-only devant main; aucun déploiement #96.

**État :** #92/#93/#95/#94 sont réconciliés au niveau des blobs dans #96 et QA candidate 72/72 réussie. PR #96 reste draft/unmerged; public P0 SKIPPED; six portes métier production 0/6; aucun accès read-only production ni snapshot Coolify/rollback. Ne pas merger ou déployer sans approbation et preuves opérateur.

Prochaines actions : revue propriétaire du PR #96; preuve GET-only public exacte et release SHA après approbation; résoudre canonical/hreflang et URLs multilingues si SEO ciblé; fournir les six preuves métier historiques read-only; conserver les branches sources #92/#93/#95/#94. Aucun email, commentaire, achat, reset, déconnexion, transaction ou déploiement dans cette mise à jour.
