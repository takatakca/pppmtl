# Po Poulet — angle C : revalidation indépendante GitHub / CI / Coolify / conformité commande

Date : 14 décembre 2026, 14 h 29 HNE (America/Toronto)  
Dépôt : takatakca/pppmtl  
Branche de suivi : docs/po-poulet-live-audit-20261210  
PR : https://github.com/takatakca/pppmtl/pull/45  
Base main vérifiée : c7b0e57e6900cb9d60186d2e18b7bbec87a8164e  
HEAD PR au contrôle : 157d50ac565964e465d42ef815b0f1d77fd9a6ba  
Statut : **NON FINALISÉ — branche documentaire seulement; production et commandes non certifiées.**

## Portée et anti-doublon

Cette note revendique l’angle C propre à Po Poulet : relecture des notes et CI par SHA, réconciliation des branches, vérification de la route publique et définition des preuves manquantes pour Coolify et la conformité d’une future commande, sans passer de commande.

La branche déjà existante de Po Poulet est celle de la PR #45. Aucun branch/claim explicitement nommé « Po Poulet angle B » n’a été trouvé dans les recherches GitHub du dépôt; les neuf commentaires de PR #45 ne portent pas de claim angle B. La PR #101 « PPP angle C » est un travail documentaire général PPP fondé sur main c7b0e57e; elle n’est pas un claim Po Poulet et n’est pas réutilisée comme preuve de Po Poulet. Aucune nouvelle branche ou PR parallèle Po Poulet n’est créée. Les tâches d’autres marques restent hors périmètre.

Les notes GitHub canoniques et les cinq notes Po Poulet déjà présentes sur la branche PR #45 ont été relues avant l’audit. Google Drive a ensuite été recontrôlé : le plugin Google Drive répond DISABLED_BY_ADMIN, installation NOT_AVAILABLE, installed=false. Les notes Drive n’ont donc pas pu être lues. Aucun accès, écriture ou sync Drive n’est revendiqué.

## Résultats vérifiés

### GitHub, PR et divergence

- Dépôt : takatakca/pppmtl; branche par défaut main.
- Main exact au contrôle : c7b0e57e6900cb9d60186d2e18b7bbec87a8164e.
- PR #45 : OPEN / DRAFT / UNMERGED; mergeable=false; base SHA encore 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; HEAD réel au contrôle 157d50ac565964e465d42ef815b0f1d77fd9a6ba.
- Le SHA demandé dans la mission, 592b89af1f404d7cf9aa4d09986a927be10efcea, a bien été recontrôlé et sa CI exacte #49234678053 est SUCCESS 2/2. Ce SHA n’est toutefois plus la tête PR actuelle.
- Le HEAD PR actuel 157d50ac565964e465d42ef815b0f1d77fd9a6ba a sa CI exacte #49245577481 SUCCESS 2/2.
- La CI de main c7b0e57e est #49299355648 SUCCESS 2/2 : Typecheck/lint/tests/server build et PostgreSQL schema/tenant isolation sont verts.
- Le compare direct main c7b0e57e → PR HEAD 157d50ac est DIVERGED, 44 commits ahead / 28 behind, merge base 97c65d2e821c1a2b92012da0aa7b48d7afa78c63. Les dix chemins de différence restent documentaires : WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE et cinq notes Po Poulet. Aucun fichier applicatif/config/test/migration n’apparaît dans ce diff.
- Ne pas fusionner, rebaser, réécrire ou fermer PR #45 sur cette base. La réconciliation avec la main actuelle doit être une décision et une opération contrôlée séparée.

### CI, diagnostic Coolify et preuve GET-only

- Diagnostic de configuration main #49299355553 : SUCCESS. Ses logs sont explicitement limités aux états de présence et ne montrent aucune valeur de secret.
- Résultat du diagnostic : COOLIFY_FALLBACK_SWITCH=false_or_unset; COOLIFY_DEPLOY_WEBHOOK_SECRET=missing; COOLIFY_API_TOKEN_SECRET=missing; COOLIFY_NATIVE_GITHUB_APP=not_exposed_to_github_actions. Le workflow indique aussi qu’aucune requête HTTP ni aucun déploiement n’est exécuté par ce diagnostic.
- Les workflows Deploy PPPMTL to Coolify liés à main retournent SKIPPED : #49299535230, #49302493952 et #49302684368. Le mode fallback GitHub Actions n’est donc pas démontré actif. Le diagnostic ne permet pas d’inférer si l’application GitHub native Coolify est installée/configurée directement dans Coolify.
- Preuve publique GET-only associée à la PR #45 : #49245577536 SKIPPED (job public-readonly). L’ancien run associé à cette branche #49234678054 est lui aussi SKIPPED. Le workflow n’autorise que workflow_dispatch sur main ou pull_request depuis la branche précise audit/ppp-p0-strict-parity-main-20261211; la branche docs/po-poulet-live-audit-20261210 ne remplit pas cette condition. SKIPPED n’est ni une preuve d’outage ni une preuve de release.
- La CI verte utilise le build/tests et un PostgreSQL CI éphémère. Les tests de tenant isolation, paiements atomiques, worker leases, commandes Clover durables et dispatch courier ne constituent pas une preuve d’exécution sur la base ou le marchand de production.

