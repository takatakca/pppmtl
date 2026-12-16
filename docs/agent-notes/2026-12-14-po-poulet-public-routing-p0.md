# Po Poulet — audit LIVE P0 : domaine, commande et magasin incohérents

Date: 14 décembre 2026, 02 h 08 HNE (America/Toronto)
Repo: takatakca/pppmtl
Main: 97c65d2e821c1a2b92012da0aa7b48d7afa78c63
Status: P0 — NON FINALISÉ. Lecture seule; aucune commande, aucun paiement et aucune modification de production.

## Preuves publiques (14 décembre)

- Homepage: https://popoulet.ca/ — identité Po Poulet / Saint-Léonard, 193 articles, 17 catégories, mais affiche également “Po Poulet NDG” et annonce une commande directe de la cuisine NDG au 6280 Av. Somerled.
- Order: https://popoulet.ca/order — titre “Commander NDG”, 17 catégories et menu généraliste; le pied de page affiche pourtant l'adresse Po Poulet Saint-Léonard (5839 Rue Jean-Talon E).
- Locations: https://popoulet.ca/locations — liste les deux emplacements, NDG 6280 Somerled et Saint-Léonard 5839 Jean-Talon E.
- Saint-Léonard: https://popoulet.ca/locations/saint-leonard — fiche nommée “Bin Molle & Bin Dure — Saint-Léonard”, 5839 Rue Jean-Talon E, H1S 1M4, (450) 999-4999, 11 h–23 h; commande téléphonique + lien Uber Eats.
- Le lien Uber Eats ouvre un storefront intitulé BIN MOLLE & BIN DURE (Saint-Léonard), à la même adresse, avec un menu élargi (salades, assiettes, burgers/hot-dogs, desserts, pâtes, boissons, poutines). Son affiliation/autorisation Po Poulet n'est pas établie.
- ON2GO Po Poulet: https://on2go.ca/restaurants/po-poulet/ — snapshot daté du 11 décembre, comptoir seulement, 09 h–21 h, informations à confirmer auprès du restaurant. Cela contredit les 11 h–23 h du site Po Poulet/source.

## Contrôle source/test

- src/config/brands.ts: popoulet.ca appartient à Po Poulet; commentaire explicite Saint-Léonard seulement; kitchens contient uniquement st-leonard; seul lien DoorDash 34494017, live:false, ancien store Hochelaga inactif, pas une approbation.
- src/lib/brand/__tests__/brands.test.ts: attend exactement ["st-leonard"], interdit DoorDash 27982486 et refuse Somerled dans le contenu Po Poulet.
- canOrderDirectly(popoulet) est faux car le brand ne contient aucune cuisine ndg. BrandStorePage ne devrait donc pas afficher de CTA direct.
- src/routes/order.tsx est la route globale PPP: métadonnées PPP Pizzeria NDG / 6280 Somerled, usePPP et useSelectedLocation. src/context/ppp-store.tsx initialise selectedLocationId sur NDG_LOCATION_ID. Ce n'est pas un checkout Po Poulet Saint-Léonard.

## Cause probable, non prouvée

La sortie publique ne correspond pas au comportement attendu par le main contrôlé. Possibilités: ancien runtime, mauvais mapping hôte/ressource/app, routage/cache intermédiaire. Aucun SHA servi, log natif ou mapping Coolify n'est disponible; ne pas conclure à la cause. Ne pas changer DNS, déployer, redémarrer ou modifier le code à l'aveugle.

## CI / déploiement / Drive

- Main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; CI 49232512427 SUCCESS 2/2.
- Coolify fallback 49232644769, 49232567793, 49232518663: SKIPPED, pas preuve de succès/échec du Coolify natif.
- main protected=false, rulesets [].
- Google Drive: DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune synchronisation possible.

## Prochaines actions précises

