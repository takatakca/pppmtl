# PPP Pizzeria — audit de reprise et finalisation

**Contrôle : 2026-12-13 20:17 HNE.** Dépôt canonique : [takatakca/pppmtl](https://github.com/takatakca/pppmtl), site [pppmtl.com](https://pppmtl.com/). Reprise exacte du dernier relevé du 13 décembre à 18 h 39 HNE dans le journal Drive et le ticket GitHub #37; aucun chantier dupliqué, aucun redémarrage à zéro.

## 1. Notes relues et point de départ

- GitHub : AGENTS.md, WORKLOG.md (40 premières lignes), docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/DECISIONS.md, issue [#37](https://github.com/takatakca/pppmtl/issues/37) et PR ouvertes.
- Google Drive : fiche maître **00 — FICHE MAÎTRE — PPP Pizzeria** (modifiée le 9 décembre 2026) et journal technique **2026-10-28 — PPPMTL — Relève technique menu, Clover, CI et déploiement**. Le journal technique était à la révision AIABs5-O0Bgc2atAtNQV0ctjYUOYPPfaj_86IPx1jW-e3t5HfwyEzfZ63g-zQpS1oxop6AFlnJ63Qy9m3JeFqL7rcVbrLnxdlWjbVEkkudk, dernière entrée 18 h 39 HNE.
- Dernier checkpoint : paquet de publication PR #88 préparé, sans fusion ni déploiement; les huit champs opérateur du dossier de contrôle restaient vierges; exploitation PPP 0/6.

## 2. GitHub, CI et PR

- Main : 7cc84e276b8323e09517a9ecbb91cae1c931620d. CI exacte [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) : **SUCCESS 2/2**.
- Protection : l'API GitHub retourne protected=false, contrôles obligatoires désactivés; aucun changement de règles effectué.
- PR [#88](https://github.com/takatakca/pppmtl/pull/88) : **OPEN / DRAFT / UNMERGED**, head 7c7ddeb67a328b00a54711225452eec24025d3c8, mergeable=true. Comparaison main 7cc84e27 → head : 7 commits en avance, 1 en retard; l'écart de base est documentaire. L'intégration temporaire testée utilisait les parents 7cc84e27 et 7c7ddeb6, arbre 2c49a60cee7ebfca413f1a16ee044a203d4d6e39.
- CI exacte de PR #88 [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) : **SUCCESS 2/2** (build/typecheck/lint/tests et PostgreSQL schema/tenant isolation). Résultats documentés : 345 tests Vitest généraux, 34 tests PostgreSQL isolés et 12 tests Node réussis; 21 avertissements ESLint inchangés.
- Le correctif PR #88 vérifie la disponibilité de l’article et, lorsque pertinent, celle de la succursale via isItemAvailableAt avant d’afficher le formulaire; les liens profonds/favoris vers un article indisponible affichent un avis et un retour/une alternative au lieu des contrôles Add/Choose Size. Le snapshot marque service-traiteur-noel available=false tout en conservant sa fiche, son prix 434,88 $, ses traductions et son identifiant. Les tests couvrent le composant ItemSheet, la disponibilité par succursale et le panier sauvegardé. **Ce code n'est pas en production.**
- Le workflow de déploiement associé à PR #88 [49172594068](https://github.com/takatakca/pppmtl/actions/runs/49172594068) est **SKIPPED**. Aucun événement/log natif Coolify ni image/conteneur actif n'est certifié.
- PR #85 (politique Loi 25 FR/EN/ES) reste DRAFT, revue propriétaire/juridique requise. PR #79 (parseur vocal) reste DRAFT et n'est pas raccordée au parcours de commande; ne pas la considérer comme livrée.

## 3. Vérification publique LIVE fraîche

- Rejeu ciblé de la sonde anonyme GET-only existante : [run 48892512200 / job 151324645200](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151324645200), collecte **20 h 16 min 46 s à 20 h 16 min 48 s HNE**.
- Sur pppmtl.com et www.pppmtl.com, /healthz, /orders, /support/order, /locations/saint-leonard et /marques/ooeuf : **10/10 HTTP 200**. Les deux /healthz disent status_ok=True; les deux domaines servent le même SHA ae555f102112fd0a69e0fa07660c889e158552e5.
- SHA attendu main : 7cc84e276b8323e09517a9ecbb91cae1c931620d. APEX_WWW_SHA_MATCH=True, mais MAIN_RELEASE_MATCHES_BOTH=False, PROBE_VALID=False, failures=2. **Les deux échecs sont exclusivement la non-concordance SHA sur apex et www; aucun des dix GET n'a échoué.**
- Compare Git du SHA servi vers main : 3 commits, 0 behind, uniquement des fichiers de documentation/journal (WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE, notes d'audit); aucun fichier applicatif n'a changé. Le code applicatif public correspond donc au code applicatif de main, mais le SHA Git complet de main n'est pas servi.
- Le lecteur Web a pu ouvrir /menu, mais sa capture est indexée/crawlée **il y a deux jours** : elle affichait 17 catégories, 173 produits et la succursale NDG. Les API /api/public/clover-menu et /api/mobile/v1/catalog ne sont pas accessibles par ce lecteur. Ne pas présenter ce crawl ancien comme une preuve catalogue LIVE actuelle.

## 4. Dernier état catalogue connu — 18 h 38 HNE, pas revalidé dans cette sonde

- Les lectures directes consignées à 18 h 33 et 18 h 38 indiquaient 195 articles, 18 catégories et 226 groupes d'options dans le flux Clover sur les deux domaines.
- Le catalogue mobile contenait 174 offres; 173/174 concordaient en prix, disponibilité et options. L'offre service-traiteur-noel à 434,88 $ était absente du flux Clover, mais encore commandable dans le menu/mobile. Les anciens liens clean-water et cheesecake-chocolat-chips exposaient encore des contrôles d'ajout/choix sur la version servie.
- PR #88 corrige le comportement côté code source seulement. Il faut une approbation, une intégration contrôlée, une publication au SHA exact, puis un nouveau rapprochement de flux et des liens profonds avant de déclarer ce défaut fermé.

## 5. Analyse d'un concurrent direct — Pizza Pizza

Sources officielles consultées : [commande en ligne](https://www.pizzapizza.ca/store/1/pickup), [application Google Play](https://play.google.com/store/apps/details?id=com.pizzapizza.production), [promotions](https://www.pizzapizza.ca/catalog/products/specials-11035/), [transition fidélité](https://www.pizzapizza.ca/club-11-11-program-update/).

- Parcours commande : choix livraison/ramassage et menu/prix contextualisés par adresse et succursale.
- Application : suivi de commande, répétition de la dernière commande, favoris, adresses enregistrées, commandes futures, carte/heures des restaurants et offres par notifications.
- Merchandising : offres groupées clairement mises en avant (ex. Mix & Match 19,99 $, grande pizza 3 garnitures + 3 boissons 16,25 $ dans la page consultée).
- Fidélité : Pizza Pizza annonce la fin de Club 11-11 et la transition vers un nouveau programme gratuit; les anciens soldes ne seront pas transférés. Ne pas copier les anciennes règles sans vérifier le nouveau programme.
- Opportunités PPP : renforcer la clarté succursale/adresse avant d'afficher un canal, proposer des offres groupées vérifiées par boutique, rendre le suivi et la répétition de commande visibles, et documenter clairement le statut des récompenses. Priorité absolue : exactitude du catalogue et cohérence des articles indisponibles avant toute promotion ou fidélité.

## 6. Gates restant ouverts — NON FINALISÉ

**Preuves métier en production : 0/6.**

1. PostgreSQL PPP réel : migrations 0001–0003, rôle limité ppp_app, RLS/tenant, backup et restauration réussie attestés.
2. Commande + paiement Clover réellement persistés et rapprochés après reprise.
3. Webhook de production signé HMAC, rejeu et idempotence durables attestés.
4. Remboursement rapproché dans un environnement expressément autorisé; aucune opération de remboursement effectuée ici.
5. Worker/outbox/scheduler et impression physique cuisine exactement une fois, y compris récupération après incident.
6. Preuve SMTP de remise **et réception**. Aucun courriel n'est autorisé dans ce mandat; seules des traces existantes expurgées ou un sink non délivrant peuvent être examinés.

Autres blocages :
- Coolify PPP historique : ressource r13hz1mmbi4eeoc6ssxbvxnv sur VPS2; il manque un snapshot opérateur strictement read-only et expurgé (révision/image/conteneur, readiness, Deployment/Events/Logs, migrations/RLS, backup/restore, worker/outbox, statut webhook sans secret, file imprimante, SMTP). Aucun restart, déploiement ou changement de configuration entrepris.
- Navigateur Chrome connecté : erreur exacte "Browser access requires the originating browser context. Open ChatGPT in the browser with the connected extension and try again." Une tentative list_tabs de cette passe a reproduit ce blocage. Ne pas contourner par un autre compte ou une session non autorisée.
- Autorisation : la PR #88 reste DRAFT. Les notes antérieures exigent revue/autorisation explicite de Matt pour la fusion et la mise en ligne; la présente passe n'a pas effectué de fusion, déploiement, redémarrage, mutation marchande ni activation du fallback.

## 7. Actions effectuées / non effectuées

Effectué : relecture des notes, contrôle exact main/CI/PR, revue du diff #88, sonde publique GET-only fraîche, benchmark Pizza Pizza, préparation de la relève documentaire.

Non effectué : fusion/rebase/force-push, déploiement/restart, changement Coolify/DNS/secrets, commande/panier/paiement/remboursement, modification Clover, courriel/envoi externe, achat, reset, déconnexion, accès à des données clients ou approbation de site.

**Verdict : site public répond sur les dix routes testées; SHA exact main non servi; PR #88 prête côté CI mais encore Draft/non publiée; catalogue Noël et anciens liens à corriger en production; preuves métier 0/6. PPP NON FINALISÉE à 100 %.**

— ChatGPT pour Taktak; note technique, aucune signature au nom de Matt.


## Addendum — 13 décembre 2026, 21 h 05 HNE — vérification de reprise

### CI et état GitHub
- Main confirmé `7cc84e276b8323e09517a9ecbb91cae1c931620d`; CI exacte [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) SUCCESS 2/2. API GitHub rapporte `protected=false`, contrôles requis désactivés.
- PR [#88](https://github.com/takatakca/pppmtl/pull/88) OPEN/DRAFT/UNMERGED, head `7c7ddeb67a328b00a54711225452eec24025d3c8`, CI exacte [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) SUCCESS 2/2. Compare main→head : 7 ahead / 1 behind. La comparaison inverse montre un seul commit main-only qui touche quatre documents : `docs/DEPLOYMENT.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`; aucun code applicatif dans ce delta. PR #88 contient le correctif ItemSheet/cart et le snapshot Noël `available=false`, mais rien n'est publié.
- Workflow Coolify [49172594068](https://github.com/takatakca/pppmtl/actions/runs/49172594068) SKIPPED. Main non protégé; aucun réglage modifié.

### Preuve publique fraîche
- Rejeu de la sonde anonyme GET-only [run 48892512200, attempt 36, job 151342048174](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151342048174), collecte 2026-12-14 02:05:39–02:05:41 UTC (13 décembre 21:05:39–21:05:41 HNE). Workflow `contents:read`, checkout sans credentials persistants, GET seulement.
- Deux hôtes × cinq routes : 10/10 HTTP 200. `/healthz` : `status_ok=True`, même SHA servi `ae555f102112fd0a69e0fa07660c889e158552e5`; SHA main attendu `7cc84e276b8323e09517a9ecbb91cae1c931620d`. `APEX_WWW_SHA_MATCH=True`, `MAIN_RELEASE_MATCHES_BOTH=False`, `PROBE_VALID=False failures=2`. Les deux échecs sont uniquement les comparaisons SHA. Marqueurs /orders, support, Saint-Léonard et OOEUF conformes.
- Le site répond sur les routes vérifiées, mais le SHA Git complet de main n'est pas servi. Pas de déploiement natif Coolify prouvé.

### API / catalogue — limite
- Aucune nouvelle lecture API directe n'a abouti dans cette passe : le lecteur Web n'ouvre pas les endpoints JSON et le conteneur n'a pas résolu les hôtes. Ce n'est pas une preuve de panne.
- Dernier relevé API direct connu à 18:38 HNE, non renouvelé : Clover 195 articles/18 catégories/226 groupes; mobile 174 offres, 173/174 concordantes; service-traiteur-noel 434,88 $ absent du flux mais encore commandable; anciens liens clean-water et cheesecake-chocolat-chips problématiques. À traiter comme historique, non comme état API actuel.
- Les captures Web de /menu n'étaient pas simultanées : pppmtl.com 173 produits (crawl de deux jours) et www.pppmtl.com 174 (crawl du jour); ne pas en déduire une différence LIVE.

### Concurrent et implémentation utile
- Pizza Pizza documente un menu/prix par adresse/succursale, livraison/ramassage; son application propose répétition de commande, suivi, commandes futures, adresses multiples sauvegardées et carte/heures. Sources officielles : https://www.pizzapizza.ca/store/653/delivery et https://play.google.com/store/apps/details?id=com.pizzapizza.production (mise à jour app 4 décembre 2026).
- Opportunités PPP : clarté de la succursale/adresse, disponibilité par cuisine, offres groupées contrôlées par le catalogue, suivi et répétition. Fidélité à traiter avec prudence, Pizza Pizza annonçant la transition hors Club 11-11.
- Implémentation utile déjà disponible dans PR #88 : garde de disponibilité par article/succursale et lien profond, suppression des contrôles Add/Choose Size pour les fiches indisponibles, conservation du panier mixte. CI verte, mais non publiée. Aucun deuxième correctif créé.

### Portes restantes / décision
- Production 0/6 : PostgreSQL/RLS/migrations/backup-restore; commande et paiement Clover durables; webhook HMAC/idempotence; remboursement rapproché; impression cuisine exactly-once/outbox/recovery; SMTP remis et reçu.
- Snapshot opérateur Coolify expurgé toujours absent pour `r13hz1mmbi4eeoc6ssxbvxnv`. Matt doit approuver explicitement PR #88 et la séquence de publication/retour arrière. Protection main à examiner par l'admin.
- Drive : journal technique natif mis à jour et relu à la révision `AIABs59adzcnr0IHhFTFAbWq8vo8rt71LYbGEg0TP9eVSxXzgNgR3oFVY_E9AZWLBbPJAdBwvtZgfWKj88ffgDgDAXfBmdaXyMQS4QHPgLE`. Fiche maître Markdown lue, non modifiée.

**Aucun merge, déploiement, restart, commande, paiement, remboursement, mutation Clover/marketplace, email, achat, reset, déconnexion, secret/DNS. inntime.ca non touché. PPP NON FINALISÉE À 100 %.**


## Addendum — 13 décembre 2026, 21 h 10 HNE — CI de la PR documentaire

- Tête documentaire PR #89 : `7a922a95ffe2796d6ff023e547ae912fcfe2d732`, six fichiers documentaires; PR toujours OPEN/DRAFT/UNMERGED.
- CI exacte [49196495740](https://github.com/takatakca/pppmtl/actions/runs/49196495740) : SUCCESS 2/2. Jobs Typecheck/lint/tests/server build et PostgreSQL schema/tenant isolation tous deux SUCCESS. Le workflow de preuve GET-only associé à cette PR est SKIPPED.
- Aucun changement de code applicatif, aucune fusion ni mise en ligne. Le dernier état public reste celui du job 151342048174 : 10/10 GET 200, SHA ae555f10 sur les deux hôtes et main 7cc84e27 attendu; deux échecs SHA seulement. API catalogue non revalidée, Coolify snapshot absent, production 0/6.
- Journal technique Drive mis à jour et relu à la révision `AHj4eMSXzyEuTXsHyZwfJCCFC-XTjUzbSiCk7Z-oUAwTpLK9WisAO9EHUCl4JHiU9Q7ZhRkm8pkC7wK9Rxm2O9fPylsjNnt-IFQa-r3fBPY`.

**PR #89 documentaire reste en brouillon; PPP NON FINALISÉE à 100 %.**


## Actualisation — 13 décembre 2026, contrôle public et concurrent après CI

### État technique revérifié
- Main `7cc84e276b8323e09517a9ecbb91cae1c931620d`, CI [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) SUCCESS 2/2. Le runtime `ae555f102112fd0a69e0fa07660c889e158552e5` est servi sur apex et www. Compare runtime→main : 3 commits ahead / 0 behind, sept chemins documentaires uniquement; le code applicatif est identique, mais le SHA Git complet main n'est pas attesté LIVE.
- PR #90 OPEN/DRAFT/UNMERGED, head `c3c87d99f67b7aeeff4d1e030da9ca06cb81da9c`; CI [49201955567](https://github.com/takatakca/pppmtl/actions/runs/49201955567) SUCCESS 2/2 (build, TypeScript, lint/tests, PostgreSQL 16 et isolation tenant). Audit public [49201955541](https://github.com/takatakca/pppmtl/actions/runs/49201955541) : 10/10 fixtures hors réseau, 16/16 GET anonymes HTTP 200 (health, deux API et quatre liens profonds par hôte). Clover 195/18/226, 176 associations, 173 offres attendues; catalogue mobile 174, 173/174 exactes sur chacun des deux hôtes. Les 173 offres communes ont les mêmes prix/options; l'unique écart est `service-traiteur-noel`, absent du flux Clover mais présent mobile sur apex et www. Les huit liens profonds retournent HTTP 200; ceci ne prouve pas le rendu hydraté.
- PR #88 reste OPEN/DRAFT/UNMERGED, head `7c7ddeb67a328b00a54711225452eec24025d3c8`, CI [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) SUCCESS 2/2. Son correctif de disponibilité ItemSheet/panier et du snapshot Noël est déjà prêt, sans publication. L'approbation explicite de Matt et le snapshot Coolify expurgé/rollback restent requis.
- 0/6 preuves d'exploitation : DB PostgreSQL/RLS/backup-restore; commande et paiement Clover durables; webhook signé/idempotent; remboursement; impression exactly-once/récupération; reçu SMTP remis et reçu. Resource Coolify `r13hz1mmbi4eeoc6ssxbvxnv` : snapshot read-only opérateur absent; le 503 historique n'a pas été retesté. Main non protégée. QA navigateur hydratée FR/EN/ES non faite.

### État public PPP observé
La page https://pppmtl.com/ consultée dans cette passe affiche 174 articles et 17 catégories, pickup/delivery direct, une entrée Track order, ainsi que les prix des produits vedettes. La présence du bouton Track order ne prouve pas le fonctionnement du suivi. La section Rewards précise que les points ne sont pas encore accumulés/suivis et que l'inscription n'est pas disponible; les cartes-cadeaux ne peuvent pas être achetées en ligne et les offres courriel ne sont pas disponibles. La fiche NDG affiche 6280 Av. Somerled, tous les jours 16 h–3 h. Ces faits sont distincts de la vieille fiche maître datée du 26 octobre, qui reste intacte.

### Benchmark direct actualisé — Pizza Pizza
- Succursale locale repérée : 5504 Sherbrooke O, Montréal, QC H4A 1W2.
- L'application officielle met en avant la répétition de la dernière commande, le suivi du délai de livraison, les commandes futures, les adresses sauvegardées, la carte des restaurants et les heures; la fiche iOS ajoute un assistant vocal et la personnalisation pâte/garnitures. Google Play : version mise à jour le 4 décembre 2026, 3,7/5 et environ 18,2 k avis. App Store : 4,6/5 et environ 44 k notes. Les avis Android récents évoquent un échec d'inscription/mot de passe et un état pickup qui ne se rafraîchit pas; ce sont des témoignages isolés, pas une mesure indépendante de performance.
- La page de commande Pizza Pizza indique que le menu et les prix dépendent de la succursale et demande une adresse; aucune comparaison tarifaire chiffrée fiable n'a été possible.
- L'annonce officielle indique que Club 11-11 est retiré au profit d'un nouveau programme. Une page ancienne mentionne encore 5 %, mais ne pas traiter ce taux comme l'offre actuelle ni le recopier sans confirmer le nouveau programme.
- Sources officielles : Google Play https://play.google.com/store/apps/details?id=com.pizzapizza.production ; App Store https://apps.apple.com/ca/app/pizza-pizza/id425026119 ; commande par succursale https://www.pizzapizza.ca/store/653/delivery ; transition fidélité https://www.pizzapizza.ca/club-11-11-program-update/.

### Recommandation et décision
PPP possède déjà un menu plus large et multilingue, une commande directe pickup/delivery et un point d'entrée Track order. L'avantage fonctionnel vérifiable de Pizza Pizza se situe surtout dans les commandes futures, les adresses sauvegardées et la répétition; son suivi est annoncé mais les avis montrent que l'exécution peut être imparfaite. La priorité PPP reste la vérité du catalogue et la disponibilité par cuisine (PR #88), puis un suivi fondé sur des événements durables, puis les commandes futures et la répétition avec revalidation du prix/disponibilité. La fidélité et les cartes-cadeaux ne doivent être annoncées comme actives qu'après une vraie validation d'accumulation, de rédemption et d'achat. Aucun nouveau code concurrent n'a été créé dans cette passe.


### Contrainte Supabase — vérification de disponibilité et coût
- Métadonnées d'organisation/projets seulement : une seule organisation Supabase connectée, forfait `pro`; aucun projet distinct nommé PPP n'est listé.
- Aucun `list_tables`, migration, SQL, lecture de données, création de projet, branche ou modification n'a été effectué. Le projet dashboard en région eu-west-1 n'a pas été inspecté au niveau données.
- La règle de Matt est « Supabase gratuit seulement ». L'organisation Pro n'est donc pas une cible autorisée. Ne pas la solliciter davantage, ne pas créer de projet et ne pas engager de coût. Le contrôle DB/RLS/backup-restore reste non prouvé; obtenir un environnement gratuit autorisé ou un relevé PostgreSQL/Coolify read-only expurgé de l'opérateur.


## Addendum — QA candidate #88 et état public après 22 h 11 HNE

- [QA browser isolée](https://github.com/takatakca/pppmtl/actions/runs/49203632071), job 151366684692, sur candidat exact #88 `7c7ddeb67a328b00a54711225452eec24025d3c8` : **24/24 PASS**, quatre articles × EN/FR/ES × desktop/mobile. Chromium/Playwright, serveur candidat local, réseau loopback-only, requêtes externes bloquées. Dialogues hydratés, messages, sortie, Tab/Shift+Tab, Escape, URL, panier vide et témoin 7up inspecté sans clic. La locale provient d'une fixture/session synthétique : le sélecteur de langue et la locale au premier chargement ne sont pas testés. Candidat seulement, pas une preuve LIVE ni une certification d'accessibilité complète.
- Tête PR #90 `33066825b43d5419df0d9b7f73059ea5fb15529d`; CI exacte [49203632114](https://github.com/takatakca/pppmtl/actions/runs/49203632114) SUCCESS 2/2, incluant PostgreSQL 16 et isolation tenant.
- [Probe public le plus récent](https://github.com/takatakca/pppmtl/actions/runs/49203367808), job 151365850280, 22:11 HNE : 10/10 fixtures, 16/16 GET200 sur apex/www, 173/174 exact par hôte; Noël seul écart mobile/Clover. SHA servi stable `ae555f102112fd0a69e0fa07660c889e158552e5` et toujours différent de main `7cc84e276b8323e09517a9ecbb91cae1c931620d`.
- PR #88 demeure OPEN/DRAFT/UNMERGED, non publiée. Publication conditionnée à l'approbation explicite de Matt et au snapshot Coolify/rollback expurgé. 0/6 preuves métier. QA production, sélecteur de langue, SHA exact et parité catalogue après publication restent à effectuer.
- Supabase : seule organisation connectée au forfait Pro, aucun projet PPP distinct; métadonnées uniquement, aucune requête DB ni modification. Contrainte gratuite seulement respectée.
- Le benchmark Pizza Pizza et l'observation actuelle du site PPP sont consignés dans l'addendum précédent. Aucune nouvelle modification applicative, aucun merge/deploy, commande, paiement, email ou envoi externe.
