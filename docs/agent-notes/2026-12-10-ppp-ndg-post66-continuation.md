# PPP NDG — continuation du 10 décembre 2026, 18 h 42 HNE

**Statut global : NON FINALISÉ.** Aucune clôture 100 % LIVE n'est déclarée. Certaines vérifications publiques sont positives, mais le SHA de production après la fusion de PR #66 est encore inconnu à cette heure et les six preuves d'exploitation restent ouvertes.

## 1. Reprise et consignes

Relecture faite avant action : `AGENTS.md`, tête de `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, ainsi que PR #40, PR #66–#68 et les derniers commentaires de l'issue #37.

Aucun reset, force-push, rebase ou modification du code de production. Les tâches en cours d'autres agents sont suivies sur leurs SHA exacts ; aucun merge de PR en attente n'a été effectué par cette reprise.

**Google Drive :** le plugin répond toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Le compte Free ne permet pas ici de lire ou écrire le Drive. Aucune synchronisation Drive n'est prétendue. Les notes de cette reprise sont enregistrées sur GitHub.

## 2. GitHub et CI

- `main` au dernier relevé : `3be6e3b1c4a2fefe51d6f93dfe481d2b768d9688`, fusion de PR #66.
- PR [#40](https://github.com/takatakca/pppmtl/pull/40) : fermée sans fusion, supersédée. Ses deux checks sur son ancien head `2ab0a09` étaient SUCCESS, mais son contenu n'a pas été intégré. Son ancien statut ne vaut pas preuve LIVE actuelle.
- PR [#66](https://github.com/takatakca/pppmtl/pull/66) : fusionnée à 18:40:02 HNE, résultat `3be6e3b1...`. Sa CI exacte de PR [48673851994](https://github.com/takatakca/pppmtl/actions/runs/48673851994) est SUCCESS 2/2. Ajoute l'affichage de reçus/historique, la normalisation des numéros avec +1 et la distinction paiements en attente/échoués/remboursés, en trois langues.
- CI post-merge main [48674563037](https://github.com/takatakca/pppmtl/actions/runs/48674563037) : job PostgreSQL/tenant isolation SUCCESS ; job typecheck/lint/tests/server build encore IN_PROGRESS au dernier relevé. Coolify Actions deploy [48674801793] est SKIPPED.
- PR [#67](https://github.com/takatakca/pppmtl/pull/67) : prévention de double checkout pour deux soumissions simultanées du même panier. Une première révision `69e8b24` a échoué au typecheck à cause de syntaxe de test ; la branche a ensuite été corrigée, head courant au dernier relevé `73ca574bb43ff9cf4662c9cf04e063c8529a3293`. CI exacte [48674677263](https://github.com/takatakca/pppmtl/actions/runs/48674677263) encore QUEUED/IN_PROGRESS (Postgres en cours, job build pas encore démarré). Ne pas réutiliser le verdict de l'ancienne révision comme verdict du nouveau head. PR reste draft/non fusionnée.
- PR [#68](https://github.com/takatakca/pppmtl/pull/68) : test public GET-only et vérification du catalogue sur les deux domaines. Après mise à jour de sa base sur main `3be6e3b1`, nouveau head diagnostique `6c02cdacf50dbe7c1deb1cd20b146f272f97dfc2`, observation run [48674815436](https://github.com/takatakca/pppmtl/actions/runs/48674815436) QUEUED. La PR dit de fermer sans fusion après avoir consigné les résultats. Ne pas fusionner ce diagnostic.
- PR [#69](https://github.com/takatakca/pppmtl/pull/69) : diagnostic redondant post-PR66 créé puis fermé sans fusion lorsque PR #68 a été rafraîchie sur la même base. Aucun effet de production.

## 3. Preuve LIVE exacte déjà obtenue — mais avant PR #66

L'action [PPP public release observations 48674005933](https://github.com/takatakca/pppmtl/actions/runs/48674005933), job `149607146355`, a terminé SUCCESS. À 18:38 HNE le 10 décembre, requêtes HTTPS GET seulement :

Pour `https://pppmtl.com` ET `https://www.pppmtl.com` :
- `/healthz` HTTP 200 avant et après les lectures, même commit `c091af6cfc26e84fbc1c25e560eac9f987fca8ad`.
- `/api/mobile/v1/catalog` HTTP 200 : 173 éléments uniques, 17 catégories, descriptions FR/EN/ES 173/173, catégories FR/EN/ES 17/17.
- 169 paires d'images dédiées, cuisines `ndg` et `st-leonard`, aucune cuisine Hochelaga, 1 147 groupes de modificateurs et 7 276 choix.
- `/api/public/clover-menu` HTTP 200 : 173/173 IDs, prix, disponibilité et description française concordants avec le catalogue mobile.
- Quatre WebP vérifiés en 400/1200 pour les IDs Clover `GX9APBAA9SG9W` et `K199BVVZJ3WEP` : HTTP 200 et SHA-256 identiques aux fichiers Git (preuve détaillée dans le job log de 48674005933).
- `/`, `/menu`, `/order`, `/orders`, `/support`, `/locations/saint-leonard`, `/careers`, `/franchise` ont répondu HTTP 200.