1. Matt: confirmer par écrit Po Poulet Saint-Léonard seulement ou autoriser explicitement NDG; confirmer les heures quotidiennes (11–23 site/source vs 09–21 ON2GO); confirmer si BIN MOLLE & BIN DURE Uber Eats est le storefront Po Poulet officiellement approuvé, sinon fournir l'URL/ID exact; confirmer ID DoorDash autorisé. 34494017 reste live:false; 27982486 interdit; 32501399 est une autre marque.
2. Opérateur Coolify: transmettre un export expurgé, strictement read-only, liant popoulet.ca et www.popoulet.ca à l'application/ressource native, avec image/digest, SHA/conteneur servi par hôte, release active, health/readiness, derniers events/logs; plus GET horodaté /healthz sur apex et www si exposé. Aucun secret, token, cookie ou donnée client; aucun deploy/restart/DNS.
3. Workspace admin: restaurer le connecteur Drive, puis mettre à jour le document Po Poulet existant et vérifier par read-back.
4. Toute E2E marchand nécessite une autorisation distincte et un sandbox sans débit; aucune commande réelle.

Aucune modification code/test, storefront, flag, heure, prix, DNS, secret ou production; aucun panier, checkout, achat, commande, paiement, remboursement, déploiement, redémarrage ou courriel. Aucun Drive read/write/sync.

**Verdict: P0 — NON FINALISÉ.**

## 14 décembre 2026, 03 h 26 HNE — cycle 1 : GitHub, source et nouvelle lecture publique

**Statut inchangé : P0 NON FINALISÉ.** Cette passe est GET-only et documentaire; elle ne certifie ni le SHA LIVE ni les canaux marchands.

