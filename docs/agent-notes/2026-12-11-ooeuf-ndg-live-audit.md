# Addendum — après fusion de la PR #43 (11 décembre 2026)

**État GitHub confirmé :** PR #43 est fermée et fusionnée dans main au merge commit `e286613cc65871e35b99a457d80560435e9ace7a`. La tête de PR `5f76b4bc41fe2c3e79d54767eb5242c39ac13e1e` a passé la CI exacte `48814663760` (qualité/build/typecheck/lint/tests + PostgreSQL, SUCCESS 2/2). La CI post-fusion sur `e286613cc65871e35b99a457d80560435e9ace7a` a également passé les deux jobs (`48815044660`, SUCCESS 2/2). Le diff fusionné contenait uniquement les notes et le test de garde; `src/config/brands.ts` reste le code de main et garde Uber Eats et DoorDash NDG à `live:false`.

**Déploiement :** le workflow « Deploy PPPMTL to Coolify » du merge commit a été `SKIPPED` (`48815203026`). Aucun journal ni SHA Coolify courant n'est disponible en lecture seule. Ne pas activer le workflow de secours; le mécanisme natif est historiquement documenté mais sa situation présente n'a pas été inspectée.

**Preuve publique rafraîchie :** la page OOEUF PPP apex et www garde encore les CTA Clover, Uber Eats et DoorDash dans des crawls âgés de cinq jours et d'un jour; ce n'est pas un rendu vérifié du commit fusionné. Les deux GET `/healthz` restent inaccessibles au lecteur web et le conteneur d'audit ne résout pas les hôtes : code HTTP, corps et SHA réellement servis inconnus. Clover 6280 reste une coquille JavaScript pour le lecteur public. La fiche Uber Eats ouverte aujourd'hui indique « Delivery unavailable », « Too far to deliver » et demande l'adresse de livraison pour décider de l'éligibilité; la même fiche FAQ indique globalement que le restaurant dessert Montréal. Elle indique H4B 2V5 et 16:30–03:15, en désaccord avec H3X 2B6 et 16:00–03:00 publiés par PPP. Aucun code postal de livraison approuvé ni preuve de pickup n'a été obtenu. La page DoorDash 34525477 est encore inaccessible au lecteur; le dernier contrôle officiel lisible du 10 décembre disait « OOeuf is not active ». Le snapshot DoorDash plus ancien ne l'emporte pas sur cette dernière preuve.