**Limite temporelle essentielle :** cette preuve établit que les deux domaines servaient `c091af6` à 18:38, avant la fusion de PR #66 à 18:40:02 HNE. Elle ne prouve PAS que le commit post-merge `3be6e3b1` est en production. Le nouveau contrôle PR #68 `48674815436` est le relevé en attente pour répondre à cette question.

## 4. Relecture web après la fusion — indices et réserves

- `/order` : crawl du jour ; affichage NDG, Pickup/Delivery, 17 catégories, produits et prix, 6280 Av. Somerled, Montréal QC H3X 2B6, téléphone (450) 999-4999.
- `/menu` : crawl du jour ; 17 catégories / 173 produits.
- `/rewards` : crawl du jour ; « Rewards are on the way », points et inscription non actifs.
- `/orders` : le crawl du jour montre encore l'ancien texte « Your PPP Direct orders will appear here as soon as online ordering opens », qui contredit la fonctionnalité ajoutée par PR #66. C'est un indice de version/cache non rafraîchi, pas une preuve SHA : le navigateur de lecture ne donne pas le runtime. Attendre le nouveau contrôle GET-only.
- `www.pppmtl.com/order` a montré un ancien bloc Subscribe, alors que l'apex montrait « Email offers are not available yet » dans le rendu de page séparé. Cette différence entre crawls suggère du cache/versions différentes et doit être départagée par les observations GET-only post-merge.
- Les lecteurs web ne peuvent pas lire `/healthz` ou les API JSON directement ; la preuve exacte du SHA doit venir du job GET-only.

## 5. Checklist A–E actuelle