- PR #45 relue sur la tête 592b89af1f404d7cf9aa4d09986a927be10efcea: OPEN / DRAFT / UNMERGED / mergeable=true; base 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; branche 36 commits ahead / 0 behind, merge base = main, exactement 10 chemins documentaires et aucun chemin source/app/test/migration.
- CI exacte de la tête relue : [49234678053](https://github.com/takatakca/pppmtl/actions/runs/49234678053) COMPLETED SUCCESS 2/2. Les deux jobs, « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation », ont toutes leurs étapes en SUCCESS, incluant build Nitro, TypeScript, lint, tests de sécurité/commande/marque/intégration et contrôles PostgreSQL en transaction READ ONLY. CI exacte de main [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2. Fallbacks Coolify 49232644769 / 49232567793 / 49232518663 SKIPPED; release probe sur branche [49234678054](https://github.com/takatakca/pppmtl/actions/runs/49234678054) SKIPPED. SKIPPED n'est ni une preuve de panne ni de déploiement natif.
- Nouvelle lecture publique du jour, homepage [popoulet.ca](https://popoulet.ca/): titre « Po Poulet · Saint-Léonard », 193 articles; même page cite « Po Poulet NDG » et promet une commande directe de la cuisine NDG au 6280 Av. Somerled; deux succursales sont annoncées ouvertes. Les liens d'emplacement chargés aujourd'hui montrent Notre-Dame-de-Grâce / 6280 Somerled et Saint-Léonard / 5839 Jean-Talon, mais les titres des deux fiches sont « Bin Molle & Bin Dure ». La fiche Saint-Léonard offre « Commander par téléphone », pas un checkout local.
- Contrôle source main : src/config/brands.ts déclare Po Poulet Saint-Léonard seulement; le test src/lib/brand/__tests__/brands.test.ts exige uniquement st-leonard, rejette Somerled et l'ID DoorDash 27982486; src/routes/order.tsx décrit PPP Pizzeria NDG / 6280 Somerled et le state partagé initialise NDG_LOCATION_ID. L'écart du rendu public par rapport au contrat source est donc reproduit; la cause runtime/mapping n'est pas identifiée.
- /healthz, /api/release, www.popoulet.ca et www.popoulet.ca/healthz n'ont pas pu être lus par le lecteur web. Ce sont des échecs d'accès du lecteur, pas des codes HTTP d'origine et pas une preuve d'outage. Aucun SHA servi, image/digest ou journal Coolify n'est obtenu.
- L'essai de coordination sur foodhubca#105 a été refusé par GitHub, HTTP 403 : « Commenting is disabled on issues with more than 2500 comments ». Aucun commentaire de claim n'a donc été publié sur ce tableau.
- Découverte Drive actuelle : plugin google-drive, status DISABLED_BY_ADMIN, installation NOT_AVAILABLE, installed=false; aucune action Drive n'est exposée dans les outils disponibles. Aucun read/write/sync.

**Actions restantes (externes) :** Matt doit confirmer officiellement le périmètre Po Poulet (Saint-Léonard uniquement ou nouvelle approbation explicite de NDG), les heures (11–23 vs snapshot ON2GO 09–21), le storefront Uber autorisé et l'ID DoorDash Jean-Talon. L'opérateur doit fournir le relevé Coolify horodaté, expurgé et strictement read-only (host→resource/app, image/digest, SHA/conteneur par hôte, release, readiness, events/logs, GET /healthz). L'administrateur Workspace doit lever le blocage Drive. Aucun changement de code, listing, canal, heure, DNS, secret, déploiement, redémarrage, commande, paiement ou email.


## 14 décembre 2026, 03 h 28 HNE — cycle 2 : ordre public et identité des liens Uber Eats

**P0 toujours NON FINALISÉ; aucune transaction ni action marchand effectuée.**

- La route publique [popoulet.ca/order](https://popoulet.ca/order), relue aujourd'hui via le lien de la fiche Saint-Léonard, affiche explicitement « Commander NDG », 17 catégories et un menu généraliste. Le pied de page identifie pourtant Po Poulet Saint-Léonard, 5839 Rue Jean-Talon E, avec CTA d'appel; aucun parcours de commande Po Poulet local au 5839 n'est démontré.
- La fiche [NDG](https://popoulet.ca/locations/ndg) est intitulée « Bin Molle & Bin Dure — Notre-Dame-de-Grâce », à 6280 Av. Somerled; son lien Uber ouvre le storefront [BIN MOLLE & BIN DURE (NDG)](https://www.ubereats.com/ca-fr/store/bin-molle-%26-bin-dure-ndg/PKSawftMVi2wZgOJh18k6w). La page Uber indique 6280 Avenue Somerled, un menu de nombreuses catégories (desserts, plats, burgers, pâtes, salades, pizzas, poutines, sous-marins, poulet frit) et 16 h 30–03 h 15. Ce nom n'est pas une preuve d'approbation comme storefront Po Poulet.
- La fiche [Saint-Léonard](https://popoulet.ca/locations/saint-leonard) est intitulée « Bin Molle & Bin Dure — Saint-Léonard », 5839 Rue Jean-Talon E, 11 h–23 h; la commande offerte est téléphonique et le lien Uber ouvre [BIN MOLLE & BIN DURE (Saint-Léonard)](https://www.ubereats.com/ca-fr/store/bin-molle-%26-bin-dure-saint-leonard/dlawVUjRX0ampyoNI2aMCw). Cette page Uber porte le même nom, affiche le 5839 Jean-Talon, 11 h–23 h, un onglet Ramassage et « Livraison non disponible » tant qu'une adresse de livraison n'est pas saisie. Aucun code postal/adresse de client n'a été saisi; aucun panier, checkout, achat, commande ou paiement n'a été tenté.
- Les pages Uber NDG et Saint-Léonard réutilisent un menu étendu PPP/Bin Molle & Bin Dure, ce qui renforce l'ambiguïté de marque. Le partage de l'adresse n'établit ni le titulaire du compte ni l'approbation du propriétaire. Ne pas assimiler ces listings à Po Poulet avant confirmation écrite de Matt.
- Le contrat source main n'a pas changé : Po Poulet est limité à st-leonard; le test interdit NDG/Somerled et DoorDash 27982486; DoorDash 34494017 reste live:false. Les heures ON2GO antérieurement vues (09–21, comptoir seulement, snapshot du 11 déc.) demeurent à arbitrer face au 11–23 public/source.
- L'accès à /healthz, /api/release, www et Coolify natif reste non obtenu; aucune preuve du SHA servi ni de l'image/digest. La recherche de connecteur Coolify n'a trouvé aucun connecteur Coolify; aucun compte/outil d'hébergement n'est connecté dans cet environnement. Ne pas remplacer par Railway/Render ni entreprendre un déploiement.

**Prochaine étape externe :** Matt confirme l'identité exacte du marchand Uber approuvé pour 5839, l'ID DoorDash Jean-Talon, le périmètre de marque et les heures. L'opérateur fournit le relevé Coolify read-only exigé dans l'audit. Aucune action marchand, aucune activation ni changement de canal.

## 14 décembre 2026, 03 h 31 HNE — cycle 3 : intégrations, accès opérateur et blocages exacts

**Verdict toujours P0 — BLOQUÉ / NON FINALISÉ.** Cette vérification n'autorise aucune modification de production.

- PR #45 reste OPEN / DRAFT / UNMERGED; HEAD vérifié avant la note : e2721ec10c28b5d40fc7530cf489e9be34045056; base main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; 10 chemins modifiés, tous documentaires. Le dernier contrôle CI exact visible pour cette tête est [49244673929](https://github.com/takatakca/pppmtl/actions/runs/49244673929), état PENDING; le runner GET-only [49244673939](https://github.com/takatakca/pppmtl/actions/runs/49244673939) est SKIPPED. Aucun résultat terminal CI n'est encore disponible pour le HEAD e2721ec au moment de ce contrôle.
- Google Drive re-découvert par Plugin Management : exact DISABLED_BY_ADMIN; installation NOT_AVAILABLE; installed=false. Aucun outil Google Drive accessible; impossible de relire, modifier ou synchroniser le document Drive Po Poulet. Ceci est le blocage exact, pas un refus d'accès de fichier isolé.
- Recherche des intégrations Coolify : aucun connecteur Coolify disponible; les résultats ne contiennent que Railway, Floot, Render, Vercel, Lovable, Firebase, etc. Aucun n'a été substitué. Le lecteur web ne peut toujours pas ouvrir https://popoulet.ca/healthz, https://www.popoulet.ca/, https://www.popoulet.ca/healthz ni https://popoulet.ca/api/release; ces tentatives ne retournent pas de status HTTP d'origine. Aucun SHA servi, digest, ressource active ou logs natifs obtenus.
- API GitHub /branches/main/protection renvoie HTTP 403 exactement : Resource not accessible by integration; API /rulesets renvoie []. Aucun paramètre de protection n'a été changé.
- Le tableau partagé foodhubca#105 reste non commentable par ce connecteur : HTTP 403 Commenting is disabled on issues with more than 2500 comments. Aucun claim de travail n'est publié sur ce tableau.
- Réconciliation publique/source reste impossible sans l'opérateur et l'arbitrage du propriétaire : popoulet.ca/order cible NDG alors que le footer dit Po Poulet SL; les fiches et liens Uber portent Bin Molle & Bin Dure, et le lien SL ouvre le storefront de cette marque. Source main/test Po Poulet SL-only; DoorDash 27982486 est interdit; 34494017 demeure live:false. Aucun changement marchand, panier, checkout, commande, paiement ou adresse client.

**Prochaines étapes précises et affectées :** (1) administrateur Workspace réactive/rend installable Google Drive; ensuite copier dans le journal Po Poulet existant et faire read-back; (2) opérateur Coolify remet un relevé expurgé, horodaté et strictement read-only de mapping hôte→app/resource, projet/resource ID, image+digest, SHA/conteneur par hostname, release active, readiness, events/logs et GET /healthz apex/www; (3) Matt confirme par écrit le scope de marque (SL seul ou NDG autorisé), heures officielles, storefront Uber approuvé, ID DoorDash Jean-Talon. Aucun deploy/restart/DNS/secret/commande/paiement/email.


## Po Poulet — cycle 4 : nouvelle preuve publique et cohérence source (14 décembre 2026, 03 h 34 HNE)

**P0 NON FINALISÉ — aucun changement applicatif ou marchand.** La relecture publique du 14 décembre confirme que le rendu apex reste incohérent avec le contrat de marque dans main : la page d'accueil affiche 193 articles, mentionne « Po Poulet NDG » et promet une commande directe depuis Somerled; `/order` affiche « Commander NDG » et 17 catégories, alors que le pied de page identifie Po Poulet Saint-Léonard au 5839 Jean-Talon; les fiches NDG et Saint-Léonard sont nommées « Bin Molle & Bin Dure ». Le lien Uber de Saint-Léonard mène bien à un storefront du même nom, à l'adresse du 5839, 11 h–23 h; le site indique « Livraison non disponible » et demande de saisir une adresse, ce qui n'a pas été fait. Aucun panier, checkout, adresse, commande ou paiement n'a été tenté.

Source/test main (inchangés sur la branche) : Po Poulet est configuré Saint-Léonard seulement; le test refuse NDG/Somerled et DoorDash 27982486; DoorDash 34494017 demeure `live:false`. La divergence du site public demeure réelle; la cause de runtime/domaine n'est pas prouvée.

- PR #45 : OPEN / DRAFT / UNMERGED; tête avant ce cycle `a21c4a6a29994024c768aa8356f294b1171e7bab`; main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; compare 43 ahead / 0 behind, 10 chemins documentaires, aucun code/config/test/migration modifié.
- CI exacte sur la tête avant ce cycle : [49245142970](https://github.com/takatakca/pppmtl/actions/runs/49245142970) COMPLETED SUCCESS 2/2. La CI du commit de contenu cycle 3 [49245113003](https://github.com/takatakca/pppmtl/actions/runs/49245113003) est également SUCCESS 2/2. Release proof de la PR [49245142917](https://github.com/takatakca/pppmtl/actions/runs/49245142917) SKIPPED par la condition de branche du workflow.
- Les fallbacks Coolify main [49245249607](https://github.com/takatakca/pppmtl/actions/runs/49245249607) et [49245209172](https://github.com/takatakca/pppmtl/actions/runs/49245209172) sont SKIPPED. Ce statut n'atteste ni la réussite ni l'échec du déploiement natif Coolify.
- Nouvelle tentative de lecture de `/healthz`, `www.popoulet.ca`, `www.popoulet.ca/healthz` et `/api/release` : indisponibles au lecteur Web, sans code HTTP d'origine ni SHA servi. Il ne s'agit pas d'une preuve d'outage. Aucun relevé opérateur Coolify.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; synchronisation impossible. La branche main demeure non protégée (`protected=false`); la lecture du endpoint branch-protection renvoie 403 « Resource not accessible by integration »; aucun changement de protection.

**Décisions externes toujours requises :** Matt confirme le périmètre Po Poulet (SL seul ou NDG expressément autorisé), les heures officielles (site/source 11–23 vs snapshot ON2GO 09–21), le storefront Uber approuvé au 5839 et l'ID DoorDash Jean-Talon. L'opérateur Coolify fournit un relevé horodaté, expurgé et strictement read-only : hôte→app/ressource, image/digest, SHA/conteneur par hostname, release active, readiness, events/logs, GET /healthz apex/www. L'administrateur Workspace rétablit Drive pour synchroniser le document existant et confirmer par read-back. Aucun déploiement, redémarrage, DNS, secret, activation marchand, commande, paiement ou courriel.
