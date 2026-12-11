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


## 11 décembre 2026, 11 h 40 HNE — vérification LIVE fraîche et nuance du footer

### Fiche OOEUF sur les deux domaines
- Ouverture web aujourd'hui de [https://pppmtl.com/marques/ooeuf](https://pppmtl.com/marques/ooeuf) et [https://www.pppmtl.com/marques/ooeuf](https://www.pppmtl.com/marques/ooeuf). Dans le bloc principal de la fiche OOEUF, le seul bouton de commande rendu est « Order online » vers Clover 6280; aucun bouton marketplace propre à OOEUF n'apparaît dans le haut de fiche. La fiche affiche NDG 16:00–03:00 et adresse 6280 Av Somerled, H3X 2B6.
- **Nuance importante après inspection du footer :** le footer partagé du site PPP conserve des liens globaux PPP Direct, Uber Eats, DoorDash et SkipTheDishes. Le lien Uber Eats du footer ouvre [PPP Pizzeria (NDG)](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q), et le lien DoorDash ouvre [PPP Pizzeria](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/), PAS le marchand OOEUF. Il faut donc distinguer le CTA de la fiche OOEUF (Clover uniquement) de ces liens globaux du footer parent. Ils peuvent prêter à confusion s'ils sont interprétés comme canaux OOEUF. Prochaine décision owner : confirmer s'il faut masquer le bloc Order partagé sur les pages /marques/$brandId, ou l'annoter explicitement comme commande de PPP Pizzeria / marque sœur. Aucun changement UX effectué sans décision owner.
- Le lien Clover 6280 mène à une coquille JS (« You need to enable JavaScript to run this app ») au lecteur web; le menu interactif, les options et un flux de commande sans soumission ne sont pas certifiés.
- [Uber Eats OOEUFS EXPRESS NDG](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg) affiche « Delivery unavailable », adresse H4B 2V5 et 16:30–03:15; PPP affiche H3X 2B6 et 16:00–03:00. La livraison est conditionnée à la saisie d'une adresse; aucune adresse personnelle n'a été saisie. [DoorDash 34525477](https://www.doordash.com/en-CA/store/34525477/) affiche « OOeuf is not active ». Uber Eats et DoorDash demeurent `live:false` dans la configuration, protégés par le test de non-réactivation.

### Runtime, main et CI
- [Sonde GET-only, run 48720289924 tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job `150130884025`, exécutée à 2026-12-11 16:37:26Z (11:37:26 HNE) : sur `pppmtl.com` et `www.pppmtl.com`, `/healthz` HTTP 200, `status_ok=True`, SHA servi `78202d4b8bbce17d3124b359603eeea0d3958dea`; `/orders`, `/support/order` et `/locations/saint-leonard` HTTP 200 pour chacun des deux hôtes (8/8 GET 200). Le HTML SSR `/orders` porte `my_orders_in_html=True`; aucune commande ni lookup authentifié n'a été exécuté.
- Le job note toujours `equals_target=False`, `MAIN_RELEASE_MATCHES_BOTH=False`, car le script d'audit utilise `target_main=84cb2f461e51fa232c97e0a03db181f88c236e1a`, ancien SHA cible. Le comparatif GitHub `78202d4...` → main `c3ae16f619436a7a34bd593b9f3c09ae863f4786` montre 5 commits d'avance / 0 derrière, sept fichiers modifiés, tous documentaires, aucun fichier applicatif. La version de code applicatif actuellement servie est donc celle de main; le SHA complet runtime n'est pas égal au HEAD.
- Main HEAD contrôlé `c3ae16f619436a7a34bd593b9f3c09ae863f4786`. Son CI exact [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) est encore `pending`, sans jobs visibles lors du dernier contrôle. Le CI précédent `7e919ef...` [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) est SUCCESS 2/2. Les déploiements du HEAD 7e919 [48827285192](https://github.com/takatakca/pppmtl/actions/runs/48827285192), [48827245880](https://github.com/takatakca/pppmtl/actions/runs/48827137037) et [48827137037](https://github.com/takatakca/pppmtl/actions/runs/48827137037) sont SKIPPED; l'état Coolify natif pour le HEAD actuel n'est pas accessible ici.

### Actions exactes bloquées
1. **Owner / produit PPP :** décider si les liens de footer globaux PPP Direct/Uber Eats/DoorDash/Skip doivent être masqués ou explicitement étiquetés comme destinations PPP Pizzeria dans la page brand OOEUF `/marques/ooeuf`. Les deux liens marketplace observés conduisent à PPP Pizzeria, pas OOEUF; ne pas les présenter comme preuves de canaux OOEUF.
2. **Opérateur infrastructure / Coolify :** fournir depuis son réseau un GET horodaté de `/healthz` et `/marques/ooeuf` sur apex et www, avec HTTP status, SHA runtime et SHA/hash du corps, et état/logs natifs du resource `r13hz1mmbi4eeoc6ssxbvxnv`. Ne pas redémarrer ni déployer.
3. **Opérateur marchand / Matt :** confirmer le menu/options Clover 6280; résoudre l'adresse / heures Uber et confirmer pickup/livraison avec une zone de test non personnelle approuvée; confirmer DoorDash 34525477. Garder marketplaces `live:false` avant preuve positive.
4. **Administrateur ChatGPT :** Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture, écriture ni synchronisation. Après activation admin, copier l'audit dans le journal Drive PPP existant et relire.

Statut OOEUF **NON FINALISÉ**. Aucun achat, panier soumis, commande, paiement, remboursement, donnée personnelle partagée, modification marchand, DNS/secret, redémarrage/déploiement ou courriel.


## 11 décembre 2026, 11 h 44 HNE — contrôle final de ce passage

- Main HEAD exact : `6871ec8c5b7a0475735f27ab0abe18099a3b73c2` (commit documentaire d'audit).
- CI exact sur ce HEAD : [48828135964](https://github.com/takatakca/pppmtl/actions/runs/48828135964), **SUCCESS 2/2**. Les jobs « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation » sont terminés avec succès.
- Déploiement associé : [48828226473](https://github.com/takatakca/pppmtl/actions/runs/48828226473), **SKIPPED**. Le déploiement natif Coolify reste à confirmer par l'opérateur; aucune action de déploiement n'a été lancée.
- Comparaison du runtime prouvé `78202d4b8bbce17d3124b359603eeea0d3958dea` à ce HEAD : 7 commits ahead / 0 behind, huit chemins modifiés et tous de documentation; aucun fichier applicatif ne change. Le code public servi est donc identique au code applicatif courant de main, mais le SHA complet n'est pas égal au HEAD.
- La sonde publique [48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924) confirme 8/8 GET HTTP 200 sur apex et www, `/healthz` au SHA `78202d4...`; elle n'a pas interrogé `/marques/ooeuf`. Le lecteur web a ouvert aujourd'hui les deux fiches OOEUF : CTA principal Clover uniquement; le footer PPP commun possède encore un groupe de liens PPP Direct/Uber Eats/DoorDash/Skip. Les liens Uber et DoorDash vérifiés dans ce footer pointent vers PPP Pizzeria, pas OOEUF.
- Clover demeure JS-only au lecteur; Uber Eats OOEUF NDG est « Delivery unavailable » et l'adresse/les heures divergent (H4B 2V5 / 16:30–03:15 versus H3X 2B6 / 16:00–03:00 sur PPP); DoorDash 34525477 annonce « OOeuf is not active ». Uber/DoorDash OOEUF restent `live:false` dans le source et test.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune note Drive n'a été lue, écrite ou synchronisée.

**Actions qui restent bloquantes avant 100 % :** (1) owner PPP : décider si le groupe Order du footer partagé doit être masqué ou étiqueté comme destinations PPP Pizzeria sur la fiche brand OOEUF; (2) opérateur Coolify : fournir état/logs read-only du resource `r13hz1mmbi4eeoc6ssxbvxnv` et GET horodaté `/healthz` + `/marques/ooeuf` sur apex/www avec SHA, statut et hash de réponse; (3) opérateur marchand : confirmer menu/options Clover 6280, adresse/heures/canaux pickup+delivery Uber avec zone de test non personnelle approuvée, et statut DoorDash 34525477; (4) administrateur ChatGPT : réactiver Drive puis synchroniser et relire le journal. Ne pas réactiver les liens Uber/DD avant preuves merchant positives.

Statut : **OOEUF NDG NON FINALISÉ**. Aucun achat, panier soumis, commande, paiement, remboursement, donnée personnelle partagée, modification marchand, DNS/secret, redémarrage/déploiement ou courriel.


## 11 décembre 2026 — reprise : preuve LIVE et CI revalidés (12:20 HNE)

### Dépôt / PR / CI / déploiement
- `main` au contrôle : `94184988c0da0b6f1196c38b20344e12931eaa16`, commit `docs(ppp): log 12:20 exact live SHA and final blockers`.
- PR [#43](https://github.com/takatakca/pppmtl/pull/43) : fermée et fusionnée à `e286613cc65871e35b99a457d80560435e9ace7a`. Aucun PR OOEUF ouvert; PR #79 (parseur vocal) et #45 (Po Poulet) sont d'autres sujets en brouillon.
- CI exact du HEAD courant [48835312427](https://github.com/takatakca/pppmtl/actions/runs/48835312427) : **SUCCESS 2/2** (qualité/build/tests et PostgreSQL schema/tenant isolation).
- Workflow de déploiement exact du HEAD [48835555915](https://github.com/takatakca/pppmtl/actions/runs/48835555915) : **SKIPPED**. Le mécanisme natif Coolify demeure inaccessible; aucune action de déploiement/redémarrage n'est autorisée ou effectuée dans ce passage.
- Le compare GitHub de la révision publique `07a81de39dd5f0c28af99d144a74cd3ee569e131` à `main` courant indique **2 commits d'avance / 0 derrière**, uniquement `WORKLOG.md` et `docs/agent-notes/2026-12-11-ppp-finalization-live-followup.md` modifiés. Ce sont des documents : aucun fichier applicatif n'a changé. Le runtime public a donc le même code applicatif que le main actuel, bien que son SHA complet soit 2 commits derrière.

### Preuve publique anonyme GET-only
- Run [48720289924, tentative 14](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/14), job `150159437809`, exécuté le 11 décembre à 12:20:06–12:20:07 HNE. Sur `pppmtl.com` et `www.pppmtl.com`, `/healthz` retourne HTTP 200, `status_ok=True`, SHA servi exactement `07a81de39dd5f0c28af99d144a74cd3ee569e131`. Les routes `/orders`, `/support/order` et `/locations/saint-leonard` retournent aussi HTTP 200 sur chacun des deux hôtes : **8/8 GET 200**, `PROBE_VALID=True`, `failures=0`.
- Le log affiche encore `equals_target=False` et `MAIN_RELEASE_MATCHES_BOTH=False`, car le script de ce workflow compare à un SHA historique codé en dur `84cb2f461e51fa232c97e0a03db181f88c236e1a`. Ne pas prendre ce booléen obsolète pour l'état réel : les deux champs `served=` lisibles dans le log sont bien le SHA `07a81de...`; le compare GitHub vers main actuel confirme uniquement 2 commits/fichiers documentaires.
- Cette sonde ne visite pas l'URL `/marques/ooeuf`; la fiche OOEUF est contrôlée séparément ci-dessous par ouverture web. Le lecteur web ne peut pas lire directement `/healthz`, la preuve santé provient du runner GET-only.

### Fiche publique OOEUF et liens du footer
- Les pages [apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) ont été ouvertes aujourd'hui. Le haut de la fiche affiche un seul CTA « Order online » qui ouvre Clover 6280, aucun bouton marketplace OOEUF dans le bloc principal. La page affiche Big Matt à 10,00 $, adresse NDG H3X 2B6 et heures 16:00–03:00.
- Le footer commun PPP affiche cependant PPP Direct, Uber Eats, DoorDash et Skip. Clic de vérification sans commande : le lien Uber ouvre **PPP Pizzeria (NDG)**, et le lien DoorDash ouvre **PPP Pizzeria - Montréal**; ces destinations ne sont pas des preuves de canaux OOEUF. Le propriétaire PPP doit décider de masquer ce groupe dans les pages franchise ou d'ajouter une étiquette claire « canaux PPP Pizzeria ». Aucun changement UX n'a été fait sans cette décision.
- [Clover 6280](https://www.clover.com/online-ordering/6280) retourne au lecteur uniquement « You need to enable JavaScript to run this app ». Cela ne prouve pas que Clover est hors service; menu interactif, options, panier et parcours de commande non vérifiés.

### Plateformes marchandes : divergences à faire trancher
- [Uber Eats OOEUFS EXPRESS (NDG)](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg) : affichage actuel « Delivery unavailable », adresse `6280 Avenue Somerled, H4B 2V5`, heures `16:30–03:15` et onglets Delivery/Pickup (aucun test pickup ou checkout fait). Son catalogue public inclut pizzas, pitas et combos, en plus des burgers; son Big Matt est à **12,00 $** alors que le site OOEUF affiche **10,00 $**. Cela ne permet pas de prouver que la boutique Uber est le menu officiel du point de vente OOEUF NDG. Aucun code postal personnel n'a été entré.
- Le lien public OOEUF affiche H3X 2B6 et 16:00–03:00. L'adresse, l'horaire et les prix diffèrent de la fiche Uber; maintenir Uber Eats à `live:false` jusqu'à confirmation écrite/portail du marchand.
- DoorDash store `34525477` : le contrôle public direct de ce passage est inaccessible au lecteur (erreur d'ouverture). Le dernier contrôle officiel lisible du 10 décembre disait « OOeuf is not active »; ne pas prétendre avoir une nouvelle confirmation le 11 décembre. Le source garde `live:false` et le test empêche sa réactivation. Ne pas substituer le store `27870472`, non attribué à NDG.
- Le code source actuel garde Uber Eats NDG UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash `34525477` à `live:false`; le test `keeps OOEUF NDG Uber Eats and DoorDash links hidden until verified live` l'impose.

### Blocages exacts / action suivante
1. **Propriétaire PPP (UX footer)** : décider par écrit si les liens de footer PPP Direct/Uber/DoorDash/Skip doivent être supprimés ou annotés « PPP Pizzeria » sur les pages OOEUF. Ces destinations sont celles de PPP, pas d'OOEUF. Aucun changement sans décision.
2. **Matt / opérateur marchand** : depuis le portail marchand, confirmer que Clover store 6280 correspond à OOEUF NDG et que son menu + modificateurs sont actifs; fournir l'adresse et l'horaire canoniques; confirmer que l'Uber UUID/slug `ooeufs-express-ndg` est bien le même point de vente et expliquer catalogue/prix Big Matt 12,00 $ vs 10,00 $, H4B vs H3X et 16:30–03:15 vs 16:00–03:00; confirmer pickup/livraison pour un code postal de test non personnel expressément approuvé; confirmer DoorDash 34525477. Pas de panier/commande.
3. **Opérateur infrastructure / Coolify** : fournir un relevé strictement read-only du resource `r13hz1mmbi4eeoc6ssxbvxnv` (révision/conteneur/image, ready/healthy, journal et événement de déploiement natif), ainsi que GET horodaté de `/healthz` et `/marques/ooeuf` sur apex et www avec HTTP, SHA servi et empreinte des réponses. Ne pas redémarrer ou déployer.
4. **Administrateur Google Workspace / ChatGPT** : Google Drive est toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. L'admin doit réactiver le connecteur; seulement ensuite copier l'audit dans le journal Drive existant et relire pour valider. Aucune lecture/écriture/synchronisation Drive n'a eu lieu.

Statut **OOEUF NDG NON FINALISÉ** : CI verte et code applicatif LIVE par filiation; boutique Clover et canaux Uber/DD non prouvés; déploiement natif et état Coolify non accessibles; décision propriétaire pour footer; Drive indisponible. Aucun achat, panier soumis, commande, paiement, remboursement, PII, changement marchand, DNS/secrets, redémarrage/déploiement ou courriel.


## 11 décembre 2026, 12 h 50 HNE — reprise OOEUF NDG : revalidation GitHub + LIVE

**Statut : OOEUF NDG NON FINALISÉ.** Contrôles faits en lecture seule; aucune action marchand, commande, panier, paiement, remboursement, courriel, partage de donnée personnelle, modification DNS/secret, redémarrage ou déploiement.

### GitHub / CI / runtime

- Main HEAD : 19db9634640fc46c8e32ca1d9c67794403c487ea (12:46:23 HNE). CI exact [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) : **SUCCESS 2/2**; qualité/build/typecheck/lint/tests et PostgreSQL schema/tenant isolation sont verts.
- Déploiement Coolify exact [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) : **SKIPPED**; job deploy ignoré. Aucun journal ni snapshot natif Coolify disponible ici; ne pas déclarer le HEAD déployé.
- PR [#43](https://github.com/takatakca/pppmtl/pull/43) OOEUF : **CLOSED / MERGED**, merge commit e286613cc65871e35b99a457d80560435e9ace7a. PR ouverts : [#79](https://github.com/takatakca/pppmtl/pull/79) (parseur vocal PPP, DRAFT) et [#45](https://github.com/takatakca/pppmtl/pull/45) (Po Poulet, DRAFT); aucun PR OOEUF ouvert.
- Compare exact du runtime 14808285307fc0b8f71fc474b5dfe7b6c724db9f vers le HEAD actuel : **2 commits ahead / 0 behind**, seulement WORKLOG.md et docs/agent-notes/2026-12-11-ppp-finalization-live-followup.md modifiés. Aucun fichier applicatif ne diffère : le code applicatif runtime correspond donc au code applicatif actuel, mais le SHA complet LIVE n'est pas celui du HEAD 19db963.
- La branche main est rapportée protected=false par l'API GitHub (pas de protection/required checks signalés); constat à revoir par l'administrateur, sans changement appliqué.
- Dans src/config/brands.ts, OOEUF NDG garde Uber Eats UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a et DoorDash store 34525477 à live:false; le test keeps OOEUF NDG Uber Eats and DoorDash links hidden until verified live impose exactement ces deux valeurs.

### Preuve publique anonyme GET-only

- [Run 48720289924, tentative 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16), job 150175526343, le 11 décembre à 12:44:22–12:44:23 HNE : apex et www /healthz HTTP 200, status_ok=True, SHA servi exactement 14808285307fc0b8f71fc474b5dfe7b6c724db9f sur les deux hôtes. /orders, /support/order, /locations/saint-leonard : HTTP 200 sur chacun des hôtes; **8/8 GET 200**, PROBE_VALID=True, failures=0.
- Cette sonde utilise des GET anonymes seulement, sans cookie ni authentification; aucune commande ou écriture.
- Le journal dit aussi MAIN_RELEASE_MATCHES_BOTH=False et NOTICE: public runtime != source main. Le comparateur de workflow compare toujours à l'ancien SHA codé en dur 84cb2f...; ne pas interpréter ce booléen comme une panne. Le compare GitHub confirme que l'écart du runtime au HEAD ne porte que sur deux fichiers de documentation. Pas d'égalité SHA complète et pas de déploiement nouveau prouvé.
- Le runner n'a pas appelé /marques/ooeuf. Les deux fiches publiques ont été ouvertes séparément aujourd'hui : [apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf).

### Fiche publique et portails marchands

- En tête des deux fiches OOEUF, le CTA de commande reste **Clover seulement**; aucun CTA marketplace OOEUF dans le bloc principal. Fiche : Big Matt **10,00 $**, NDG **H3X 2B6**, horaires **16:00–03:00**.
- Le footer partagé affiche PPP Direct, Uber Eats, DoorDash et Skip. Les liens Uber et DoorDash ont été cliqués : ils ouvrent respectivement [PPP Pizzeria (NDG) sur Uber Eats](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q) et [PPP Pizzeria sur DoorDash](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/), pas OOEUF. **Décision owner toujours requise** : masquer ce bloc sur les pages brand ou l'étiqueter explicitement comme canaux PPP Pizzeria.
- [Clover 6280](https://www.clover.com/online-ordering/6280) ne livre encore au lecteur web que « You need to enable JavaScript to run this app »; disponibilité réelle, menu, modificateurs et parcours client non certifiés.
- La fiche directe [O'OEUFS EXPRESS (NDG) sur Uber Eats](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg), relue aujourd'hui, affiche « Delivery unavailable », 6280 Avenue Somerled **H4B 2V5**, horaires **16:30–03:15**, onglets Delivery et Pickup, et un bouton demandant une adresse pour connaître l'heure de livraison. Aucune adresse personnelle ni zone de livraison n'a été saisie; la disponibilité du pickup n'a pas été validée. Son menu visible contient de nombreuses familles PPP (pizzas, pitas, combos, etc.) et Big Matt **12,00 $**, alors que la fiche OOEUF indique 10,00 $. L'association de cette fiche au bon compte marchand OOEUF NDG, l'adresse/les heures et le menu doivent être confirmés par l'opérateur.
- La fiche directe [DoorDash store 34525477](https://www.doordash.com/en-CA/store/34525477/) n'a pas pu être ouverte aujourd'hui. Le dernier état officiel lisible conservé dans le relevé du 10 décembre disait « OOeuf is not active »; ce constat n'est pas une preuve fraîche au 11 décembre. Garder le canal masqué et demander une vérification dans le portail marchand.

### Blocages exacts / prochaine action requise

1. **Owner PPP / produit** — donner une décision écrite : retirer le groupe de footer Order des pages marque ou étiqueter clairement les liens Uber/DoorDash/PPP Direct/Skip comme canaux PPP Pizzeria. Les destinations testées ne sont pas OOEUF.
2. **Matt / opérateur marchand** — confirmation en lecture seule depuis les portails officiels : Clover 6280 et menu/modificateurs actifs; identité officielle du store Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a, adresse postale canonique, heures, menu/prix et pickup/livraison; statut courant du DoorDash 34525477. Si un test de livraison est nécessaire, l'owner doit approuver d'abord un code postal non personnel. Aucune commande de test.
3. **Opérateur infrastructure / Coolify** — fournir un snapshot horodaté strictement read-only du resource r13hz1mmbi4eeoc6ssxbvxnv (révision/image/conteneur/health/logs/événements), plus GET /healthz et /marques/ooeuf sur apex et www avec code HTTP, SHA runtime et hash du corps. Aucun redémarrage ni déploiement.
4. **Administrateur Workspace / ChatGPT** — réactiver Google Drive, actuellement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Seulement après activation : copier la présente note dans le journal Drive existant, puis relire pour confirmer. À ce contrôle, aucune lecture, écriture ou synchronisation Drive n'a eu lieu.

**Maintenir NON FINALISÉ** jusqu'aux décisions owner, confirmations marchandes et preuves Coolify/route OOEUF. Ne pas passer les marketplaces à live:true sans validation positive vérifiable.


## 11 décembre 2026, 13 h 05 HNE — OOEUF NDG : recheck LIVE, canaux et état main

**Statut : NON FINALISÉ.** Reprise read-only; aucun achat, panier, commande, paiement, remboursement, email, partage de données personnelles, mutation marchand, changement DNS/secret, redémarrage ou déploiement.

### Dépôt, PR, CI et déploiement
- HEAD main : `976877943c6b3067be7f893d557c97e97eb97481` (commit documentaire du 11 décembre 18:05:12Z / 13:05:12 HNE). CI exacte [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) : **SUCCESS 2/2**; build, TypeScript, lint, tests et job PostgreSQL schema/tenant isolation terminés.
- Déploiement exact [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) : **SKIPPED**; aucun nouveau déploiement Coolify prouvé.
- PR OOEUF [#43](https://github.com/takatakca/pppmtl/pull/43) : CLOSED / MERGED à `e286613cc65871e35b99a457d80560435e9ace7a`. PR ouvertes au contrôle : [#79](https://github.com/takatakca/pppmtl/pull/79) (parseur vocal PPP) et [#45](https://github.com/takatakca/pppmtl/pull/45) (Po Poulet), toutes deux DRAFT, aucun PR OOEUF ouvert.
- API branch metadata `protected=false` pour main; aucune protection n'a été changée. L'administrateur doit confirmer dans les paramètres GitHub si la protection et les checks requis voulus sont réellement configurés.
- Code main `src/config/brands.ts` garde Uber Eats NDG UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` à `live:false` et DoorDash `34525477` à `live:false`; le test `keeps OOEUF NDG Uber Eats and DoorDash links hidden until verified live` bloque leur réactivation sans preuve.

### Sonde publique GET-only la plus récente
- [Run 48720289924, tentative 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17), job `150185969390`, le 11 décembre à 18:00:28Z (13:00:28 HNE) : apex et www `/healthz` HTTP 200, `status_ok=True`, SHA servi exactement `69cc43609cc97f019706b49404b9c4889fc614f0` sur les deux hôtes. `/orders`, `/support/order`, `/locations/saint-leonard` : HTTP 200 sur chacun; **8/8 GET 200**, `PROBE_VALID=True`, `failures=0`.
- Sonde anonyme GET-only; aucune soumission, commande, authentification ni écriture. Le script garde un ancien `TARGET_MAIN=84cb2f...` codé en dur et affiche `MAIN_RELEASE_MATCHES_BOTH=False` / `NOTICE: public runtime != source main`; le champ de log `served=` est le SHA ci-dessus.
- Compare GitHub `69cc436...` → HEAD `976877...` : **4 commits ahead / 0 behind**, 7 chemins modifiés, tous documentation / worklog; **aucun fichier applicatif** (source/config/tests) différent. Le runtime prouvé contient donc le même code applicatif que main, mais le SHA complet est plus ancien et aucun déploiement de `976877...` n'est prouvé. La sonde ne visite pas /marques/ooeuf; le rendu de cette page est vérifié séparément.

### Pages publiques et canaux marchands (crawl d'aujourd'hui)
- [Fiche OOEUF apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) : bloc principal avec **Clover seulement** comme CTA de commande; Big Matt **10,00 $**; NDG **H3X 2B6**, quotidiennement **16:00–03:00**. Les 10 éléments de déjeuner sont explicitement marqués « Not in online ordering yet: call us to order them » : préciser par écrit si le téléphone uniquement est voulu ou si ces produits doivent faire partie du menu Clover approuvé.
- Footer global sur la fiche OOEUF : **PPP Direct** ouvre `/order`, la page de commande PPP Pizzeria (17 catégories PPP); le lien **Uber Eats** ouvre PPP Pizzeria (NDG); **DoorDash** ouvre PPP Pizzeria; **SkipTheDishes** ouvre PPP Pizzeria (NDG), 6280 Somerled. Ces liens ne prouvent pas que ces canaux vendent le menu OOEUF. [PPP Direct](https://pppmtl.com/order), [Uber Eats footer](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q), [DoorDash footer](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/), [Skip footer](https://www.skipthedishes.com/ppp-somerled). L'owner doit décider de masquer le groupe sur les pages de marque ou de l'annoter comme canaux PPP Pizzeria.
- [Clover 6280](https://www.clover.com/online-ordering/6280) : le lecteur n'expose que « You need to enable JavaScript to run this app »; état réel du menu, modificateurs, disponibilité et parcours non certifiés.
- [Uber Eats O'OEUFS EXPRESS (NDG)](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg) : page observée aujourd'hui, adresse affichée **6280 Avenue Somerled, H4B 2V5**, horaires **16:30–03:15**, **Delivery unavailable / Too far to deliver** dans le contexte du lecteur avant saisie d'une adresse; onglets Delivery et Pickup visibles, pickup non validé. Big Matt **12,00 $**, catalogue vaste (pizzas, pitas, combos, mexicain, lasagne, etc.) vs fiche OOEUF Big Matt 10,00 $ et catalogue restreint.
- La page Uber Eats [PPP Pizzeria (NDG)](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q), elle aussi au **6280 Avenue Somerled, H4B 2V5**, affiche les horaires **16:00–03:00** et un catalogue PPP multi-catégories. La proximité de l'adresse et la composition des catalogues peuvent refléter la cuisine partagée, mais elles ne valident pas que le store OOEUFS EXPRESS est le canal marchand officiel OOEUF ni les différences d'adresse publiée (H3X vs H4B), horaires et prix.
- [DoorDash store 34525477](https://www.doordash.com/en-CA/store/34525477/) : ouverture directe non accessible au lecteur aujourd'hui; ne pas prétendre avoir de confirmation fraîche de son statut.
- **Piste DoorDash à ne pas substituer :** en suivant depuis la page DoorDash PPP Pizzeria le lien « Trending Restaurants → OOeuf », une autre fiche publique [OOeuf store 27870472](https://www.doordash.com/en-CA/store/ooeuf-27870472/) a été trouvée (source crawl indiquée il y a deux jours). La page affiche le nom OOeuf et un texte NDG, mais les heures de menu sont **11:00–22:40**, le catalogue montre aussi pizza, pita, mexicain, lasagne, etc., et aucun code postal/adresse n'apparaît dans le contenu extrait. Ce n'est pas une attribution démontrée à OOEUF NDG ni au store configuré 34525477; ne pas remplacer l'ID, ni le passer à `live:true`. Demander à l'opérateur de confirmer l'ID, l'adresse et les heures depuis le portail marchand.
- Liens sources de cette vérification : [fiche OOEUF](https://pppmtl.com/marques/ooeuf), [Uber OOEUF](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg), [Uber PPP NDG](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q), [DoorDash OOeuf 27870472](https://www.doordash.com/en-CA/store/ooeuf-27870472/).

### Blocages exacts et prochaines actions
1. **Owner PPP / UX :** fournir une décision écrite : masquer le groupe footer Order sur les pages franchise/OOEUF ou l'étiqueter explicitement « canaux PPP Pizzeria »; préciser si le menu déjeuner OOEUF reste volontairement téléphonique ou doit être ajouté au canal Clover après validation.
2. **Matt / opérateur marchand :** confirmer en lecture seule depuis les portails officiels : Clover store 6280 + menu/modificateurs; adresse postale canonique H3X vs H4B et horaires canoniques; identité et menu du store Uber UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a`, prix Big Matt 12 $ vs 10 $, créneaux 16:30–03:15 vs 16:00–03:00 et modalités pickup/livraison (sans entrer de donnée personnelle; tout postal de test doit être non personnel et préalablement autorisé); confirmer quel store DoorDash est OOEUF NDG, et trancher 34525477 vs 27870472, adresse et heures. Pas de panier/commande.
3. **Opérateur infrastructure / Coolify :** fournir un snapshot horodaté read-only du resource `r13hz1mmbi4eeoc6ssxbvxnv` (revision/image/container/health/logs/events) et les GET `/healthz` + `/marques/ooeuf` sur apex et www avec HTTP, SHA runtime et hash des réponses; aucun redémarrage/déploiement.
4. **Administrateur Workspace/ChatGPT :** réactiver Google Drive, toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; seulement après activation, copier la présente note dans le journal Drive existant puis relire. À ce contrôle aucune lecture/écriture/synchronisation Drive n'a eu lieu.
5. **Administrateur GitHub :** confirmer la protection réelle de main et les required checks dans Settings → Branches; API metadata a retourné `protected=false`, aucune configuration modifiée dans cet audit.

Garder OOEUF NDG **NON FINALISÉ**; marketplace Uber/DoorDash restent `live:false` jusqu'à preuve marchande positive et destination validée. Aucun achat, commande, paiement, remboursement, email, PII, mutation marchand, déploiement ou redémarrage.


## 11 décembre 2026, 13 h 31 HNE — OOEUF NDG : divergence apex/www et relecture publique

**Statut : NON FINALISÉ.** Contrôle read-only. Aucun achat, panier, commande, paiement, remboursement, email, donnée personnelle partagée/validée, modification marchand, changement DNS/secret, redémarrage ou déploiement.

### Dépôt / PR / CI / deployment
- Main HEAD exact : `f15dc59063b9bf12186043fa25616a45ead8238e` (commit `docs(ppp): log repeated public SHA split and owners`, 18:31:20Z / 13:31:20 HNE). Le commit lui-même ne modifie que `WORKLOG.md`.
- CI exacte du HEAD : [48848193724](https://github.com/takatakca/pppmtl/actions/runs/48848193724) **SUCCESS 2/2**. Build, TypeScript, lint, tests et PostgreSQL schema / tenant isolation réussis.
- Coolify sur ce HEAD : [48848458043](https://github.com/takatakca/pppmtl/actions/runs/48848458043) **SKIPPED**; autre exécution [48848318160](https://github.com/takatakca/pppmtl/actions/runs/48848318160) également **SKIPPED**. Ce n'est pas une preuve de déploiement natif. Aucun déploiement / restart exécuté.
- PR #43 OOEUF : CLOSED / MERGED, merge commit `e286613cc65871e35b99a457d80560435e9ace7a`. Aucune PR OOEUF ouverte.
- PR #79 (parseur vocal PPP) : OPEN / DRAFT / UNMERGED, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`, base mémorisée `7e919ef6d848710a50eb8cf2a485af3c6db7151e`, GitHub `mergeable=true / clean`, CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS. Elle est hors périmètre OOEUF et doit rester en brouillon; le parseur n'est pas raccordé au parcours de commande et son intégration/validation UX, espagnol, appareils et accessibilité reste ouverte.
- PR #45 (Po Poulet) : OPEN / DRAFT / UNMERGED, head `5da7cb947582be6a2d3cde8ff77344af3f7855b2`, base mémorisée `321c910e3dc623aacbae6a8c1e952a6261553c52`, `mergeable=false / dirty`, CI exacte [48846660048](https://github.com/takatakca/pppmtl/actions/runs/48846660048) SUCCESS. Hors périmètre OOEUF; ne pas fusionner ce PR dans cette mission.
- L'API de branche indique `protected=false` pour main. L'endpoint de détail de protection retourne 403 `Resource not accessible by integration`. L'admin doit vérifier Settings → Branches / rulesets et required checks; aucun paramètre n'a été modifié.
- Le source et le test restent fail-closed : Uber Eats UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash store `34525477` sont tous deux `live:false`; le test `keeps OOEUF NDG Uber Eats and DoorDash links hidden until verified live` l'impose. Aucun canal réactivé.

### Preuve LIVE anonyme la plus récente — divergence entre les domaines
- [Run 48720289924, tentative 20](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/20), job `150205391408`, exécution le 11 décembre à 18:30:18–18:30:20Z (13:30:18–13:30:20 HNE), conclusion SUCCESS.
- Apex `pppmtl.com` : `/healthz` HTTP 200, `status_ok=True`, SHA servi **`b8641ade1fb31fc400a42c4bf929fc3604d2007b`**.
- WWW `www.pppmtl.com` : `/healthz` HTTP 200, `status_ok=True`, SHA servi **`08270cf262f9bb388ef451fb50f71cc2cebc920b`**.
- `/orders`, `/support/order`, `/locations/saint-leonard` renvoient HTTP 200 sur chacun des deux hôtes : **8/8 GET 200**, `failures=0`, `PROBE_VALID=True`. Mais les deux réponses health portent des SHA différents. Le test de validité actuel ne sanctionne donc pas la divergence apex/www et ne constitue pas une preuve de parité des versions.
- Comparaison indépendante des deux SHA vers le main courant `f15dc590...` : apex SHA = **3 commits ahead / 0 behind**; www SHA = **2 commits ahead / 0 behind**. Dans chaque comparaison, seuls `WORKLOG.md` et `docs/agent-notes/2026-12-11-ppp-finalization-live-followup.md` diffèrent; aucun fichier applicatif source/config/test n'est modifié. Le code applicatif servi semble donc identique au code main, mais les deux hôtes n'exposent pas le même SHA complet.
- Le journal de la sonde indique encore le `TARGET_MAIN=84cb2f...` historique codé en dur, `MAIN_RELEASE_MATCHES_BOTH=False` et `NOTICE: public runtime != source main`. Le comparateur est périmé; néanmoins la différence **b8641ade vs 08270cf** entre apex et www est réelle dans les réponses et doit être levée, même si le delta applicatif vers main est nul.
- La prochaine preuve doit comparer les deux SHAs explicitement et exiger apex SHA = www SHA = release SHA approuvée (ou, si le processus d'exploitation autorise un déploiement documentaire différé, documenter ce motif sans masquer une divergence d'hôte). L'opérateur doit tracer le mapping de chaque domaine vers ressource/révision Coolify, proxy/CDN et release active. Le runner n'interroge pas `/marques/ooeuf`; le rendu de marque est vérifié séparément.

### Pages publiques / identité marchande — rafraîchies aujourd'hui
- [OOEUF apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) : CTA principal Clover seulement; Big Matt **10,00 $**; adresse 6280 Av Somerled, Montréal QC **H3X 2B6**; heures quotidiennes **16:00–03:00**. Les 10 plats de déjeuner disent explicitement « Not in online ordering yet: call us to order them ».
- Footer sur la même fiche : PPP Direct ouvre `/order`, qui est le menu PPP Pizzeria à **17 catégories** (poulet, pizza, sous-marins, pita, mexicain, lasagnes, desserts, etc.); les liens Uber Eats, DoorDash et Skip ouvrent aussi les vitrines PPP Pizzeria (NDG). Ils ne prouvent pas les canaux OOEUF. Décision owner : masquer le groupe global de footer sur les pages de marque, ou clairement l'annoter « canaux PPP Pizzeria »; confirmer aussi que le déjeuner reste volontairement téléphone seulement.
- [Clover store 6280](https://www.clover.com/online-ordering/6280) : lecteur n'expose que « You need to enable JavaScript to run this app »; menu, options et disponibilité transactionnelle non vérifiés.
- [Uber Eats O'OEUFS EXPRESS (NDG)](https://www.ubereats.com/ca/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg) : fiche actuelle nommée O'OEUFS EXPRESS (NDG), affiche **6280 Avenue Somerled, H4B 2V5**, disponibilité à partir de **16:30**, horaires **16:30–03:15**, Big Matt **12,00 $**, et catalogue transversal (poulet, pizza, pita, mexicain, lasagne, etc.). Son en-tête dit « Delivery unavailable » / « Too far to deliver » dans le contexte sans adresse saisie; la FAQ indique que l'éligibilité à Montréal dépend de l'adresse. Onglets Delivery et Pickup présents, mais pickup non testé et aucune adresse personnelle saisie.
- La cible du lien Info Uber ouvre un contexte où le `storeUuid` est exactement `6cbb374c-c3a2-5951-b88c-11142bd5121a`: cela confirme que la fiche publique consultée est bien l'UUID configuré dans source; cela **ne prouve pas** que son catalogue/prix/adresse/horaires sont approuvés comme menu OOEUF. La fiche Uber PPP Pizzeria (NDG) affiche elle aussi 6280 Somerled H4B 2V5 et 16:00–03:00, ce qui suggère une cuisine partagée mais ne résout pas le libellé OOEUF, H3X vs H4B, les heures ou le Big Matt 10 vs 12.
- [DoorDash 34525477](https://www.doordash.com/en-CA/store/34525477/) : toujours inaccessible au lecteur web (erreur d'ouverture); aucun statut nouveau affirmé. La fiche différente [OOeuf 27870472](https://www.doordash.com/en-CA/store/ooeuf-27870472/) s'ouvre mais le contenu actuel reste bloqué par bandeau de sécurité/cookies et ne montre pas une adresse ou un lien confirmé vers NDG. L'ancien crawl avait suggéré 11:00–22:40; non revalidé dans ce rendu du jour. **Ne pas substituer 27870472** et ne pas activer l'un ou l'autre.
- Les liens et prix de cette fiche ne sont pas modifiés.

### Blocages exacts / prochaine action
1. **Owner PPP** : décision écrite sur le footer commun (masquer sur les pages franchise ou annoter « canaux PPP Pizzeria ») et confirmation que les 10 produits du déjeuner restent téléphoniques/non inclus au Clover, ou instruction écrite pour préparer leur ajout après confirmation marchand.
2. **Matt / opérateur marchand** : confirmer dans Clover le store 6280 et le menu/modificateurs; confirmer adresse postale officielle H3X vs H4B et horaires officiels 16:00–03:00 vs 16:30–03:15; valider le menu/Big Matt $10 vs $12 et le scope réel de la boutique Uber UUID ci-dessus; confirmer pickup et livraison sans utiliser de donnée personnelle (un éventuel postal de test doit être non personnel et préalablement accepté); confirmer le bon DoorDash store/ID, adresse et horaires entre 34525477 et la piste non prouvée 27870472. Aucune commande test.
3. **Opérateur Coolify / réseau** : fournir snapshot horodaté read-only du resource `r13hz1mmbi4eeoc6ssxbvxnv` (révision, image, conteneur, mapping domaine, santé, logs et évènements) et GET `/healthz` + `/marques/ooeuf` sur apex et www avec code HTTP, SHA et hash du corps; expliquer et corriger l'écart de SHA apex/www par procédure autorisée, sans redémarrage ni déploiement improvisé. Le runner doit échouer si les deux SHAs sont différents; le comparateur TARGET_MAIN doit utiliser la référence explicite actuelle/attendue au lieu du SHA historique 84cb2f.
4. **Administrateur Workspace / ChatGPT** : Google Drive toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun accès ou sync. Admin doit réactiver le connecteur; après activation, copier cette note dans le journal Drive existant puis relire pour confirmer.
5. **Administrateur GitHub** : vérifier main branch protection et required checks dans Settings → Branches / rulesets; API branch metadata `protected=false`, endpoint protection retourne 403 `Resource not accessible by integration`; aucune permission/config modifiée.
6. **CI du commit de notes suivant** : vérifier la CI exacte sur le nouveau commit documentaire avant de marquer les notes validées.

Garder OOEUF NDG **NON FINALISÉ**. Ne pas réactiver Uber Eats/DoorDash; pas d'email, achat, panier, commande, paiement, remboursement, PII, merchant write, DNS/secret, deploy ou restart.


## 11 décembre 2026, 13 h 45 HNE — sonde stricte : SHA main exact sur apex + www

**Statut OOEUF NDG : NON FINALISÉ.** La preuve publique de version est maintenant alignée; les validations owner/marchand, le snapshot natif Coolify, Drive et la protection GitHub restent ouverts.

### Main / PR / CI / déploiement
- Main exact : `ba114fe2a96bc693c7dd4dc7c587f814301ee7b9`. CI main [48849900422](https://github.com/takatakca/pppmtl/actions/runs/48849900422) **SUCCESS 2/2**. Déploiement Coolify [48850829677](https://github.com/takatakca/pppmtl/actions/runs/48850829677) **SKIPPED**; aucun journal/événement natif Coolify vérifié.
- PR OOEUF #43 CLOSED/MERGED à `e286613cc65871e35b99a457d80560435e9ace7a`.
- PR de correction de sonde [#80](https://github.com/takatakca/pppmtl/pull/80) **OPEN / DRAFT / UNMERGED**, head `46f41ccbedcdc2c50eb8a22811b58f38e3fcbeee`, base `ba114fe2...`, mergeable clean. CI exacte [48850679122](https://github.com/takatakca/pppmtl/actions/runs/48850679122) **SUCCESS 2/2**. La PR ne change que les scripts de preuve/tests/workflow; aucun code d'application ni canal marchand modifié. La garder DRAFT et non fusionnée jusqu'à revue.
- PR #79 (parseur voix PPP) et #45 (Po Poulet) restent brouillons hors périmètre.
- `main` est encore signalé `protected=false`; l'endpoint de protection retourne 403 `Resource not accessible by integration`. Admin GitHub doit vérifier Settings → Branches/rulesets et required checks.

### Preuve publique stricte — PR #80
- [Run 48850679234](https://github.com/takatakca/pppmtl/actions/runs/48850679234), job `150214997744`, le 11 décembre à 18:45:03–18:45:06Z (13:45:03–13:45:06 HNE), **SUCCESS**.
- Le workflow résout le SHA attendu via `git ls-remote` en lecture seule : `ba114fe2a96bc693c7dd4dc7c587f814301ee7b9`. Les deux `/healthz` (apex et www) retournent HTTP 200, `status=ok`, et le même SHA exact `ba114fe2...`.
- Les routes `/orders`, `/support/order`, `/locations/saint-leonard`, `/marques/ooeuf` sont HTTP 200 sur chaque hôte : **10/10 GET HTTP 200** au total. Sur les deux fiches OOEUF, les marqueurs `ooeuf=true`, `big_matt=true`, `clover_cta=true` sont présents.
- Résultat console : `APEX_WWW_SHA_MATCH=True`, `MAIN_RELEASE_MATCHES_BOTH=True`, `PROBE_VALID=True failures=0`. Le split de SHA vu à l'ancienne tentative 20 n'est plus observé sur cette preuve.
- Sonde `contents: read`, checkout `persist-credentials:false`, GET anonymes seulement; aucun cookie/auth, POST, panier, checkout, commande, paiement ou écriture.
- Les SHA256 des corps HTML OOEUF diffèrent entre hôtes malgré la même taille de réponse (85 469 octets); on ne prétend pas que les corps sont octet pour octet identiques. La preuve vérifie le SHA applicatif de /healthz, le statut HTTP et les marqueurs de route. La sonde corrigée est dans PR #80, toujours DRAFT et non présente dans main.

### Fiche OOEUF et canaux marchands
- Fiche publique : CTA principal Clover; Big Matt **10,00 $**, H3X 2B6, heures **16:00–03:00**. Les dix plats déjeuner affichent « Not in online ordering yet: call us to order them ».
- Le footer PPP Direct/Uber/DoorDash/Skip renvoie vers les destinations PPP Pizzeria, pas des canaux OOEUF validés. Owner doit décider par écrit de masquer le bloc sur les pages franchise ou de l'annoter « canaux PPP Pizzeria »; confirmer aussi que les déjeuners restent téléphone seulement.
- Clover 6280 reste une coquille JavaScript au lecteur; menu, options et disponibilité marchande non certifiés.
- Le lien Info Uber confirme l'UUID public `6cbb374c-c3a2-5951-b88c-11142bd5121a`, identique au source, mais la fiche affiche H4B 2V5, 16:30–03:15, Big Matt 12,00 $, catalogue multi-catégories et « Delivery unavailable » dans le contexte sans adresse. Cela ne valide pas le menu officiel OOEUF ni ses prix/adresse/horaires/pickup/livraison. Aucune adresse personnelle n'a été saisie.
- DoorDash `34525477` direct reste inaccessible; la piste `27870472` n'est pas attribuable à NDG avec les preuves publiques disponibles. Ne pas substituer l'ID ni activer les canaux; source et test gardent Uber/DD à `live:false`.

### Actions exactes restant bloquantes
1. **Owner PPP** : décider footer partagé (masquer sur pages marque ou étiqueter PPP Pizzeria) et confirmer si les 10 déjeuners restent téléphone seulement.
2. **Matt / opérateur marchand** : confirmer Clover 6280 et son menu/modificateurs; adresse/heures canoniques H3X/16:00–03:00 vs H4B/16:30–03:15; menu/prix Big Matt 10/12 $ et pickup/livraison sur l'Uber UUID ci-dessus; confirmer le bon DoorDash NDG, ID/adresse/heures entre 34525477 et 27870472. Ne pas utiliser de données personnelles ni créer de commande test.
3. **Opérateur Coolify** : fournir snapshot horodaté read-only du resource `r13hz1mmbi4eeoc6ssxbvxnv` (révision/image/conteneur, mapping apex/www, état, logs et événements). SHA exact maintenant prouvé publiquement, mais état natif non inspecté; aucun restart/deploy par nous.
4. **Administrateur Workspace** : Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture/synchro. Réactiver d'abord, puis copier la note dans le journal existant et relire.
5. **Administrateur GitHub** : vérifier les protections/checks requis de main; metadata `protected=false`, endpoint protection 403.
6. **Revue PR #80** : maintenir DRAFT / UNMERGED jusqu'à revue; probe et CI passent mais aucun merge automatique.

Aucun achat, commande, paiement, remboursement, email, donnée personnelle approuvée/partagée, merchant write, DNS/secret, redémarrage ou déploiement manuel. Garder **NON FINALISÉ**.