### Contrat de marque et route de commande dans le code main

- src/config/brands.ts (blob 52ef5473cb41ce9f7f987ccee17d4586f769d95d) commente explicitement « Po Poulet: Saint-Léonard only » et interdit de lier/mentionner Po Poulet NDG. La configuration Po Poulet n’autorise que le magasin Saint-Léonard; son lien DoorDash 34494017 est live:false et annoté comme ancien magasin Hochelaga inactif, à convertir seulement après validation.
- src/lib/brand/__tests__/brands.test.ts (blob 1248fe69fe4afa8b4546908c6940327cfa69f99c) vérifie que les cuisines Po Poulet sont exactement ["st-leonard"], refuse Somerled et interdit DoorDash 27982486.
- src/routes/order.tsx (blob 4e88d879782fcac0b12f491a99b6e45abd21586e) décrit la route partagée /order comme PPP Pizzeria NDG, pickup/delivery depuis 6280 Av. Somerled.
- src/context/ppp-store.tsx (blob bc06e78de13ce0dfc2c3c7c9bd45fb9754f2fb5e) initialise selectedLocationId à NDG_LOCATION_ID.
- Il existe donc une divergence structurante entre le contrat Po Poulet Saint-Léonard seulement des tests/config et la route partagée /order par défaut NDG. L’apparition publique n’est pas corrigée ici; ne pas modifier le code avant décision du propriétaire et preuve de la révision servie.

### Public LIVE, relu en GET seulement

- Homepage https://popoulet.ca/ (crawl du jour) : s’identifie « Po Poulet · Saint-Léonard », annonce 193 articles, affiche le libellé « Po Poulet NDG », une commande directe depuis la cuisine NDG sur Somerled, et annonce deux emplacements ouverts.
- /order (lien ouvert depuis la homepage) : « Commander NDG », 17 catégories, menu généraliste; le pied de page identifie pourtant Po Poulet Saint-Léonard, 5839 Rue Jean-Talon E, (450) 999-4999, tous les jours 11 h–23 h. Aucun article n’a été ajouté au panier.
- /locations : répertorie NDG, 6280 Somerled, et Saint-Léonard, 5839 Jean-Talon; les deux sont présentés comme succursales avec 11 h–23 h.
- /locations/ndg : titre de magasin « Bin Molle & Bin Dure — Notre-Dame-de-Grâce », 6280 Somerled, 11 h–23 h; mentionne d’appeler avant de commander avec Clover pour confirmer l’adresse et l’heure de ramassage.
- /locations/saint-leonard : titre de magasin « Bin Molle & Bin Dure — Saint-Léonard », 5839 Rue Jean-Talon E, H1S 1M4, (450) 999-4999, 11 h–23 h; CTA de commande téléphonique et lien Uber Eats.
- Le storefront ouvert depuis le lien Uber porte lui aussi le nom BIN MOLLE & BIN DURE (Saint-Léonard), même adresse, 11 h–23 h, catégories multiples (salades, assiettes, burgers/hot-dogs, desserts, pâtes, boissons, poutines, poulet frit, pizzas et menus PPP étendus). Le lecteur indique « Livraison non disponible » avant saisie d’une adresse. Aucune adresse n’a été saisie et aucune commande n’a été préparée. Le même lieu/adresse ne prouve pas que ce compte marchand est le storefront Po Poulet approuvé par Matt.
- Le résultat indexé ON2GO Po Poulet (crawl indiqué « last month ») mentionne 5839 Jean-Talon E, comptoir seulement / pas encore sur les applications et 09 h–23 h. Les notes précédentes rapportaient une capture directe du 11 décembre à 09 h–21 h. La page publique/source Po Poulet indique actuellement 11 h–23 h. Ces captures ne remplacent pas une confirmation récente du propriétaire; ne pas changer les heures.
- Le lecteur Web n’a pas pu obtenir /healthz ni /api/release sur les deux hôtes. Une erreur du lecteur ne constitue pas un code HTTP d’origine ni une preuve d’outage. Aucun SHA servi n’a été reçu.