**Blocages propriétaires exacts :**
1. Matt / opérateur : fournir un GET strictement en lecture seule et horodaté de `/healthz` sur `pppmtl.com` et `www.pppmtl.com`, avec status, corps et SHA exact; en plus, confirmer l'état du déploiement natif Coolify et le SHA du conteneur dans son panneau/log. Comparer au main courant et vérifier les deux pages OOEUF pour la disparition des CTA non validés.
2. Opérateur marchand / Matt : confirmer dans les portails officiels que Clover 6280 sert bien le menu public, que l'ID Uber Eats NDG est bien relié à 6280 Somerled et préciser adresse/code postal de test autorisé, horaires exacts et disponibilité pickup/livraison; confirmer aussi le statut courant de DoorDash 34525477. Aucun panier/commande de test en production.
3. Administrateur ChatGPT : réactiver Google Drive. Le connecteur reste `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune note n'a été lue/écrite/synchronisée dans Drive.

**Statut demeure NON FINALISÉ.** Les notes GitHub sont mises à jour; aucun achat, commande, paiement, remboursement, modification marchand, changement DNS/secret, déploiement manuel ou email effectué.

---

# OOEUF NDG — audit public et état de livraison (11 décembre 2026, 10:25 HNE)

**Statut : NON FINALISÉ — aucune preuve de la révision réellement servie, aucun parcours marchand vérifié de bout en bout.** Audit en lecture seule, sauf synchronisation de la PR et ajout d'un test/documentation sur sa branche. Aucun panier soumis, achat, commande, paiement, remboursement, changement marchand, DNS, secret, paramètre Coolify ou email.

## Dépôt, PR et CI

- Dépôt : takatakca/pppmtl. HEAD main au contrôle : 569920ec1801d848e9746f8cebf3b4c1d3ff0599 (documentation d'audit du 11 décembre).
- CI de ce HEAD : run 48800915992 SUCCESS, deux jobs terminés : build/typecheck/lint/tests et PostgreSQL schema/tenant isolation.
- PR #43 : https://github.com/takatakca/pppmtl/pull/43. Ancienne tête dc087b220d9398caa2c6b01fda94ef748bbb1dca; comparaison à main : diverged, 20 commits devant / 36 derrière, merge-base e702685501316304b17375675988c60799dac4c0. Six chemins différaient.
- CI exacte de cette ancienne tête : run 48675947947 FAILURE. Le job PostgreSQL 149614389872 a réussi. Le job qualité 149614390392 a réussi le build Nitro et TypeScript, puis échoué au lint : src/config/brands.ts:474, Prettier demande de supprimer huit espaces. Les tests généraux ont été ignorés après cet échec.
- Risque de fusion évité : l'ancienne branche de la PR gardait Uber Eats NDG à live:true, alors que le main actuel met Uber Eats et DoorDash à live:false. Une fusion directe aurait pu réactiver Uber Eats sans preuve marchande.
- La branche PR est réalignée par un commit de fusion à deux parents (main en premier parent, ancienne tête en second) afin de préserver l'historique Lovable. L'arbre reprend le code courant de main, ajoute uniquement un test de non-réactivation des deux liens et les notes d'audit actualisées. La CI de cette nouvelle tête doit être vérifiée avant toute intégration.
- Les workflows GitHub « Deploy PPPMTL to Coolify » pour HEAD 569920e se sont terminés SKIPPED (dernier observé : run 48807153063). Le mode natif Coolify est historiquement documenté; aucun accès autorisé à son état courant, à son journal ou au SHA du conteneur n'est disponible. Ne pas activer le workflow Actions de secours : docs/DEPLOYMENT.md interdit d'utiliser simultanément les deux mécanismes.

## Source actuelle versus site public

- Dans le code main, src/config/brands.ts déclare les deux liens externes NDG masqués : Uber Eats live:false, DoorDash store 34525477 live:false. Ceci est une configuration source, pas une preuve de publication.
- Les deux hôtes de la fiche publique ont été ouverts via l'outil web : https://pppmtl.com/marques/ooeuf (crawl indiqué il y a 5 jours) et https://www.pppmtl.com/marques/ooeuf (crawl indiqué hier). Ces instantanés affichent encore les trois CTA Clover, Uber Eats et DoorDash, les heures NDG 16:00–03:00 et H3X 2B6. Leur âge ne prouve pas le HTML actuel ni la révision servie.
- GET https://pppmtl.com/healthz et https://www.pppmtl.com/healthz : lecteur web inaccessible. Le conteneur d'audit a aussi échoué en DNS (Could not resolve host) pour les deux hôtes. Statut HTTP, corps et SHA servi : INCONNUS; ce n'est pas une preuve de panne.
- Clover 6280 (https://www.clover.com/online-ordering/6280) expose seulement « You need to enable JavaScript to run this app » au lecteur public. Aucun menu interactif ni parcours de commande vérifié.
- Uber Eats O'OEUFS EXPRESS (NDG) présente des instantanés contradictoires : certains disent Delivery unavailable / demander une adresse, d'autres Delivery available. La fiche publique tierce donne 6280 Avenue Somerled, H4B 2V5 et 16:30–03:15, alors que la source interne / fiche PPP indique H3X 2B6 et 16:00–03:00. Aucune livraison réelle pour une zone précise ni pickup n'est confirmée.
- DoorDash store 34525477 a été déclaré « OOeuf is not active » lors du dernier contrôle fiable du 10 décembre; l'ouverture directe d'aujourd'hui n'a pas fourni de page lisible. Le store de remplacement 27870472 n'est pas attribué avec certitude à NDG et ne doit pas être substitué.

## Blocages exacts et prochaine action

1. Matt / opérateur Coolify : fournir un contrôle en lecture seule autorisé (ou exécuter depuis un réseau ayant accès) pour GET /healthz sur les deux hôtes, horodaté, avec statut, corps et SHA exact réellement servi; fournir le journal / état du déploiement natif pour ce SHA. Comparer au HEAD main puis refaire le contrôle des CTA sur les deux domaines. Ne pas déclencher de déploiement manuel ou de workflow de secours.
2. Opérateur marchand / Matt : confirmer depuis les panneaux officiels que Clover 6280 est actif et que la page menu / item / options se charge; confirmer le store Uber Eats NDG, le code postal exact, les heures autorisées et les zones de livraison / pickup; confirmer l'état du store DoorDash 34525477. Fournir preuve en lecture seule (capture / export), sans soumettre de panier ou de commande. Résoudre la divergence H3X 2B6 / H4B 2V5 et 16:00–03:00 / 16:30–03:15 avant de réactiver un lien.
3. GitHub : attendre le CI exact de la nouvelle tête synchronisée de la PR #43; vérifier les deux jobs, le diff et la comparaison à main. Ne fusionner que si tout est vert et si le diff conserve les deux marketplaces à live:false.
4. Administrateur ChatGPT : réactiver Google Drive. Son connecteur est DISABLED_BY_ADMIN / NOT_AVAILABLE; les notes de cette session sont GitHub seulement, pas synchronisées dans Drive.

Aucun email envoyé. Aucun canal marchand n'a été réactivé. Garder le statut NON FINALISÉ jusqu'à preuve SHA LIVE et validation marchand indépendante.

## 11 décembre 2026, 11 h 30 HNE — OOEUF NDG : CI vert, publication vérifiée partiellement, canaux marchands bloqués

**Statut : NON FINALISÉ.** Ce passage est un contrôle en lecture seule; il ne modifie pas la configuration marchand, ne déclenche aucun déploiement, ne crée aucune commande et n'envoie aucun email.

### Dépôt, source et CI
- PR [#43](https://github.com/takatakca/pppmtl/pull/43) fermée et fusionnée à `e286613cc65871e35b99a457d80560435e9ace7a`.
- `main` au contrôle : `cf2880100b03c502bc53d6a2dc852ab9ee004941`. CI exact [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) : SUCCESS, 2/2 (build/typecheck/lint/tests et PostgreSQL schema/tenant isolation).
- Workflow Deploy PPPMTL to Coolify [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) : SKIPPED. La voie Actions de secours reste désactivée; ne pas l'activer concurremment au mécanisme natif Coolify et ne pas lancer de déploiement manuel dans ce contrôle.
- Le compare GitHub de `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d` vers `cf2880100b03c502bc53d6a2dc852ab9ee004941` indique 6 commits d'avance, 0 de retard, six fichiers de documentation uniquement et aucun fichier d'application modifié. Le runtime prouvé sur c083 correspond donc au même code applicatif que le HEAD actuel; le SHA de commit complet n'est toutefois pas identique.
- `src/config/brands.ts` conserve OOEUF NDG Uber Eats UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` (`live:false`) et DoorDash store `34525477` (`live:false`). Le test `keeps OOEUF NDG Uber Eats and DoorDash links hidden until verified live` impose ces deux valeurs.

