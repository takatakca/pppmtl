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