## 18 cycles indépendants en lecture seule

1. Identité dépôt et branche par défaut via GitHub; cible confirmée takatakca/pppmtl.
2. État PR #45 : OPEN / DRAFT / UNMERGED / mergeable=false, base 97c65d2e.
3. SHA demandé 592b89af et exécution CI exacte #49234678053 SUCCESS 2/2.
4. Relecture PR #45 et récupération du vrai HEAD courant 157d50ac.
5. CI exacte de ce HEAD, run #49245577481 SUCCESS 2/2.
6. HEAD main exact c7b0e57e et CI #49299355648 SUCCESS 2/2.
7. Diagnostic Coolify #49299355553 et ses trois états non secrets.
8. Workflow de release GET-only #49245577536, job public-readonly SKIPPED.
9. Ancien GET-only PR #45 #49234678054, également SKIPPED.
10. Compare main→PR : 44 ahead / 28 behind, dix chemins, uniquement documentation.
11. Source src/config/brands.ts : scope Po Poulet limité à Saint-Léonard, DoorDash 34494017 live:false.
12. Test de marque : une seule cuisine st-leonard, Somerled et 27982486 refusés.
13. Route partagée src/routes/order.tsx : métadonnées de commande PPP Pizzeria NDG / 6280 Somerled.
14. État partagé src/context/ppp-store.tsx : selectedLocationId par défaut NDG_LOCATION_ID.
15. Homepage publique GET : 193 articles, libellé Po Poulet NDG, commande Somerled et deux emplacements.
16. /order publique GET : Commander NDG / 17 catégories / pied de page Po Poulet Saint-Léonard.
17. Pages /locations et /locations/ndg et /locations/saint-leonard : les deux fiches nommées Bin Molle & Bin Dure, canaux divergents.
18. Uber Eats / ON2GO : identité de storefront, heures et disponibilité non équivalentes au contrat Po Poulet; aucun panier/adresse/commande.

## Preuve manquante — Coolify

Pour chaque hôte popoulet.ca et www.popoulet.ca, l’opérateur Coolify doit transmettre un relevé horodaté, expurgé et strictement read-only :
- hôte → projet/app/resource natif et identifiant de ressource;
- image active + digest, release active, commit/container SHA réellement servi par hôte;
- état health/readiness, dernier événement de déploiement, journaux de démarrage/routage pertinents;
- résultats GET horodatés de /healthz (et /api/release si exposé) avec status HTTP d’origine, SHA et égalité apex/www;
- confirmation que le runtime correspond au commit approuvé et que le mapping du domaine mène à l’application attendue.

Le diagnostic GitHub prouve que le fallback Actions est désactivé/non configuré au moment du run, pas que Coolify natif est arrêté. Aucun accès natif, aucune preuve de release, aucun SHA runtime ou log natif n’a été obtenu dans cette session.

## Preuve manquante — conformité d’une commande sans vraie commande

Ne pas faire de commande, paiement, remboursement ou écriture marchand de production. Pour une preuve sûre, après arbitrage Matt :
- obtenir le périmètre de marque et le magasin autorisés;
- obtenir l’identité exacte du Clover/merchant account, les options/prix/mode autorisés et l’ID de marketplace exact;
- confirmer la résolution Po Poulet → Saint-Léonard → 5839 Jean-Talon → tenant/catalogue Clover; ne pas utiliser la route NDG partagée comme preuve;
- obtenir des preuves opérateur expurgées sur base production en lecture seule : configuration/role/tenant, schéma et RLS, sans lignes client ni PII;
- faire une recette dans un vrai environnement sandbox/no-charge avec produits/options représentatifs, validation de prix, refus d’article indisponible, persistance et état de commande, webhook signé/idempotent, worker/dispatch et impression idempotente; aucun débit, aucune commande réelle et aucun remboursement réel;
- demander uniquement les captures/logs expurgés qui démontrent ces états, sans secrets, tokens, cookies ou données client.

La CI verte actuelle prouve les tests automatisés sur environnements CI. Elle ne prouve ni Clover de production, ni webhook de production, ni ordre/client effectif, ni remboursement, ni imprimante/courier, ni persistance de production.

## Décision Matt et file suivante