### A — Identité / catalogue : PARTIELLEMENT VÉRIFIÉ
Adresse NDG, téléphone, 17 catégories, 173 produits publics vérifiés. Le catalogue mobile et le menu Clover public concordaient à 173/173 dans le GET-only de 18:38 sur `c091af6). La fiche canonique source garde les heures hebdomadaires NDG nulles ; l'indication visible reste « Closed · Opens 4 p.m. ». La plage 16 h–3 h / 7 jours n'est pas confirmée par la source canonique dans cette reprise.

### B — Commande / paiement / transfert cuisine : PARTIELLEMENT VÉRIFIÉ
La page `/order` et le menu sont publics ; PR #66 corrige l'expérience de reçus et PR #67 teste la concurrence du checkout. Aucun parcours navigateur contrôlé desktop/mobile, aucune transaction sandbox complète avec webhook et reçu, aucune preuve de DB production après redémarrage, aucune transmission et impression physique en cuisine, ni notification/SMTP reçue n'est établie. Aucune commande ou paiement réel n'a été effectué.

### C — Rewards : NON OPÉRATIONNEL, indisponibilité publique vérifiée
La page affiche points et inscription non actifs. Le code client garde `backendEnabled=false`. Aucun ledger, gain, solde, échange, annulation ou remboursement Rewards certifié.

### D — Uber Eats / DoorDash / Skip : PARTIELLEMENT VÉRIFIÉ
Uber Eats et Skip identifiables sur la fiche PPP NDG ; Uber Eats affiche toutefois H4B 2V5 pour le 6280 Somerled alors que le site canonique affiche H3X 2B6. Le rendu public DoorDash n'expose pas l'adresse civique NDG. Aucun achat, panier marchand ou test de livraison n'a été effectué. La page Saint-Léonard indique toujours heures à confirmer ; ce n'est pas une preuve de NDG.

### E — Runtime / DB / webhook / backup / cuisine : BLOQUÉ
SHA exact seulement prouvé pour `c091af6` avant PR #66. SHA post-merge `3be6e3b1` non mesuré à ce stade. CI Postgres éphémère ne prouve pas la DB production ni les migrations appliquées. Preuves d'exploitation du ticket #37 toujours 0/6 : rôle et historique PostgreSQL + restauration, commande/paiement réellement persistés, webhook signé traité exactement une fois, remboursement, impression cuisine unique, courriel SMTP reçu. Aucun secret n'a été affiché ou consulté.

## 6. Prochaines étapes précises

1. Terminer la CI post-merge main `3be6e3b1` (run 48674563037).
2. Terminer l'observation GET-only de PR #68 head `6c02cdac` (run 48674815436). Comparer les SHA d'apex et www avant/après toutes les lectures ; comparer le runtime avec 3be6e3b1.
3. Consigner le résultat exact sur l'issue #37. Si le runtime reste c091af6, noter la publication PR66 en attente et demander uniquement l'accès opérateur autorisé ; ne pas forcer un déploiement.
4. Terminer le CI exact de PR #67 head 73ca574. Si vert et propre, laisser la revue humaine décider ; pas de fusion automatique dans cette reprise.
5. Compléter les preuves A–E non propriétaire : GET-only catalog/pages/photos, source-config/canonical checks. Les heures exactes, le code postal contradictoire, l'ID DoorDash, les prix et SKU non arbitré restent des confirmations Matt.
6. Pour E, obtenir une vue Coolify/PostgreSQL/Clover en lecture seule autorisée pour relever le runtime, l'état DB/migrations/backup, la configuration webhook et les preuves déjà existantes. Ne réaliser aucun paiement/refund réel.

Aucune modification de code applicatif, aucun déploiement, changement DNS/merchant, prix/catalogue, paiement, remboursement, commande, notification ou email n'a été fait dans cette reprise. Aucun secret affiché. Drive non disponible. Avis « TERMINÉ — PPP NDG » NON ENVOYÉ.


## Mise à jour 18 h 46 HNE — résultat du contrôle post-fusion et CI concurrente

### Relevé post-PR66 : résultat concluant sur l'état réellement publié

Le run GET-only [48674815436](https://github.com/takatakca/pppmtl/actions/runs/48674815436) est terminé SUCCESS sur PR #68, head diagnostic `c07c6cd30f6712693433653c48fd14e9418adde0`, base main `3be6e3b1`. Job [149609951803](https://github.com/takatakca/pppmtl/actions/runs/48674815436) :
- Les deux hôtes `pppmtl.com` et `www.pppmtl.com` ont répondu HTTP 200 avec le même SHA `c091af6cfc26e84fbc1c25e560eac9f987fca8ad` au début et à la fin de chaque lecture. SHA post-merge 3be non servi selon /healthz à 18:43 HNE.
- 173 IDs produit uniques, 17 catégories, descriptions produits FR/EN/ES 173/173 et catégories FR/EN/ES 17/17.
- 169 paires d'images dédiées ; 1 147 groupes et 7 276 choix ; Clover public menu 173/173 IDs/prix/disponibilité/descriptions FR ; Poutine Steak 900 cents, anglais sans mention bacon.
- Quatre variantes WebP ciblées (2 produits × 400/1200) HTTP 200 et SHA-256 Git identiques.
- 16 probes par hôte HTTP 200 : /, /menu, /order, /orders, /support, /locations/saint-leonard, /careers, /franchise, API catalogue et menu Clover, health avant/après et quatre fichiers WebP.
- Smoke Playwright du même job : desktop FR 1366 sur apex, mobile ES 390 sur www, mobile EN 390 sur apex ; locale correcte, six groupes et un choix exercés, ajout de deux portions dans le panier local puis panier vidé, en-têtes /support et /orders visibles, aucun débordement horizontal ni erreur page. Le script dit que l'ancien texte « orders open » n'était pas présent dans le DOM hydraté ; le web-crawler statique l'avait montré plus tôt. Cette différence révèle un écart crawler/hydratation à suivre, sans invalider le SHA /healthz.
- Le script a aussi trouvé dans le HTML de Saint-Léonard la référence de l'ancien DoorDash 33598081, pas 28040070. Ce test porte sur Saint-Léonard, pas sur l'attribution du DoorDash NDG.

**Conséquence :** les domaines sont accessibles, catalogue/assets/parcours local de base fonctionnent, mais le runtime backend déclaré par /healthz demeure c091 au lieu de main 3be. Cela peut être un déploiement natif retardé ou des artefacts mixtes/cache. Il n'est pas prudent d'affirmer que les nouvelles routes/reçus de PR #66 sont LIVE, même si le smoke hydraté ne retrouve pas l'ancien texte. Coolify natif n'a pas été inspecté et tous les workflows deploy GitHub associés à main 3be ont été SKIPPED.

### CI main et PR67

- Main post-merge `3be6e3b1` : CI [48674563037](https://github.com/takatakca/pppmtl/actions/runs/48674563037) SUCCESS 2/2 (build/typecheck/lint/tests + PostgreSQL schema/tenant isolation).
- PR #67 : tête courante au dernier contrôle `958610c20ef32fa6b615ab500ab49f4672fe954b`, CI exacte [48675482424](https://github.com/takatakca/pppmtl/actions/runs/48675482424) encore QUEUED/IN_PROGRESS à 18:46 HNE.
- Sur l'head précédent `2940b842`, les 21 tests PostgreSQL ciblés ont tous passé après corrections ; le job TypeScript/build a échoué uniquement au lint avec deux erreurs Prettier du fichier `durable-orders.pg.test.ts`. La tête actuelle `958610c2` inclut une correction de formatage ; seul le run 48675482424 peut la certifier.
- L'ancienne tête `73ca574b` avait échoué à deux assertions PostgreSQL : deux appels /checkouts au lieu d'un et un enregistrement FAILED écrasant une session déjà liée. Ne pas fusionner tant que la nouvelle tête n'a pas une CI entièrement verte et une revue.

### PR #68 et documentation

PR #68 a été fermée sans fusion à 18:46 HNE, conformément à sa description « Fermer sans fusion » ; les preuves sont consignées sur l'issue #37. PR #69 reste fermée sans fusion. PR #40 reste supersédée, fermée sans fusion. La mise à jour de ce journal est préparée dans PR documentaire #71, toujours draft/non fusionnée.

Aucun checkout envoyé, paiement, refund, webhook marchand, print, changement de configuration, DNS ou déploiement. Google Drive reste indisponible sur le compte Free. Production opérations reste 0/6 ; A–E ne sont pas fermées. Aucun courriel TERMINÉ.