### Preuve publique GET-only — portée exacte
- [Run 48720289924, tentative 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job `150124125037`, journal horodaté `2026-12-11T16:27:22Z` (11:27:22 HNE) : les deux domaines `pppmtl.com` et `www.pppmtl.com` ont servi `/healthz` en HTTP 200, `status_ok=True`, SHA servi `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`. Les routes `/orders`, `/support/order` et `/locations/saint-leonard` sont également HTTP 200 sur chaque domaine (8/8 GET).
- **Correction de portée :** le journal porte explicitement `equals_target=False`, `MAIN_RELEASE_MATCHES_BOTH=False`, avec `target_main=84cb2f461e51fa232c97e0a03db181f88c236e1a`. Cette exécution prouve un runtime disponible et le SHA effectivement servi `c08378f...`; elle ne doit pas être décrite comme une égalité exacte avec le SHA ciblé par cette exécution. L'équivalence du code applicatif avec le `main` actuel provient séparément du compare c083→cf288, qui n'a que des fichiers de documentation.
- Cette sonde ne vérifie pas la route OOEUF `/marques/ooeuf`. L'accès web direct aux deux `/healthz` et le DNS du conteneur local échouent depuis cet environnement; ce sont des limites d'accès, pas des preuves de panne.
- Les instantanés web consultables de `/marques/ooeuf` sont datés de cinq jours (apex) et deux jours (www). Ils montrent encore les CTA Clover, Uber Eats et DoorDash, l'adresse H3X 2B6 et les horaires 16 h–3 h. Comme ils ne sont pas des réponses GET fraîches horodatées, l'état HTML actuellement servi de la fiche OOEUF reste À CONFIRMER.

### Canaux marchands — preuves consultées le 11 décembre
- [Clover 6280](https://www.clover.com/online-ordering/6280) ne retourne au lecteur public que « You need to enable JavaScript to run this app »; menu interactif, articles/options et flux d'achat non vérifiés.
- [Uber Eats O'OEUFS EXPRESS (NDG)](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg) affiche « Delivery unavailable » et « Too far to deliver » avant adresse. La fiche affiche 6280 Avenue Somerled, H4B 2V5, et 16 h 30–3 h 15; la fiche PPP/source annonce H3X 2B6 et 16 h–3 h. La FAQ générale Uber Eats qui dit que le commerce dessert Montréal ne prouve pas l'éligibilité d'une zone précise ni le pickup.
- [DoorDash store 34525477](https://www.doordash.com/en-CA/store/34525477/) affiche « OOeuf is not active » et « This restaurant ... is not available on DoorDash right now ». Ne pas substituer le store 27870472 non attribué à NDG. Garder le lien masqué.

### Blocages exacts et prochaine action
1. **Opérateur infrastructure / Coolify :** fournir un relevé strictement en lecture seule, horodaté, depuis un réseau qui résout les hôtes : GET `/healthz` et GET `/marques/ooeuf` sur apex et www, codes HTTP, SHA exact, empreinte du corps et présence/absence de chaque CTA; joindre le journal/état natif du resource Coolify `r13hz1mmbi4eeoc6ssxbvxnv` (révision/image active, état terminé/healthy). Aucun redémarrage ni déploiement demandé.
2. **Opérateur marchand / propriétaire :** confirmer depuis les portails en lecture seule que Clover 6280 présente le menu public et les options; confirmer l'adresse/postal canonique et les horaires de la fiche Uber Eats NDG, ainsi que pickup/livraison pour un code postal de test non personnel expressément approuvé; confirmer que DoorDash 34525477 est bien inactif ou le réactiver côté marchand puis fournir une preuve d'activité avant toute modification source. Résoudre explicitement H3X 2B6 vs H4B 2V5 et 16 h–3 h vs 16 h 30–3 h 15. Pas de panier soumis ni de commande.
3. **Administrateur de l'espace ChatGPT :** réactiver Google Drive. La recherche du connecteur confirme `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucune lecture, écriture ou synchronisation Drive n'a eu lieu. Après réactivation, copier la présente note dans le journal Drive existant et la relire pour vérifier.

Aucun achat, panier soumis, commande, paiement, remboursement, partage de donnée personnelle, changement marchand, DNS/secret, redémarrage/déploiement ou courriel. Garder le statut NON FINALISÉ jusqu'aux preuves fraîches de fiche OOEUF, confirmations marchandes et validation du journal Coolify.
