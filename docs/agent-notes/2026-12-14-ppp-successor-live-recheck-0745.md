# PPPMTL — reprise successeur et preuves LIVE — 14 décembre 2026, 07 h 45 HNE

**Verdict : NON 100 % LIVE — correctif candidat non publié; runtime et catalogue toujours non conformes.**  
Dépôt : `takatakca/pppmtl` · domaines : `pppmtl.com`, `www.pppmtl.com`.

## 1. Référence source et candidat

- `main` exact : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`.
- Dernier runtime attesté sur les deux domaines : `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Compare runtime → main : 20 commits / 0 behind, sept chemins documentaires seulement. Aucun delta d'application/config/catalogue/migration. Le runtime exécute donc le même code applicatif que main, mais son SHA Git n'est pas le SHA attendu.
- Candidat de corrections : PR [#96](https://github.com/takatakca/pppmtl/pull/96), branche `audit/ppp-integrated-92-95-94-20261214`, non fusionnée et non déployée à ce point de contrôle. HEAD de travail actuel : `a0e4e3f741692fb39efe1d66f2605ed359e37159`.
- Correctifs présents dans le candidat : disponibilité alignée sur le feed Clover; `service-traiteur-noel` non vendable; garde ItemSheet exit-only sur les deep links périmés; protections panier/checkout/mobile côté client et serveur; panier non transféré vers une autre cuisine; CTA et marketplaces localisés; contenu franchise FR/EN/ES factuel et options par succursale.
- Copie franchise corrigée dans cette passe : retrait des assertions non justifiées « loyal customer base », « proven kitchen model » et « digital-first ordering ecosystem ». Meta-description et og:description factuelles; assertions Playwright exactes ajoutées. Commits candidats : `b99122d47b8a8563e4cf40a2686fc32e6f3d703c`, `b18d4951dc5cff1ceae6565b00f6bca6385da090`, formatage `a0e4e3f741692fb39efe1d66f2605ed359e37159`.

## 2. Nouvelle preuve publique — 14 décembre 2026

### P0 GET-only / health et routes

Run [48892512200, attempt 47](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/47), job `151652117293`, horodatage UTC 12:45:30–12:45:33 :

- SHA main attendu résolu dynamiquement : `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`.
- 10/10 GET HTTP 200 : `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf` sur apex et www.
- `/healthz` : status ok sur les deux, SHA servi `ae555f102112fd0a69e0fa07660c889e158552e5` sur chacun.
- `APEX_WWW_SHA_MATCH=True`; `PROBE_VALID=False`, deux échecs uniquement : SHA apex et www ≠ SHA main attendu.
- Aucun HTTP 503 mesuré; aucune mutation.

### Catalogue Clover vs mobile

Run [49210563517, attempt 7](https://github.com/takatakca/pppmtl/actions/runs/49210563517), job `151651939495`, UTC 12:45:20–12:45:30 :

- Feed Clover GET 200 : 195 items, 18 catégories, 226 groupes; 173 offres attendues.
- Catalogue mobile GET 200 : 174 items / 17 catégories.
- Parité exacte : **173/174 — FAIL** sur apex et www.
- Écart confirmé : `service-traiteur-noel` apparaît côté mobile sans correspondance dans le catalogue Clover vendable; il demeure proposé à 434,88 $ dans le catalogue mobile public. Les deep links GET répondent 200, mais ceci n'est pas une preuve de commande.
- 10 tests de fixtures hors ligne passent; aucune action marchande.

### Dialogues publics hydratés

Run [49275360928, attempt 2](https://github.com/takatakca/pppmtl/actions/runs/49275360928), job `151651953782`, terminé UTC 12:46:32 :

- `LIVE_HEALTH_PASS=2/2`; `LIVE_CATALOG_PASS=0/2`; `LIVE_BROWSER_QA_PASS=12/48`.
- 7UP contrôle positif : 12/12 PASS.
- Les 36 scénarios des trois articles périmés échouent sur les deux hôtes, deux tailles d'écran et trois langues. Le DOM sert encore l'ancien ItemSheet : Clean Water 17 boutons et Add à 0,42 $; Cheesecake 25 boutons, variantes/extras et Add de cross-sell à partir de 8,25 $; Noël 17 boutons et Add à 434,88 $.
- Mutation=0, credentials=0; aucun bouton Add cliqué, aucun POST, aucune commande, aucun paiement.

## 3. Vérification locale de réseau / limites

- `curl` depuis le conteneur de cette session retourne `curl: (6) Could not resolve host` pour les deux domaines. `getent` et `openssl s_client` ne peuvent donc pas fournir de résolution/certificat depuis ce conteneur.
- Ce résultat décrit uniquement le résolveur/réseau local de l'agent; il **ne prouve pas** un DNS public défaillant. Le runner GitHub, lui, a résolu les deux hôtes et récupéré les endpoints ci-dessus.
- Le lecteur Web ne restitue pas `/healthz`, `robots.txt`, `sitemap.xml`, les détails de certificat ou les headers bruts. DNS autoritatif, DNSSEC, redirections exactes, chaîne TLS et expirations restent **non vérifiés**.

## 4. Tests candidats et mobile natif

- Le candidat antérieur `a8237511dd69ba03c2cfda6b7620b0d84785a1b2` a une CI web/PostgreSQL **SUCCESS 2/2** (`49276668539`) et une recette intégrée **72/72** (`49276668599`), local-candidate-only / loopback-only, 108 labels / 0 gaps, 24 articles, 36 localisations, 6 checkout, 6 franchise, EN/FR/ES desktop/mobile.
- Ces résultats appartiennent à l'ancien SHA et ne certifient pas les modifications de copie ajoutées depuis.
- Première CI du HEAD copie `b18d4951...` : build Nitro et TypeScript SUCCESS, lint FAIL uniquement 3 violations Prettier dans `src/routes/franchise.tsx`. Corrigé par le commit de formatage `a0e4e3f...`.
- Pour le HEAD `a0e4e3f741692fb39efe1d66f2605ed359e37159`, runs exacts déclenchés : CI `49290239482`; recette intégrée `49290239504`; natif `49290239492`. Au relevé, CI en attente, recette intégrée en file, natif en cours. **Ne pas déclarer ces résultats verts avant la conclusion exacte.**
- Native précédent `49276668543`, attempt 2 : iOS simulator, typecheck/unit tests et bundle JS passent; Android APK/AAB échoue car Gradle ne résout pas le plugin `org.gradle.toolchains.foojay-resolver-convention:1.0.0` depuis Maven Central/Google/Gradle Plugin Portal. La reproduction n'a pas corrigé le problème; aucun upload store réalisé. La web release et le build Android sont des contrôles distincts.

## 5. Déploiement / preuves opérationnelles

- Dernier workflow GitHub fallback Coolify de main [49277148669](https://github.com/takatakca/pppmtl/actions/runs/49277148669) : **SKIPPED**. Le workflow de fallback reste volontairement inactif; ne pas l'activer sans les variables/secrets autorisés et sans vérifier qu'il ne ferait pas double-déploiement avec Coolify natif.
- Aucun journal ou snapshot natif Coolify accessible ici. Ressource mentionnée dans les anciens runbooks : `r13hz1mmbi4eeoc6ssxbvxnv`. Image/digest/conteneur/revision active, readiness de ressource, événements, snapshot de rollback et preuve de restauration n'ont pas été fournis.
- Six preuves d'exploitation production restent **0/6** : (1) migrations/RLS/rôle limité/backups+restore PostgreSQL; (2) commande et paiement Clover durables; (3) webhook HMAC et anti-rejeu; (4) preuve de remboursement existante ou sandbox explicitement autorisé; (5) worker/outbox et impression exactement une fois + récupération; (6) preuve SMTP déjà livrée tirée de journaux existants uniquement.
- Les tests PostgreSQL CI utilisent une base éphémère; ils ne prouvent pas l'état de la base production.

## 6. Drive et communications

- Découverte actuelle du plugin Google Drive : `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucun outil Google Drive n'est exposé dans cette session. Les commentaires antérieurs de #37 indiquent que le journal Drive PPP avait été mis à jour/read-back dans une session précédente; aucune nouvelle écriture Drive n'est revendiquée ici.
- Aucun courriel, achat, paiement, commande, remboursement réel, reset, logout, déconnexion, changement DNS, secret ou écriture marchande exécuté.

## 7. Verdict et prochaine action

**NON 100 % LIVE.** Le serveur répond sur les routes vérifiées, mais sert un SHA antérieur; le catalogue mobile présente un article non vendable; les deep links hydratés exposent encore Add sur les articles périmés. Le candidat corrige ces défauts côté code et tests, mais la publication et les preuves opérationnelles ne sont pas établies.

Prochaine action : terminer et relire CI + recette intégrée exactes du HEAD `a0e4e3f741692fb39efe1d66f2605ed359e37159`; ensuite examiner les routes disponibles de publication native sans exposer secrets ni activer le fallback à l'aveugle. Après publication, relancer immédiatement les contrôles GET-only/P0, parité Clover-mobile et navigateur hydraté sur apex/www. Ne certifier que lorsque le SHA exact est servi par les deux hôtes, la parité vendable est complète, les parcours stale sont exit-only et les preuves de production sont présentes.


## 8. Mise à jour post-fusion — 14 décembre 2026, 07 h 58 HNE

- PR [#96](https://github.com/takatakca/pppmtl/pull/96) a été fusionnée normalement; commit main `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Aucun rebase/squash/force push ni migration PostgreSQL ou écriture marchande.
- Validation exacte du candidat parent `a0e4e3f741692fb39efe1d66f2605ed359e37159` : CI [49290239482](https://github.com/takatakca/pppmtl/actions/runs/49290239482) SUCCESS 2/2, PostgreSQL et job serveur SUCCESS; recette [49290239504](https://github.com/takatakca/pppmtl/actions/runs/49290239504) SUCCESS, `BROWSER_QA_PASS=72/72`, `HERO_LABEL_CHECKS=108`, `HERO_LABEL_GAPS=0`, `scope=local_candidate_only`.
- CI de `main` exact SHA `e3681d5...` run [49291586664](https://github.com/takatakca/pppmtl/actions/runs/49291586664) QUEUED au relevé. Native build [49291586617](https://github.com/takatakca/pppmtl/actions/runs/49291586617) QUEUED. Ne pas confondre les tests du candidat avec cette nouvelle CI sur merge commit ni avec la production.
- Fallback Coolify n'a pas donné de preuve de publication; derniers runs documentés avant la fusion 49291452327 / 49291306168 SKIPPED. Aucun snapshot/log natif Coolify ni rollback disponible ici. Le contrôle P0 doit être refait après publication.
- Audit indépendant DNS/TLS/SEO transport ajouté au PR #98; nouvelle tête `02642f8dc238e2696fd8d870f647af2e17672b11`, workflow `49291803262` QUEUED au relevé. Il compare maintenant le SHA /healthz au SHA main résolu à l'exécution, examine les catalogues mobiles, DNS A/AAAA/CNAME/NS/SOA/MX/CAA/DS/DNSKEY, certificat TLS, redirects, robots et sitemap. Aucune conclusion de ce nouveau probe n'est encore disponible.
- PR #97 contient l'audit et les mises à jour documentaires; son nouveau CI 49290806288 est encore pending/queued au relevé. Les commentaires issue #37 ont la synchronisation de preuve. Google Drive reste DISABLED_BY_ADMIN dans cette session; pas d'écriture Drive revendiquée.
- Production reste NON CERTIFIÉE et 0/6 preuves opérationnelles; le live SHA, la parité catalogue et le rendu hydrated doivent être relus après merge/deploy, puis les six preuves DB/Clover/webhook/refund/printer/SMTP existantes expurgées doivent être réunies.


## 9. Post-merge production probe and public transport details — 14 décembre 2026, 08 h 03 HNE

### Le merge n'est PAS encore en production

- PR #96 merge commit `e3681d5881a2e3fa691f45988eda38ff341c79b9` a été créé à 12:58:03 UTC.
- Runner live/transport [run 49291261675](https://github.com/takatakca/pppmtl/actions/runs/49291261675), branch de test audit #98, a fini son contrôle transport à 13:00:45–13:00:48 UTC (après la fusion). Il n'incluait pas encore le nouveau comparateur SHA dynamique, mais ses requêtes GET indépendantes `/healthz` renvoient clairement l'ancien `ae555f102112fd0a69e0fa07660c889e158552e5` sur apex et www. La page `/api/mobile/v1/catalog` contient toujours `service-traiteur-noel`; le rendu hydraté sur les deux domaines expose encore les anciens dialogues / boutons Add.
- Live-browser job `151659006541` : `LIVE_HEALTH_PASS=2/2`, `LIVE_CATALOG_PASS=0/2`, `LIVE_BROWSER_QA_PASS=12/48`; seule 7UP (contrôle positif) passe sur 12/12 scénarios; tous les 36 scénarios pour Clean Water, Cheesecake et Noël échouent. Les détails DOM montrent toujours Add, 0,42 $, extras/variantes et Noël 434,88 $. Aucune mutation, commande ni paiement; seules requêtes GET/HEAD anonymes.
- Le nouveau transport run [49291803262](https://github.com/takatakca/pppmtl/actions/runs/49291803262) utilise le script amélioré qui résout `main` à l'exécution, compare la valeur `commit` de health sur les deux hôtes et vérifie les anciens IDs du catalogue. Ses deux jobs étaient encore QUEUED à ce relevé.

### DNS, TLS, HTTP, robots et sitemap — probe anonyme

Preuve : run [49291261675](https://github.com/takatakca/pppmtl/actions/runs/49291261675), job transport `151659007163`, horodatages 13:00:45–13:00:48 UTC. Cette portion du probe a interrogé les services publics; elle n'a modifié aucun enregistrement DNS.

| Contrôle | `pppmtl.com` | `www.pppmtl.com` |
|---|---|---|
| Résolution A | `209.145.49.63` | `209.145.49.63` |
| CNAME | aucun | `www.pppmtl.com → pppmtl.com` |
| AAAA | aucune réponse | aucune réponse |
| HTTP HEAD / | 307 → HTTPS apex | 307 → HTTPS www |
| HTTPS HEAD / | 200 | 200 |
| GET /healthz | 200 JSON status=ok, service=pppmtl, ancien SHA `ae555f...` | 200 JSON status=ok, service=pppmtl, ancien SHA `ae555f...` |
| GET /robots.txt | 200 text/plain | 200 text/plain |
| GET /sitemap.xml | 200 application/xml, 4 240 octets | 200 application/xml, 4 240 octets |
| TLS | validé par la chaîne système | validé par la chaîne système |

- Les deux certificats exposent SAN exact pour leur nom, TLS 1.3, émetteur Let's Encrypt `YR2`; apex `notAfter Jan 24 09:20:33 2027 GMT`, www `notAfter Jan 24 09:34:30 2027 GMT`; environ 40,85 jours restants au probe.
- Aucun en-tête HSTS n'a été retourné dans ces réponses HEAD/GET. Le robots.txt permet la racine, interdit `/dev/`, `/account`, `/admin` et annonce `https://pppmtl.com/sitemap.xml`.
- DNS public DoH : NS `ns1`–`ns4.mysecurecloudhost.com`; SOA primaire `ns1.mysecurecloudhost.com`; MX `0 mail.pppmtl.com`. Pas d'enregistrement CAA, pas de réponse DS ou DNSKEY et drapeau AD=false dans la résolution utilisée : aucune preuve DNSSEC positive recueillie par cette sonde. Ne pas interpréter l'absence de DS/DNSKEY comme une panne DNS.
- Le réseau GitHub-hosted a résolu les deux domaines. Le `curl` local du conteneur ChatGPT avait échoué (résolution locale), ce qui n'est pas un diagnostic de panne publique.

### CI / publication / services externes

- Main merge SHA `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Main CI [49291586664](https://github.com/takatakca/pppmtl/actions/runs/49291586664): job PostgreSQL `151660143153` SUCCESS; qualité/build `151660143769` encore QUEUED. Native workflow [49291586617](https://github.com/takatakca/pppmtl/actions/runs/49291586617): TypeScript/unit/bundle en progression; packaging Android/iOS pas encore conclu.
- Coolify fallback [49291452327](https://github.com/takatakca/pppmtl/actions/runs/49291452327) SKIPPED pour l'ancien main `97c65d2...`; aucun job de déploiement réussi pour merge SHA e368 observé ici. Plugin search n'a exposé aucun connecteur Coolify; seuls des hébergeurs alternatifs (Railway/Render/etc.) ont été remontés, mais aucune migration d'hébergement n'est autorisée ni pertinente. Aucune session/log/resource/rollback Coolify disponible dans ce chat.
- Status officiel GitHub consulté le 14 décembre : All Systems Operational, composants Actions/PR/API opérationnels, aucun incident signalé ce jour. Source : https://www.githubstatus.com/ (consultation 14 décembre 2026). Le délai observé est donc un run queue / mécanisme de déploiement non démontré, pas un incident GitHub déclaré.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune écriture Drive possible dans la session. PR #97 garde l'audit et les notes du projet; issue #37 commentaire post-merge `7699774411` puis prochain addendum à venir.

**Disposition :** application candidate corrigée, CI candidat + QA locale vertes, merge effectué, mais production demeure NON CERTIFIÉE et 0/6 preuves d'exploitation. Le blocage dur est l'absence de canal Coolify accessible / de preuve que la livraison native a publié le nouveau commit, malgré une réponse publique saine et DNS/TLS valides. Ne pas déclencher le fallback à l'aveugle, ne pas manipuler secrets, ni déclarer terminé avant le nouveau probe exact SHA + catalogue + hydrated browser après publication.


## 10. Verdict after enhanced exact-SHA live check — 14 décembre 2026, 08 h 07 HNE

**Production toujours non mise à jour.** L'audit amélioré [49291803262](https://github.com/takatakca/pppmtl/actions/runs/49291803262), sur commit de son script `02642f8dc238e2696fd8d870f647af2e17672b11`, a résolu dynamiquement main en `e3681d5881a2e3fa691f45988eda38ff341c79b9` et a vérifié explicitement les deux hôtes :

- `pppmtl.com` GET /healthz 200, status ok, mais served SHA `ae555f102112fd0a69e0fa07660c889e158552e5`; exact_sha_match=false.
- `www.pppmtl.com` GET /healthz 200, status ok, même ancien SHA; exact_sha_match=false.
- Catalogue mobile des deux hôtes : 174 articles; `service-traiteur-noel` toujours présent, `orderable=true`, prix 434,88 $; contrôle positif 7UP présent.
- Résumé `release_probe_summary`: passed=0, total=4, `release_exact_and_catalog_ok=false`; workflow échoue exprès lorsque les validations de version/catalogue ne passent pas. DNS/TLS/robots/sitemap continuent de réussir.
- Hydrated browser sur le même run : `LIVE_HEALTH_PASS=2/2`, `LIVE_CATALOG_PASS=0/2`, `LIVE_BROWSER_QA_PASS=12/48`; 7UP seul positif; les stale Add de Clean Water, Cheesecake et Noël persistent sur les deux hôtes, desktop/mobile, EN/FR/ES. Zéro mutation/auth.

### Main CI et mécanisme Coolify

- CI principale exacte [49291586664](https://github.com/takatakca/pppmtl/actions/runs/49291586664) terminée **SUCCESS 2/2** sur `e3681d5...`: build Nitro, TypeScript, lint, tests, logique mobile; PostgreSQL 16 isolé / rôle limité / tenant-isolation également SUCCESS.
- Native main run [49291586617](https://github.com/takatakca/pppmtl/actions/runs/49291586617): précontrôle TypeScript/unit/JS bundle SUCCESS; APK/AAB Android et simulator iOS sont encore en queue/in progress, aucun artefact final certifié au relevé.
- Huit exécutions du workflow `Deploy PPPMTL to Coolify` liées au merge SHA `e3681d5...` ont un job `deploy` **SKIPPED** : [49291948624](https://github.com/takatakca/pppmtl/actions/runs/49291948624), [49292061032](https://github.com/takatakca/pppmtl/actions/runs/49292061032), [49292069179](https://github.com/takatakca/pppmtl/actions/runs/49292069179), [49292324804](https://github.com/takatakca/pppmtl/actions/runs/49292324804), [49292890116](https://github.com/takatakca/pppmtl/actions/runs/49292890116), [49293026175](https://github.com/takatakca/pppmtl/actions/runs/49293026175), [49293034185](https://github.com/takatakca/pppmtl/actions/runs/49293034185), [49293054373](https://github.com/takatakca/pppmtl/actions/runs/49293054373).
- Source de la garde : [`.github/workflows/deploy-coolify.yml`](https://github.com/takatakca/pppmtl/blob/main/.github/workflows/deploy-coolify.yml). Le workflow n'exécute la livraison webhook que si `vars.PPPMTL_DEPLOY_VIA_ACTIONS == 'true'`, puis valide les deux secrets `PPPMTL_COOLIFY_DEPLOY_WEBHOOK` et `PPPMTL_COOLIFY_API_TOKEN`. Le job SKIPPED indique que sa condition n'a pas été satisfaite; ce chat ne peut pas lire les variables/secrets via les endpoints supportés et n'expose aucun outil Coolify.
- README précise que l'option préférée est le GitHub App natif Coolify; le fallback ne doit pas être activé en même temps. Aucun contexte navigateur natif Coolify, journal, mapping d'application, événement ou snapshot/rollback ne sont accessibles dans cette session. Le fait que 8 jobs fallback soient ignorés et que le runtime reste ancien suggère fortement que la livraison native n'a pas pris la tête main ou n'est pas connectée; la cause interne exacte reste non déterminée faute de lecture Coolify.
- GitHub Status officiel : All Systems Operational, Actions opérationnel, aucun incident du 14 décembre signalé à la consultation. Cela n'explique pas le fait que la variable de déploiement ne satisfasse pas la garde, ni l'absence de connexion Coolify.

**Conclusion opérationnelle :** le code est corrigé, fusionné et validé sur main; mais le moyen de livraison est le blocage externe dur prouvé. Ne pas forcer le fallback, car cela risquerait un double-déploiement si Coolify natif est en réalité connecté. Il faut qu'un opérateur ayant le contexte Coolify fournisse la preuve read-only du mapping de l'application, l'état de l'intégration GitHub/native auto-deploy et les événements/logs du commit; ou que l'administrateur de dépôt/hosting configure de façon explicite un seul mécanisme de livraison et les autorisations/secrets correspondants. Aucune bascule d'hébergement n'est proposée. L'état demeure **NON 100 % LIVE, preuve de production 0/6**.


## 11. Configuration diagnostic merged; latest current-main checkpoint — 14 December 2026, 08:16 HNE

- New current main SHA: `82214f34a0491590fec4139082927f15d5aa9605`. It adds only `.github/workflows/ppp-coolify-config-diagnostic.yml` through PR #100; no application source, database migration, domain, secret or merchant setting changed. App-release source remains the changes from PR #96 merge e3681d5.
- PR [#100](https://github.com/takatakca/pppmtl/pull/100) merged normally. Diagnostic run [49294321379](https://github.com/takatakca/pppmtl/actions/runs/49294321379) was queued; it will emit only boolean states for fallback switch, webhook secret presence and API-token secret presence; secret contents are never printed and no deployment call is made. Current main CI [49294321370](https://github.com/takatakca/pppmtl/actions/runs/49294321370) queued at this checkpoint.
- New exact post-diagnostic-main live run [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877), branch PR #98 at audit head `a53ee34dbd60b6b57e9636aac2fa9d5261b90624`, queued; it resolves latest main dynamically and will test whether any native Coolify deployment reacted to the new push. Its companion CI [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) is queued.
- Latest *completed* exact comparison is still run [49291803262](https://github.com/takatakca/pppmtl/actions/runs/49291803262), expected e368 (the app-release merge before the diagnostic-only workflow commit), serving ae555f and catalogue Noël orderable on both hosts, live hydrated 12/48. No subsequent production SHA success has yet been measured. Since commit 822 adds only the diagnostic workflow, no app behavior changed between these probes; nevertheless do not claim an exact comparison to 822 until run 49294472877 finishes.
- Native main workflow [49291586617](https://github.com/takatakca/pppmtl/actions/runs/49291586617): JS/typecheck/unit check SUCCESS; Android packaging job running, iOS queued. Earlier candidate native build also remained in progress. No App Store/Play Store submission or signing credential used.
- GitHub docs branch PR #97 has updated audit/handoff/worklog/status/task queue/deployment entries; its CI [49293777314](https://github.com/takatakca/pppmtl/actions/runs/49293777314) queued. Drive remains disabled by admin; no Drive mirror write is possible in this chat.

Next: read diagnostic run 49294321379, exact-main live/transport run 49294472877, main CI 49294321370 and native package outcomes. If transport is still old SHA, Coolify remains the external blocker: the fallback is not enabled, and native Coolify connection/logs/resources are unavailable here; do not enable a duplicate fallback. 100% LIVE remains NO-GO; production operational evidence is 0/6.

## 12. Fresh exact-current-main public probe — 14 December 2026, 08:20 HNE

Main advanced once more after the diagnostic-only workflow to 3f86496e5b45fa9e58a41ec31c0eed409b904ea8, via external commit docs(googleads): note du 14 décembre — campagne importée en pause, écart d'heures NDG. Compare 82214f34a0491590fec4139082927f15d5aa9605 → 3f86496e5b45fa9e58a41ec31c0eed409b904ea8: exactly one commit, three documentation paths only (WORKLOG.md, docs/AGENT_HANDOFF.md, new docs/agent-notes/2026-12-14-googleads-saint-leonard.md); zero app code/config/catalogue changes.

Fresh PR98 run [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877), transport job 151670109841, 13:18:46–13:18:50 UTC, dynamically resolved current main as 3f86496:
- Apex /healthz: HTTP 200, service pppmtl, status ok, served ae555f102112fd0a69e0fa07660c889e158552e5, exact SHA mismatch.
- WWW /healthz: identical old runtime ae555f, exact SHA mismatch.
- Mobile catalog: 174 items on both; service-traiteur-noel remains orderable=true, price 434.88; positive-control 7UP present; stale items absent=false.
- Release comparison summary: expected main 3f86496, passed 0/4, total 4, release_exact_and_catalog_ok=false; intentional nonzero exit.
- DNS/TLS/redirect/robots/sitemap remained healthy: A 209.145.49.63, www CNAME apex, HTTP 307→HTTPS, HTTPS 200, health 200, robots 200, sitemap 200 (4,240 bytes), Let's Encrypt YR2 SAN-valid TLS1.3 certs to 24 January 2027. Runner reached both hosts successfully.
- Hydrated browser job 151670110407 was still in progress when this note was prepared; GitHub logs returned BlobNotFound while executing, so no final live-browser score is claimed yet. Earlier after-app-merge browser was 12/48.
- Current-main diagnostic workflow run 49294375984 remains queued; it should report fallback switch + secret presence only without values. Current-main CI 49294376425 pending. Current-main diagnostic on prior head 822 (49294321379) also queued.

Conclusion unchanged: this is a verified stale deployment, not a transport/DNS/TLS failure. The release commit e368 is in source and CI-green; latest main 3f864 contains only docs. Public production is still on ae555f; mobile catalogue still sells the unlisted Noël item. Fallback deployment is gated and skipped repeatedly; native Coolify app/dashboard/logs/resource/rollback remain unavailable. Do not enable the fallback while native path cannot be ruled out.


## 13. Final current-main browser + exact fallback configuration diagnostic — 14 December 2026, 08:24 HNE

### Current main and public app state
- Current main is `3f86496e5b45fa9e58a41ec31c0eed409b904ea8`; the only delta from diagnostic commit `82214f34a0491590fec4139082927f15d5aa9605` is one documentation commit with exactly three paths (WORKLOG.md, docs/AGENT_HANDOFF.md, docs/agent-notes/2026-12-14-googleads-saint-leonard.md). No app changes.
- Fresh exact-main public proof: PR98 workflow [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877), resolved expected SHA `3f86496...`, both apex + www served old `ae555f102112fd0a69e0fa07660c889e158552e5`; both mobile catalogs contain Noël with orderable=true and 434.88 price; transport probe summary 0/4 checks. DNS/TLS/HTTP/robots/sitemap remained valid as above.
- Browser portion job `151670110407` completed FAIL, exact summary `LIVE_HEALTH_PASS=2/2`, `LIVE_CATALOG_PASS=0/2`, `LIVE_BROWSER_QA_PASS=12/48`, `scope=anonymous_live_readonly`, two hosts, two viewports, three locales, four items. 7UP positive control passes 12/12; all 36 cases across Clean Water, Cheesecake and Noël fail because stale dialogs still expose CTA/Add or active options, including Noël's `Add to order · $434.88`. Mutation=0, credentials=0, no add/checkout click, no POST/order/payment.
- The transport job intentionally failed after recording exact mismatches: current-main SHA mismatch on both health endpoints and stale Noel on both mobile catalogs. The runner log shows successful DNS resolution, TLS verification and HTTP 200 health/robots/sitemap.

### Fallback configuration — now proven missing, no secrets exposed
- The safe diagnostic workflow [49294321379](https://github.com/takatakca/pppmtl/actions/runs/49294321379), commit `82214f34...`, completed SUCCESS. Job `151669577353` output:
  - `COOLIFY_FALLBACK_SWITCH=false_or_unset`
  - `COOLIFY_DEPLOY_WEBHOOK_SECRET=missing`
  - `COOLIFY_API_TOKEN_SECRET=missing`
  - `COOLIFY_NATIVE_GITHUB_APP=not_exposed_to_github_actions`
- The diagnostic prints only status labels and never prints credential contents; no HTTP call or deploy was performed.
- The same diagnostic workflow remains on current main `3f86496...`; its fresh run [49294375984](https://github.com/takatakca/pppmtl/actions/runs/49294375984) was still queued when this note was written. The completed 822 diagnostic is enough to show the fallback path was unconfigured at that push; re-read 3f run if it completes.
- Thus the eight skipped fallback jobs are now explained: the repository switch is false/unset and both required secrets are absent. The fallback cannot run. Do not provision/rotate/create a token here; no Coolify endpoint or least-privilege secret source has been exposed.
- README says native Coolify GitHub App auto-deploy is the preferred path, with the fallback disabled while native auto-deploy is used. This session cannot access the native Coolify dashboard/connection/Deployment logs. Browser extension requires the original browser context, not present; Coolify plugin/action discovery found none. No alternative hosting provider or deployment path is safe to guess.
- GitHub Status page at time of check reports All Systems Operational and Actions Operational; no Dec 14 incident. This does not itself explain the per-repository runner queue, but it provides no public incident to attribute it to.

### Validation and external blockers
- App release PR #96 remains merged to main at e3681d5. Exact candidate CI 49290239482 SUCCESS 2/2; integrated local candidate browser 49290239504 SUCCESS 72/72. Current-main exact CI run 49294376425 pending, server-quality job queued; separate current-main PR98 CI 49294472933 has PostgreSQL job SUCCESS and server-quality job queued.
- Candidate native build: Android APK/AAB build and artifact upload SUCCESS (job 151656675556); iOS simulator job 151656675896 still in progress. Main native app job 49291586617: JS check SUCCESS, Android package in progress, iOS queued. No app-store upload/signing/submission.
- Google Drive connector remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive action in this session. GitHub note updates only; no Drive-write claim.
- Production operating proofs remain 0/6: production PostgreSQL migration/RLS/role/backup restore; durable Clover order+payment; production signed webhook/replay; refund proof; exactly-once kitchen worker/print/recovery; pre-existing delivered SMTP receipt trace.

**Final disposition at this checkpoint: NOT 100% LIVE.** Source fix is merged and candidate CI/QA are green, but production still serves the old application. The webhook fallback is definitively unconfigured; native Coolify connection cannot be inspected from this session. This is a hard external access/configuration blocker: an authorized hosting/repository operator must choose and establish exactly one route (native Coolify GitHub App or fallback with approved webhook/token and branch variable), while supplying a redacted read-only mapping/deployment event/image digest/readiness/rollback snapshot. Do not enable fallback until native route is proven inactive; do not change hosting or secrets here. After one controlled release, require exact main SHA on both hosts, 173/173 catalogue parity with all stale IDs absent, and 48/48 hydrated live browser pass; then separately collect the six production operation proofs.

## 14. Current-main diagnostic and complete browser result — 14 December 2026, 08:27 HNE

- Latest main SHA 3f86496e5b45fa9e58a41ec31c0eed409b904ea8.
- The *same safe Coolify diagnostic* completed on this exact latest main SHA: run [49294375984](https://github.com/takatakca/pppmtl/actions/runs/49294375984), job 151669767587, SUCCESS. Output confirms `COOLIFY_FALLBACK_SWITCH=false_or_unset`, `COOLIFY_DEPLOY_WEBHOOK_SECRET=missing`, `COOLIFY_API_TOKEN_SECRET=missing`, `COOLIFY_NATIVE_GITHUB_APP=not_exposed_to_github_actions`. It does not print any secret values and did not make a Coolify call.
- Current-main CI run [49294376425](https://github.com/takatakca/pppmtl/actions/runs/49294376425): web quality/build job 151676053498 SUCCESS (Nitro build, TypeScript, lint, app/security/order tests, mobile ordering tests); PostgreSQL/schema/tenant-isolation job 151676054198 had all test steps successful and was completing container teardown at last check. This is CI only, not production database evidence.
- The PR98 audit CI [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) completed SUCCESS 2/2, including PostgreSQL and web checks on the audit branch. The combined live proof [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) completed FAILURE because the exact live SHA/catalog comparisons and browser checks intentionally failed, not because the domains were unavailable.
- Hydrated public result job 151670110407 on 13:20:34 UTC: `LIVE_HEALTH_PASS=2/2`, `LIVE_CATALOG_PASS=0/2`, `LIVE_BROWSER_QA_PASS=12/48`; 7UP passes 12/12, but all 36 cases for Clean Water, Cheesecake and Noël fail on the two hosts / desktop+mobile / EN+FR+ES due to stale order/Add UI. No mutation or checkout was performed.
- Native build for the exact validated application candidate `a0e4e3f...` completed full SUCCESS [49290239492](https://github.com/takatakca/pppmtl/actions/runs/49290239492): JS/typecheck/unit bundle, Android APK/AAB package and iOS simulator package all passed and artifacts uploaded. No Play Store/App Store upload, signing credentials or release submission.
- Native workflow on the merge SHA `e3681d5...` [49291586617](https://github.com/takatakca/pppmtl/actions/runs/49291586617) still has JS check green, Android packaging in progress and iOS queued; the candidate package success is useful and the application tree was merged unchanged, but do not represent a store release.
- GitHub Status still shows Actions operational and no incident on Dec 14 (public status source: https://www.githubstatus.com/). Exact current main CI can finish independently; the hard blocker is deployment control, not missing source tests.

**Disposition:** no change to NOT 100% LIVE. Both the current-main diagnostic and exact-main live probe prove (a) GitHub Actions fallback is not configured because its enable variable is unset/false and both secrets are missing; (b) native Coolify app configuration is not exposed to this session; (c) production remains on ae555f and catalogue/UI remains stale. No alternative deploy route is available or safe to guess. An authorized hosting operator must inspect native Coolify or provision one selected fallback path with correct least-privilege values outside this chat; after a single controlled release re-run live exact SHA/catalog/48-case browser and six independent production operation proofs.

## 15. Latest main CI completed; code validation is closed — 14 December 2026, 08:29 HNE

- Current main `3f86496e5b45fa9e58a41ec31c0eed409b904ea8` exact CI [49294376425](https://github.com/takatakca/pppmtl/actions/runs/49294376425) completed **SUCCESS 2/2**. Web job 151676053498: Nitro build, TypeScript, lint, application/security/order tests and mobile ordering logic all SUCCESS. PostgreSQL job 151676054198: schema/migrations, limited role, read-only readiness, tenant isolation, atomic payments, fenced leases and durable Clover/courier logic tests SUCCESS in ephemeral CI PostgreSQL. This does not certify production database.
- Latest-current-main config diagnostic [49294375984](https://github.com/takatakca/pppmtl/actions/runs/49294375984) exact output is confirmed: fallback switch false/unset; webhook secret missing; API token secret missing; native Coolify app not exposed to Actions. No secret values were printed or used.
- Native candidate run [49290239492](https://github.com/takatakca/pppmtl/actions/runs/49290239492) is now **SUCCESS 3/3**: TypeScript/unit/JS bundle, Android APK+AAB build/upload and iOS simulator build/package/upload all succeeded on candidate tree `a0e4e3f...` (same app tree merged to main). No App Store or Google Play submission/signing occurred.
- PR98 exact-current-main audit [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) completed FAIL by design on production mismatch: expected 3f86496, both hosts serve ae555f, mobile 174 includes Noël orderable 434.88; hydrated live browser 12/48. Do not mislabel the check failure as CI/source failure.
- Therefore source and candidate artifacts are green; remaining gates are production release through one authorized Coolify path and 0/6 production operational evidence. Drive remains admin-disabled.