1. Matt : confirmer si l’instruction existante « Po Poulet Saint-Léonard seulement » reste la règle. Toute seconde cuisine à NDG / 6280 Somerled requiert une autorisation explicite avant changement de source, route ou fiche.
2. Matt : confirmer les heures commerciales exactes à publier; actuellement site/source affichent 11 h–23 h, ON2GO a des captures indexées 09 h–23 h et une capture antérieure 09 h–21 h.
3. Matt : confirmer si le storefront Uber BIN MOLLE & BIN DURE (Saint-Léonard) est le merchant Po Poulet autorisé, sinon fournir l’URL/ID officiel. Confirmer l’ID DoorDash Jean-Talon. Garder 34494017 live:false jusqu’à approbation; ne jamais utiliser 27982486; 32501399 est associé à Poulet Poulet, pas à substituer.
4. Opérateur Coolify : livrer le snapshot expurgé et les GET/health/SHA ci-dessus; aucune action de déploiement/restart.
5. Après décision du propriétaire : réconcilier le routage /order et les pages de magasin dans une PR source séparée et contrôlée; tests sur branche/preview et CI exacte avant toute décision de release.
6. Workspace administrator : rendre Google Drive disponible; ensuite lire le document Po Poulet existant, le synchroniser et faire read-back. En l’état, aucune synchronisation n’est possible.
7. Réévaluer le base SHA et la divergence de PR #45 avant toute décision de merge. Ne pas fusionner ou rebaser à l’aveugle.

## Restrictions et verdict

Aucun changement source/config/test, aucune fusion, aucun déploiement, redémarrage, modification DNS, secret ou configuration de production. Aucun ajout de panier, adresse de livraison, checkout, commande, paiement, remboursement, activation marketplace, écriture Clover, ni email. Aucune donnée personnelle ou secret n’a été consulté ou partagé.

**Verdict : P0 — NON FINALISÉ.** Les CI GitHub sont vertes sur les SHA vérifiés; la preuve Coolify native et la conformité d’une commande restent absentes. Le rendu public contient encore la route NDG et des fiches Bin Molle & Bin Dure qui ne correspondent pas au contrat source/test Po Poulet Saint-Léonard seulement.


## Seconde re-vérification après publication des notes GitHub

Lecture-retour post-écriture effectuée après les commits documentaires initiaux :

- PR #45 toujours OPEN / DRAFT / UNMERGED / mergeable=false; base SHA toujours 97c65d2e821c1a2b92012da0aa7b48d7afa78c63.
- Tête de branche au read-back : 96e169052db7df604a14fc12571d232e6aaf692d (commit de mise à jour WORKLOG). PR changed_files=11.
- Compare main c7b0e57e → cette tête : DIVERGED, 53 ahead / 28 behind, merge base 97c65d2e; les onze chemins visibles restent de la documentation, sans source/config/test/migration.
- Les six fichiers relus après écriture : WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT et cette note d’angle C. Les blobs retournés sont les lectures-retours du dépôt; le WORKLOG contient l’entrée finale et les références des commits de la note et du handoff.
- La recherche Actions par le SHA 96e169052db7df604a14fc12571d232e6aaf692d et event pull_request n’a retourné aucun run au moment de cette seconde vérification. La CI verte #49245577481 appartient à l’ancien HEAD 157d50ac; la CI #49234678053 au SHA demandé 592b89af; la CI main #49299355648 au SHA c7b0e57e. Ne pas réutiliser ces succès comme une preuve de CI exacte du dernier commit documentaire.
- Drive après l’écriture GitHub : toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun outil Google Drive disponible, donc aucun read/write/sync ou read-back Drive possible.

Le statut reste **NON FINALISÉ**. Ne pas fusionner PR #45 sur sa base ancienne/divergente; ne pas déclarer le dernier commit de notes CI-vert tant que GitHub n’affiche pas un résultat exact-head.


## Dernier état de branche après le read-back (14 décembre 2026)

Après l’enregistrement de la seconde vérification, le HEAD du suivi documentaire Po Poulet est devenu e91df28f9325785ef7f6729a565f486c5eb77566 (mise à jour WORKLOG). PR #45 reste OPEN/DRAFT/UNMERGED, mergeable=false, base 97c65d2e821c1a2b92012da0aa7b48d7afa78c63. Compare main c7b0e57e → e91df28f : DIVERGED, 55 ahead / 28 behind, merge base 97c65d2e; 11 chemins tous documentaires. La recherche Actions exacte pour e91df28f avec event pull_request retourne zéro run à ce moment. Les succès #49245577481, #49234678053 et #49299355648 restent attachés à leurs SHA respectifs antérieurs, pas à e91df28f. Les commits finaux d’actualisation documentaire sont donc en attente de leur propre preuve CI exacte.
