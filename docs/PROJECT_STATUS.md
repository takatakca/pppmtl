## PPP — Angle D statut LIVE — 14 décembre 2026

**NON FINALISÉ — NO-GO LIVE.** Main `9f1b6d5c046d6e56387f2a853897f3706c01b54a`; source CI [49319083110](https://github.com/takatakca/pppmtl/actions/runs/49319083110) SUCCESS is not proof of production. GET-only #105 [49321482335](https://github.com/takatakca/pppmtl/actions/runs/49321482335) = 36/36 HTTP200 but both hosts still serve f370; main expects 9f1; deep/database fields absent. Browser proof #98 attempt3 = 48/48, mobile catalog 173 and Noel not orderable; separate public /menu still 174 entries with Noël $434.88 Add. Six production evidence gates = 0/6.

PR #97/#98/#99/#85 remain OPEN/DRAFT/UNMERGED (PR #98 overall run failure from transport attempt1 despite browser attempt3 48/48). Issue #37 open, 276 comments; operator evidence at comment 7709759268 still shows f370 on apex/www. Coolify diagnostic fallback false/unset, fallback secrets missing, native App not exposed; deploy 49321783616 skipped. Main protected=false. Drive connector disabled/not available; no sync.

Matt's next decision: confirm release target and the intended public treatment of Noël; authorize an operator-only read-only snapshot of existing native Coolify deployment state and rollback. No release/deploy/production write performed. Full detail: angle-D independent recheck note.
## OOEUF NDG — statut 14 décembre 2026 — 02 h 04 HNE

**NON FINALISÉ — apex/www et source `main` ne sont pas réconciliés; SHA LIVE OOEUF non vérifié.**

- Main de base `6e57d7bc9731f784998944eaf94e1c7755927d3f`. PR #43 merged à `e286613cc65871e35b99a457d80560435e9ace7a`. CI [49231981981](https://github.com/takatakca/pppmtl/actions/runs/49231981981) était PENDING; deploy workflow [49231987515](https://github.com/takatakca/pppmtl/actions/runs/49231987515) SKIPPED. Branch `main` non protégée; rulesets `[]`.
- Compare depuis le runtime précédemment prouvé `ae555f102112fd0a69e0fa07660c889e158552e5` : 18 commits ahead / 0 behind, sept fichiers Markdown seulement, aucun delta app/config/menu/migration. Le dernier probe 10/10 GET 200 (48892512200 attempt 31) concernait `pppmtl.com` et `www.pppmtl.com`, pas le domaine OOEUF.

### Sites et source — divergence critique
- Apex [ooeuf.ca](https://ooeuf.ca/) crawlé aujourd'hui : 193 articles / 17 catégories, CTA cueillette/livraison, Uber/DD, NDG + Saint-Léonard, heures affichées 11 h–23 h. Fiches locations titulées « Bin Molle & Bin Dure ». Rewards en préparation; points/inscription indisponibles; cartes-cadeaux sans achat online; aperçu app « contenu démo ».
- [www.ooeuf.ca](https://www.ooeuf.ca/) crawlé il y a trois jours : site déjeuner Montréal-Nord + Saint-Léonard; locations 6241 boul. Léger H1G 6K8 et 5839 rue Jean-Talon E H1S 1M4; téléphone 514-458-4587 et WhatsApp 450-999-4999; aucun NDG/Somerled dans cette page.
- Source main : `ooeuf.ca` est le domaine OOEUF; `resolveBrandId` retire `www.` et associe donc www et apex à la même marque. Source NDG : 6280 Av Somerled H3X 2B6, 16:00–03:00; BrandStorePage attend deux rails de marque + dix extras déjeuner à commander par téléphone. Route `/order` et registry `locations` contiennent encore PPP Pizzeria NDG. La sortie publique apex/www ne correspond pas clairement à la source; cause inconnue.
- `/healthz` apex et www inaccessible au lecteur Web (non preuve d'outage); mapping, SHA, digest et logs Coolify non obtenus.

### Canaux
- Uber UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash `34525477` restent `live:false`; le test de garde les protège. DoorDash affiche « OOeuf n'est pas actif ». Uber affiche H4B 2V5 / 16:30–03:15 / Big Matt 12 $ / livraison non disponible avant adresse. Clover 6280 non certifié dynamiquement.
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Reset interdit (refus du 13 décembre, 11:07 HNE).

Prochaine action : Matt arbitre le site OOEUF autorisé (menu, heures, points de vente, téléphone); opérateur fournit mapping/SHA/app en lecture seule; Matt confirme Clover et canaux dans portails. Ne rien publier ou activer avant ces preuves.

---


---
## OOEUF NDG — contrôle courant 13 décembre 2026, 16 h 07 HNE

**NON FINALISÉ.** Main `9fc3c431329a32bbfb22d5232d475dbf0188150f`; CI exacte [49070587513](https://github.com/takatakca/pppmtl/actions/runs/49070587513) SUCCESS 2/2. Compare à la dernière révision servie `ae555f102112fd0a69e0fa07660c889e158552e5` : 2 commits, 0 behind, 7 documents seulement, aucun fichier app/config/menu/migration.

Le runner anonyme [48892512200 attempt 31 / job 151239191942](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151239191942), collecte 16:07:53–16:07:55 HNE, obtient 10/10 GET HTTP 200 sur apex/www, même runtime SHA `ae555f10` sur les deux, mais attendu `9fc3c431`; échec du contrôle limité à deux comparaisons SHA (`MAIN_RELEASE_MATCHES_BOTH=False`, `failures=2`). Le code applicatif est identique par filiation docs-only; SHA exact du main non attesté. Coolify workflows SKIPPED, logs natifs manquants.

Fiche OOEUF actuelle : Clover CTA, H3X 2B6 / 16–03, Big Matt 10 $, 10 déjeuners téléphone. Footer shared PPP links point to PPP Pizzeria, pas à OOEUF. Uber O'OEUFS EXPRESS NDG existe séparément mais H4B 2V5 / 16:30–03:15 / Big Matt 12 $ / Delivery unavailable sans adresse. Clover 6280 lecteur JS-only; DoorDash 34525477 / 27870472 non vérifiés. Uber et DD restent `live:false` avec test de garde.

Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture de cette passe. Matt a refusé le reset OOEUF à 11:07 HNE le 13 décembre; reset interdit. Six portes de production PPP encore 0/6. PR #88, problème catalogue Noël distinct, reste DRAFT/UNMERGED, CI 2/2.

Détails : [audit OOEUF](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## OOEUF NDG — relevé LIVE 12 décembre 2026 — 23 h 42 HNE (13 décembre 2026, 04:42 UTC)

**CODE LIVE vérifié; commercial NON FINALISÉ.** `main` = `ae555f102112fd0a69e0fa07660c889e158552e5`. [CI exacte 49054987224](https://github.com/takatakca/pppmtl/actions/runs/49054987224) **SUCCESS 2/2**. [Preuve publique GET-only 48892512200 / attempt 25 / job 150924885930](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/150924885930) : SHA attendu résolu dynamiquement, SHA identique servi sur apex et www; `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` et `/marques/ooeuf` HTTP 200 sur les deux domaines (**10/10**). Marqueurs OOEUF, Big Matt et CTA Clover présents; zéro échec.

Uber Eats UUID `6cbb374c-c3a2-5951-b88c-11142bd5121a` et DoorDash `34525477` restent `live:false`, avec test de garde. La page publique met Clover en CTA principal; dix déjeuners téléphone; footer global PPP Direct/Uber/DD/Skip ambigu. Décision owner (footer + déjeuners), validations Matt (Clover/Uber/DoorDash) et snapshot read-only Coolify encore requis.

Drive : état courant du connecteur `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; commentaire #37 du 12 décembre 23:06 rapporte une synchronisation/read-back antérieure, non re-vérifiable depuis cette session. Main non protégée (`protected=false`, rulesets `[]`). Exploitation PPP : **0/6** preuves de production manquantes (DB/restore, Clover, webhook, refund, impression/recovery, SMTP).

Détails : [audit OOEUF NDG](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## PPP Saint-Léonard — relevé (11 décembre 2026 — contrôle ~13 h 15 HNE)

**NON FINALISÉ.** Main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`; CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) SUCCESS 2/2. Coolify [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) SKIPPED. Runner LIVE [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) = 8/8 GET HTTP 200, SHA runtime `69cc436...`; compare au main = 5 commits docs-only / 0 behind / code applicatif inchangé. Exact SHA complet main non observé en production.
- PR #79 toujours Draft, parser standalone, 13/19 divergence, CI exacte SUCCESS. PR #45 Po Poulet, 16/5 divergence, docs-only et Draft.
- Main non protégé (required checks off). Fiche Saint-Léonard dit « Online ordering unavailable here »; PPP /order désigne NDG. Uber Eats page sans adresse montre « Delivery unavailable » mais FAQ générale Montréal positive; disponibilité par zone et pickup non établis. DoorDash 33598081 indéterminé, garder masqué.
- Production gates 0/6. Opérateur Coolify : snapshot strictement read-only redacted pour DB/RLS/backup/worker/webhook/printer/SMTP. Matt : prix/photo/heures/canaux par écrit. Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation; admin Workspace doit rendre installable puis copier/read-back.
- Note complète : [réaudit PPP SL](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1315.md).

---

## PPP Saint-Léonard — état actuel (11 décembre 2026 — contrôle ~12 h 56 HNE)

**NON FINALISÉ.** Main 69cc43609cc97f019706b49404b9c4889fc614f0; CI [48841371876](https://github.com/takatakca/pppmtl/actions/runs/48841371876) SUCCESS 2/2. Coolify fallback [48841752714](https://github.com/takatakca/pppmtl/actions/runs/48841752714) SKIPPED; succès natif non prouvé. LIVE [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) : 8/8 GET 200 sur pppmtl.com/www, /healthz sain, SHA runtime 14808285307fc0b8f71fc474b5dfe7b6c724db9f. Trois commits docs-only séparent ce SHA du main actuel; aucun delta applicatif, mais SHA Git complet distinct.

- Main non protégé; enforcement checks off. Ouvrir action de gouvernance admin pour branch protection + required CI.
- PR #79 OPEN/DRAFT/UNMERGED, 13 ahead / 14 behind, deux fichiers voice parser seulement, exact CI [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS; non intégrée au parcours. PR #45 OPEN/DRAFT/UNMERGED, Po Poulet hors scope, 16 ahead / 0 behind doc-only, CI [48841595919](https://github.com/takatakca/pppmtl/actions/runs/48841595919) SUCCESS.
- Page locale Saint-Léonard indique « Online ordering unavailable here »; config locale désactivée (emptyOrdering/not-published). Uber Eats dépend de l'adresse; DoorDash 33598081 status non résolu. Le parcours /order global pointe NDG; ne pas le présenter comme checkout Saint-Léonard.
- Six preuves production restent à 0/6 : PostgreSQL/RLS/backup-restore, Clover order/payment, webhook HMAC+idempotence, refund sandbox, worker/outbox/print-once/recovery, SMTP delivery evidence.
- Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune lecture/écriture/synchronisation faite. Prochaine action Workspace admin : réactiver connecteur, puis déposer note et read-back.

Détails/owners : [note PPP Saint-Léonard](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md).

---

## 11 décembre 2026, 12 h 33 HNE — PPP Saint-Léonard : main CI verte, canaux réconciliés, 100 % bloqué

**Verdict : NON FINALISÉ.** La CI de main est verte et le code applicatif du runtime public est équivalent au code source main. Les parcours de commande Saint-Léonard et six preuves d’exploitation de production restent ouverts.

### Main / CI / PR / déploiement

- HEAD `main` : `54874fc0e19c0c2d91b638d1298567c5f9574b0b`. CI exacte [48837299499](https://github.com/takatakca/pppmtl/actions/runs/48837299499) **SUCCESS 2/2** (Nitro build, TypeScript, lint, tests, PostgreSQL/schema/tenant isolation).
- Le code applicatif public observé est au SHA `07a81de39dd5f0c28af99d144a74cd3ee569e131`, CI [48832971705](https://github.com/takatakca/pppmtl/actions/runs/48832971705) SUCCESS 2/2. Compare runtime `07a81de` → main `54874fc` : 3 commits / 0 behind, uniquement WORKLOG et notes documentaires; aucun fichier applicatif n'a changé. Le SHA Git complet du runtime reste donc plus ancien que le main, mais le code applicatif est identique.
- Preuve publique GET-only [48720289924, tentative 15](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/15), job `150161418197`, 12:23:04–12:23:06 HNE, SUCCESS : sur `pppmtl.com` et `www.pppmtl.com`, `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` = **8/8 HTTP 200**; status ok; SHA servi identique `07a81de...` sur les deux domaines. Page /orders contient « My Orders » sans ancien avis d’ouverture; route support marquée; SSR Saint-Léonard sans IDs DoorDash `33598081` et NDG `28040070`. Le script conserve un booléen de comparaison périmé `MAIN_RELEASE_MATCHES_BOTH=False` (constante historique `84cb2f46`); les valeurs `served=` et le compare Git sont la preuve utile.
- Fallback Coolify pour main `54874fc` [48837469400](https://github.com/takatakca/pppmtl/actions/runs/48837469400) **SKIPPED**. Ce n'est ni une preuve d'échec ni une preuve de déploiement natif réussi. Logs/événements Coolify natifs non accessibles; aucun deploy, restart ou fallback activé.
- PR #36 et #41 : CLOSED / UNMERGED. PR #79 : OPEN / DRAFT / UNMERGED; head `0ada14e...`, compare main→head 13 ahead / 10 behind, seulement `src/lib/voice-order.ts` et son test diffèrent; CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) SUCCESS 2/2. Parser non raccordé à /order, ItemSheet ou panier, locale ES/micro/mobile/accessibilité manquants; conserver en Draft. PR #45 concerne Po Poulet, hors périmètre.

### Vérification récente des liens — faits et conflits

- La fiche publique [Saint-Léonard](https://pppmtl.com/locations/saint-leonard), consultée aujourd'hui, publie 5839 Rue Jean-Talon E, H1S 1M4, (450) 999-4999, 11:00–23:00 tous les jours. Elle présente **« View the menu on Uber Eats »** et indique « Online ordering unavailable here ». Il n'y a pas de parcours PPP Direct local visible.
- Le lien [Uber Eats Saint-Léonard](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw) ouvre le menu de la succursale. La page consultée (indexation d'environ 6 jours) indique **« Delivery unavailable »** avant entrée d'une adresse, tout en montrant un onglet **Pickup** et une invite à saisir une adresse. La FAQ rend la disponibilité dépendante de l'adresse. Aucune adresse privée n'a été saisie; aucun pickup, panier ou checkout n'a été testé. Ne pas annoncer la livraison disponible ni le pickup fonctionnel.
- Le parcours [PPP /order](https://pppmtl.com/order) affiche **Order NDG**, sélectionne Notre-Dame-de-Grâce et l'adresse 6280 Av. Somerled, H3X 2B6. Le lien PPP Direct dans ce parcours est celui de NDG, pas la preuve d'un canal à Saint-Léonard.
- **DoorDash reste indéterminé.** La fiche PPP locale ne présente pas de lien DoorDash à Saint-Léonard et la configuration source exclut le lien historique. Cependant, la recherche Web remonte des fiches DoorDash indexées il y a 1–2 mois qui semblent afficher un menu et Delivery/Pickup pour le libellé PPP Pizzeria / ID `33598081`; le lecteur Web ne peut pas ouvrir ces pages directement, et l'ancien contrôle marchand du 10 décembre indiquait le store inactif. Il y a donc contradiction : ne déclarer ni « actif » ni « inactif » sur cette seule base. **Opérateur/Matt doivent confirmer dans le portail marchand le store ID canonique `33598081` et son statut avant toute activation.** Ne jamais substituer l'ID NDG `28040070`.
- Source actuelle `src/config/locations.ts` : Saint-Léonard a `ordering: emptyOrdering`, `legacy: {}`, `menuScope: "not-published"`; aucun canal local Direct/Uber/DoorDash/Skip n'est déclaré activé.

### Gates de production encore 0/6

1. PostgreSQL de production : migrations, rôle limité `ppp_app`/RLS, backup et restauration vérifiée.
2. Commande + paiement Clover réellement persistés et réconciliés.
3. Webhook de production signé (HMAC), rejeu et idempotence durables.
4. Remboursement dans un sandbox expressément autorisé; aucune opération réelle dans ce mandat.
5. Worker/outbox/scheduler et impression cuisine physique exactement une fois, récupération incluse.
6. Reçu SMTP réellement livré. Aucun email n'est permis ici; uniquement journaux existants expurgés ou sink sandbox non délivrant.

Les tests CI utilisent PostgreSQL éphémère et Clover simulé, et ne remplacent aucune preuve de production.

### Responsables et action précise

- **Opérateur Coolify / hébergement** : dossier strictement read-only, expurgé, pour `r13hz1mmbi4eeoc6ssxbvxnv` : image/révision/conteneur/readiness/Deployment/Events/Logs; état migrations, rôle `ppp_app` et RLS; dernier backup + résultat restore-test; worker/outbox/scheduler; présence/statut webhook sans secret; queue imprimante, preuve print-once/récupération; preuve SMTP existante expurgée. Aucun secret, cookie, donnée client, restart, déploiement ou changement de config.
- **Matt / propriétaire** : arbitrer par écrit Poutine Steak (master 7,56 $ vs Clover 9,00 $), cheesecake entier (60,00 $ vs 66,58 $), photos Pizza Tacos / Combo #5 / Combo #7 / Cheesecake Fraise; confirmer heures, canaux par succursale et statut exact de DoorDash `33598081` / disponibilité pickup et livraison Uber Eats par zone. Aucun changement tarifaire, image ou fiche marchande sans décision écrite.
- **Administrateur Google Workspace** : réactiver/rendre installable Google Drive. État revérifié : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture, écriture ou synchronisation possible. Après activation, copier ce relevé dans le journal PPP Drive existant et faire un read-back.
- **Historique client** : exiger seulement un navigateur déjà autorisé avec cookie PPP signé préexistant; aucun historique personnel n'a été ouvert. Ne pas créer de commande ni utiliser téléphone/email en contournement.

Aucun achat, commande, paiement, remboursement, mutation marchande, deploy, restart, DNS/secret change, accès/partage de donnée personnelle ni email effectué. **PPP Saint-Léonard NON FINALISÉ à 100 %.**

## 11 décembre 2026, 11 h 39 HNE — PPP Saint-Léonard : sonde LIVE actualisée, 100 % bloqué

**Verdict : NON FINALISÉ.** Les endpoints publics et la concordance du code applicatif sont vérifiés; les opérations de production et les canaux de commande Saint-Léonard ne sont pas certifiés.

- **Main au contrôle :** `c3ae16f619436a7a34bd593b9f3c09ae863f4786`. CI exacte [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) encore **PENDING** au relevé; le parent immédiat [7e919ef](https://github.com/takatakca/pppmtl/commit/7e919ef6d848710a50eb8cf2a485af3c6db7151e) avait CI [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) **SUCCESS 2/2**. Ne pas présenter le CI du HEAD courant comme vert avant la fin du run exact.
- **LIVE public, GET-only :** [run 48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/11), job `150130884025`, succès le 11 décembre à 11:37:27–28 HNE. Sur `pppmtl.com` et `www.pppmtl.com`, `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` ont tous renvoyé HTTP 200; les deux health indiquent `status_ok=True` et le SHA servi `78202d4b8bbce17d3124b359603eeea0d3958dea`. `/orders` contient le marqueur « My Orders » et pas l’ancien avis d’ouverture. Le SSR Saint-Léonard ne contient ni l’ancien ID DoorDash inactif `33598081`, ni l’ID NDG `28040070`. `PROBE_VALID=True`, zéro échec.
- **SHA et code :** SHA servi `78202d4b` différent du SHA complet de main. Le compare `78202d4b...c3ae16f619436a7a34bd593b9f3c09ae863f4786` est documentation-only (5 commits / 0 behind; seuls WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE et notes d’audit), sans changement de fichier applicatif. Le code applicatif servi correspond donc au code applicatif courant, mais **pas le SHA Git complet**.
- **Déploiement :** dernier workflow fallback observé sur le précédent HEAD [48827285192](https://github.com/takatakca/pppmtl/actions/runs/48827285192) **SKIPPED**; il ne prouve ni échec ni réussite du Coolify natif. Aucun déploiement validé pour ce nouveau HEAD lors du contrôle; journaux/événements Coolify natifs non accessibles. Aucun deploy/restart/fallback activé.
- **PR :** [#36](https://github.com/takatakca/pppmtl/pull/36) CLOSED / UNMERGED; [#41](https://github.com/takatakca/pppmtl/pull/41) CLOSED / UNMERGED. [#79](https://github.com/takatakca/pppmtl/pull/79) OPEN / DRAFT / UNMERGED, parseur vocal distinct non raccordé au parcours commande; à laisser hors de ce closeout. #45 concerne Po Poulet, hors périmètre.

### Saint-Léonard — configuration et canaux

La source actuelle `src/config/locations.ts` pour `loc-saint-leonard` indique l’adresse 5839 Rue Jean-Talon E, H1S 1M4, état `open`, heures configurées du lundi au dimanche 11:00–23:00, `ordering: emptyOrdering`, `legacy: {}`, `menuScope: "not-published"`. Aucun canal PPP Direct, Uber Eats, DoorDash ou Skip n’est activé dans la configuration locale. Ne jamais substituer les URL NDG. Les contrôles SSR prouvent l’absence des deux anciens ID DoorDash, pas la disponibilité d’un checkout ou d’une marketplace.

### Preuves de production encore manquantes — 0/6

1. PostgreSQL de production : migrations appliquées, rôle `ppp_app` à privilèges limités/RLS, backup et restauration vérifiée.
2. Commande + paiement Clover durablement persistés et réconciliés.
3. Webhook signé de production et rejeu durable idempotent après reprise.
4. Preuve de remboursement dans l’environnement autorisé.
5. Worker/outbox/scheduler et impression cuisine physique exactement une fois, y compris récupération.
6. Reçu réellement livré par SMTP.

Les tests CI PostgreSQL/Clover utilisent une base temporaire et des simulateurs; ils ne sont pas des preuves de production.

### Propriétaires — action exacte

- **Opérateur Coolify/hébergement :** fournir un dossier expurgé strictement read-only pour la ressource `r13hz1mmbi4eeoc6ssxbvxnv` : révision image/conteneur, readiness et Deployment/Events/Logs; état des migrations, rôle/RLS; dernier backup + résultat du restore-test; outbox/worker/scheduler; présence/statut du webhook sans valeurs; file imprimante et preuve print-once/récupération; état SMTP et preuve de livraison expurgée. Aucun secret, cookie, donnée client, restart, déploiement ou changement de configuration.
- **Matt/propriétaire :** décision écrite sur Poutine Steak (maître 7,56 $ vs Clover 9,00 $), cheesecake entier (60,00 $ vs 66,58 $), photos Pizza Tacos / Combo #5 / Combo #7 / Cheesecake Fraise; confirmer heures 11:00–23:00 et canaux réellement actifs de Saint-Léonard. Aucun changement de prix, photo, heures, lien ou fiche marchand sans approbation documentée.
- **Administrateur Google Workspace :** rendre Google Drive disponible; état actuel `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Ensuite copier la note dans le journal PPP Drive existant et relire pour confirmer. Aucune synchronisation n’est revendiquée.

Aucun achat, commande, paiement, remboursement, email, partage, accès à des données personnelles, mutation marchand, déploiement, redémarrage ou changement DNS effectué.

## 11 décembre 2026, 11 h 37 HNE — PPP : main CI verte, PR #79 en CI, 100 % encore bloqué

Main HEAD `9133d6591c769a71824b2adf73ad9bcef7c75fa3`; CI [48826625296](https://github.com/takatakca/pppmtl/actions/runs/48826625296) SUCCESS 2/2. Le fallback de déploiement [48826766256](https://github.com/takatakca/pppmtl/actions/runs/48826766256) est SKIPPED. Cela ne prouve ni échec ni réussite du Coolify natif; ses journaux/file restent non consultés et non accessibles. Aucun deploy/restart/fallback activation.

PR [#79](https://github.com/takatakca/pppmtl/pull/79) est OPEN / DRAFT / UNMERGED / mergeable=true, base actuelle `9133d65`, head courant `ce3c681a90c5387ef51126ef8c1a96396e6e7b7a`, compare main→head : 12 commits ahead / 0 behind, exactement deux chemins `src/lib/voice-order.ts` et `src/lib/voice-order.test.ts`. Le head est un merge deux parents : main courant premier parent, historique vocal antérieur second parent. PR #57 et #78 sont CLOSED / UNMERGED en doublons de snapshots base anciens; branches et commits conservés, aucune histoire réécrite.

CI du head exact `ce3c681` : run [48826780041](https://github.com/takatakca/pppmtl/actions/runs/48826780041) EN COURS à 11:37 HNE; jobs build/quality et PostgreSQL démarrés. Le head précédent `677bd0b` a CI [48826520560](https://github.com/takatakca/pppmtl/actions/runs/48826520560) SUCCESS 2/2, mais ce résultat n'est pas substituable à la CI du nouveau SHA. Ne pas déclarer la nouvelle tête verte avant fin de ses deux jobs.

Le parser vocal reste autonome, non raccordé à `/order`, ItemSheet ou au panier. La recherche vocale actuellement visible reste speech-to-search; le hook utilise encore `en-CA` pour l'application en espagnol. Il reste à intégrer revue/confirmation humaine ligne par ligne, locale ES, microphone physique, navigateur mobile, clavier/focus et lecteur d'écran. Aucun ordre vocal ne peut être passé avec ce port actuel.

Preuve LIVE runner la plus récente : [48720289924 tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), le 11 décembre 10:37:32–10:37:33 HNE : apex et www 8/8 HTTP 200 pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`; health `status=ok`, SHA `e286613cc65871e35b99a457d80560435e9ace7a`. Les différences source entre ce SHA et les HEAD docs de main sont uniquement documentaires; l'application servie correspond au code applicatif main par filiation. Aucun nouveau GET runner n'a été exécuté dans cette relève. Le lecteur Web ne lit pas `/healthz` sur les deux hôtes, ce qui est une limite du vérificateur, pas preuve d'une panne.

Les crawls publics actuels ouvrent l'accueil (`173 items`) et `/order` (17 catégories, panier vide à `$0.00`); aucune commande/paiement n'a été soumis. `/orders` SSR montre encore `Loading orders…`; le diagnostic Chromium anonyme antérieur [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) a confirmé l'état `No orders` après hydratation avec l'unique fonction de lecture `listMyOrders`. Ceci ne prouve pas l'historique privé d'un client réel. Saint-Léonard affiche explicitement `Online ordering unavailable here`, avec téléphone et lien de consultation Uber Eats; la disponibilité par adresse et l'approbation des heures restent propriétaires.

Les six contrôles opérationnels de production restent 0/6 : migrations PostgreSQL/RLS/rôle limité et backup/restore; commande/paiement Clover durables; webhook signé + anti-rejeu/idempotence durable; remboursement; impression physique kitchen exactly-once + recovery; SMTP/reçu livré. Les tests PostgreSQL CI utilisent un service temporaire, pas la production.

Action opérateur : fournir un dossier expurgé, strictement read-only, pour PPP Coolify `r13hz1mmbi4eeoc6ssxbvxnv` : SHA/image/conteneur/readiness/logs natifs; historique migrations 0001–0003; rôle `ppp_app`/RLS/privilèges; dernier backup et restauration testée; outbox/worker/scheduler; statut webhook sans valeurs; queue/imprimante et preuve print-once; preuve SMTP/reçu livré. Aucune valeur secrète, aucun renseignement client; aucun restart/deploy.

Action Matt/propriétaire : arbitrer Poutine Steak master 7,56 $ vs Clover 9,00 $, cheesecake entier 60,00 $ vs 66,58 $, approuver photos originales Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise, confirmer heures et canaux par succursale. Aucun changement sans décision écrite.

Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun accès, lecture, écriture ou sync fait/revendiqué. Administrateur doit rendre Google Drive disponible; ensuite copier la relève dans le journal maître PPP existant et vérifier le read-back.

Aucun achat, commande, paiement, remboursement, écriture marchand, deployment, restart, DNS, secret, impression production, donnée personnelle approuvée/partagée ou email. Aucun email TERMINÉ envoyé. **Main CI verte; code LIVE par filiation du dernier SHA runner; PR #79 en CI; preuves prod 0/6; PPP NON FINALISÉ à 100 %.**
## 11 décembre 2026, 11 h 35 HNE — PPP : PR #79 clean-base, CI verte, preuves production restantes

Main courant `cf2880100b03c502bc53d6a2dc852ab9ee004941`; CI [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2. Depuis le checkpoint `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`, les 6 commits main portent uniquement sur WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT et notes d'audit; aucun fichier applicatif n'a changé. Le SHA public servi enregistré `e286613cc65871e35b99a457d80560435e9ace7a` est l'ancêtre direct du `main` d'alors, et le code applicatif demeure inchangé à travers les deltas documentaires. Le SHA docs `cf28801` n'est pas affirmé comme runtime SHA.

PR [#79](https://github.com/takatakca/pppmtl/pull/79) est OPEN / DRAFT / UNMERGED / mergeable=true, base exacte `cf28801`, head `66ad57cf2cab8b1d7de5551a082388e3994dcc96`; compare current main→head : 10 ahead / 0 behind et exactement `src/lib/voice-order.ts` + `src/lib/voice-order.test.ts`. Runs exact-head `48825872053` et `48825981723` ont tous deux SUCCESS 2/2 : build Nitro, TypeScript, lint, tests complets et PostgreSQL. PR #78 est CLOSED / UNMERGED (base metadata restée sur c08378 après les notes concurrentes); PR #57 reste CLOSED / UNMERGED. Leurs branches et commits ne sont pas supprimés; aucun historique réécrit, aucune fusion de code vers main.

Le parser EN/FR/ES reste un utilitaire testé seulement, non raccordé à `/order`, ItemSheet ou au panier. La route actuelle reste speech-to-search; la locale espagnole du hook pointe encore vers `en-CA`. Il reste une intégration UI avec revue et confirmation humaine de chaque ligne, la locale de reconnaissance ES, ainsi que les tests microphone physique, mobile, clavier/focus et lecteur d'écran. Ne pas présenter voice ordering comme live.

Preuve LIVE : dernière sonde runner GET-only enregistrée [48720289924, tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), 11 décembre 10:37:32–10:37:33 HNE, 8/8 HTTP 200 sur apex et www pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`; les deux health répondaient `status=ok`, service `pppmtl`, SHA `e286613cc65871e35b99a457d80560435e9ace7a`. Pas de nouvelle sonde runner dans ce checkpoint. Le lecteur Web actuel ne peut lire `/healthz` sur les deux hôtes — limitation de lecture, non preuve d'une panne. Le crawl public du 11 décembre ouvre la page d'accueil et `/order` : 173 items, 17 catégories, NDG, panier vide `$0.00`; aucune commande ni transaction. `/orders` affiche le marqueur SSR `Loading orders…`; le précédent test Chromium read-only [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) avait résolu après hydratation vers l'état anonyme `No orders` via `listMyOrders` HTTP 200, pas vers l'historique d'un client réel. La page Saint-Léonard précise « Online ordering unavailable here » et propose appel/menu Uber Eats; ne pas lui attribuer PPP Direct disponible.

Fallback GitHub→Coolify le plus récent sur main [48825926680](https://github.com/takatakca/pppmtl/actions/runs/48825926680) est SKIPPED (d'autres runs successifs sur le même SHA aussi). Journaux/file Coolify natifs restent inaccessibles. SKIPPED ne signifie ni échec ni succès du déploiement natif. Aucun restart, deploy ou activation du fallback.

Six preuves de production restent 0/6 : migrations PostgreSQL/RLS/rôle limité + backup/restore; commande/paiement Clover persistés; webhook signé et anti-rejeu/idempotence durable; remboursement; impression physique cuisine exactly-once/récupération worker; reçu SMTP réellement livré. Les jobs PostgreSQL CI utilisent un serveur temporaire et ne prouvent pas la production.

Opérateur (lecture seule) : fournir un relevé expurgé de la ressource PPP Coolify `r13hz1mmbi4eeoc6ssxbvxnv` : SHA/image/conteneur/état health et logs natifs; historique migrations 0001–0003; rôle `ppp_app`, RLS et privilèges; dernier backup et restauration testée; outbox/worker/scheduler; statut de présence webhook (sans valeur); queue/imprimante et preuve print-once; preuve SMTP et reçu livré. N'inclure aucun token, secret, mot de passe ou donnée client. Ne pas redémarrer ni déployer.

Matt/propriétaire : arbitrer Poutine Steak (master 7,56 $ vs Clover 9,00 $), cheesecake entier (60,00 $ vs 66,58 $); approuver les photos officielles Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirmer heures et canaux par succursale. Aucun changement tarifaire, catalogue ou marchand avant décision documentée.

Google Drive : confirmé `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Aucune lecture, écriture ou synchro Drive faite ou revendiquée. Administrateur doit réactiver/rendre installable le connecteur; après cela, copier cette note dans le journal PPP existant et faire un read-back de validation.

Aucun achat, commande, paiement, remboursement, changement marchand, impression de production, déploiement, restart, DNS, secret, partage/approbation de donnée personnelle ni email. Aucun courriel TERMINÉ envoyé. **Code applicatif LIVE par filiation; CI main et PR #79 vertes; PR #79 draft; production 0/6; PPP NON FINALISÉ à 100 %.**
## 11 décembre 2026, 10 h 52 HNE — PPP Express/Voice et état LIVE (NON FINALISÉ)

Main courant : e38540d6738fc7415a52988faab1dff716a485d0; CI exacte 48815480127 SUCCESS 2/2. La sonde publique GET-only [48720289924, tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924) a retourné 8/8 HTTP 200 sur pppmtl.com et www.pppmtl.com (/healthz, /orders, /support/order, /locations/saint-leonard). Les deux /healthz : status=ok, service=pppmtl, SHA servi e286613cc65871e35b99a457d80560435e9ace7a. Ce SHA est le parent direct de main; le delta e286613 → e38540d est documentaire seulement. Le code applicatif LIVE correspond donc au code applicatif de main; le SHA complet e38540d n'est pas celui affiché par /healthz.

Le diagnostic Chromium anonyme [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) n'a autorisé que listMyOrders en lecture : HTTP 200, chargement retiré, état « No orders » après hydratation, sans erreur JS. Cela ne prouve pas l'historique d'un client réel, qui exige son cookie PPP signé préexistant.

PR #57 Express/Voice : OPEN/DRAFT/UNMERGED, head fdf3ba5f65be7dca9fd70972855fb24297d3e696, CI exacte 48664829335 SUCCESS 2/2. Comparaison au main actuel : DIVERGED, 6 commits ahead / 92 behind, mergeable=false. Main a depuis modifié les routes/flows de commande, item-sheet, catalogue, modifiers, commandes client et checkout. Main a une recherche vocale basique, mais n'a pas le parser voice-order.ts ni le module favoris local de la PR. Conserver la branche; ne pas fusionner/copier les fichiers d'interface en bloc. Faire un port ciblé sur main courant, puis CI exacte, micro/appareil, mobile, clavier et lecteur d'écran.

Le fallback GitHub→Coolify [48815642598](https://github.com/takatakca/pppmtl/actions/runs/48815642598) est SKIPPED; le Coolify natif n'a pas été consulté. Ne pas activer le fallback ni redéployer pour compenser l'absence des logs.

Les six preuves opérationnelles de production restent 0/6 : PostgreSQL migrations/RLS/rôle limité/backup-restore; commande + paiement Clover durable; webhook signé + replay/idempotence durable; remboursement; impression physique exactement une fois + récupération; reçu SMTP réellement livré. CI PostgreSQL = environnement temporaire, pas base production.

Action opérateur : fournir un rapport expurgé, strictement en lecture seule, pour la ressource PPP Coolify r13hz1mmbi4eeoc6ssxbvxnv : révision/conteneur/readiness/logs, migrations 0001–0003, rôle/RLS, dernier backup + restauration, outbox/worker/scheduler, statut webhook, file/imprimante, SMTP; aucune valeur de secret. Pas de restart, deploy ou config change.

Action Matt/propriétaire : arbitrer Poutine Steak maître 7,56 $ vs Clover 9,00 $, cheesecake entier 60,00 $ vs 66,58 $, approuver les photos officielles Pizza Tacos, Combo #5, Combo #7 et Cheesecake Fraise, confirmer les faits d'horaires/canaux des succursales. Ne pas modifier les prix/heures/canaux sans décision écrite.

Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. GitHub uniquement; aucune synchronisation Drive faite ou revendiquée. Action : administrateur rend le connecteur actif/installable, ensuite recopier la note dans le journal PPP existant et relire.

Aucun achat, commande, paiement, remboursement, changement marchand, DNS, secret, déploiement, impression réelle ou email. Aucun TERMINÉ envoyé. Statut global : code LIVE confirmé; CI verte; opérations 0/6; NON FINALISÉ.

## 11 décembre 2026 — OOEUF NDG après fusion de la PR #43 (NON FINALISÉ)

- PR #43 est fermée/fusionnée au merge commit `e286613cc65871e35b99a457d80560435e9ace7a`. La tête de PR `5f76b4bc41fe2c3e79d54767eb5242c39ac13e1e` a passé la CI `48814663760` SUCCESS 2/2; la CI post-fusion du merge commit `48815044660` est également SUCCESS 2/2.
- Le diff fusionné se limite aux notes d'audit et au test de garde. Le code main garde Uber Eats et DoorDash NDG à `live:false`; le test vérifie que ces deux liens ne se réactivent pas sans preuve.
- Le workflow de déploiement Coolify pour le merge commit a été SKIPPED (`48815203026`). Le SHA servi en production ne peut pas être déduit du CI.
- Les deux pages publiques OOEUF affichent toujours les trois CTA dans des crawls anciens (5 jours / 1 jour). GET `/healthz` sur apex et www inaccessible via le lecteur web et DNS inaccessible dans le conteneur : statut, corps et SHA LIVE INCONNUS.
- Uber Eats, page ouverte le 11 décembre : « Delivery unavailable » / « Too far to deliver » avant adresse précise; FAQ globale « delivery available ». Fiche donne H4B 2V5 et 16:30–03:15, contre H3X 2B6 / 16:00–03:00 dans PPP. Ne pas activer Uber sans code postal de test approuvé et confirmation du marchand. Clover 6280 reste JS-only au lecteur. DoorDash 34525477 était indiqué inactif au dernier contrôle officiel lisible du 10 décembre; lecture directe inaccessible aujourd'hui.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune synchro Drive. Détail + prochaine action propriétaire : `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`.
- Aucun achat, commande, paiement, remboursement, modification marchand, DNS, secret, déploiement manuel ou email. **Statut : NON FINALISÉ; certification LIVE bloquée sur preuve runtime et confirmation marchande.**
## 2026-12-11 10:25 HNE — OOEUF NDG : PR #43 réconciliée, certification LIVE BLOQUÉE

- HEAD main au contrôle : 569920ec1801d848e9746f8cebf3b4c1d3ff0599; CI 48800915992 SUCCESS avec les deux jobs qualité et PostgreSQL.
- Ancienne tête de PR #43 dc087b2 : 20 commits devant / 36 derrière main; CI exacte 48675947947 échoue à ESLint/Prettier dans src/config/brands.ts:474; le job PostgreSQL est vert. L'ancienne branche réactivait Uber Eats (live:true).
- Le code actuel sur main masque Uber Eats et DoorDash NDG (live:false pour les deux). La PR est réalignée par fusion historique à deux parents et reçoit un test de non-réactivation; attendre la CI exacte de la nouvelle tête avant intégration.
- Les pages PPP OOEUF consultées sont des crawls anciens (apex 5 jours, www 1 jour) et affichent encore les trois CTA. /healthz inaccessible via lecteur web et DNS échoue depuis le conteneur. SHA LIVE / statut HTTP : INCONNUS. Ne pas confondre crawl, CI vert et déploiement.
- Clover 6280 ne fournit qu'une coquille JavaScript au lecteur. Uber Eats est contradictoire (livraison déclarée indisponible vs disponible) et présente H4B 2V5 / 16:30–03:15, contrairement à H3X 2B6 / 16:00–03:00. DoorDash 34525477 était indiqué inactif le 10 décembre. Aucun parcours marchand validé.
- Workflows Coolify GitHub Actions observés sur main : SKIPPED; mode natif Coolify non consultable. Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE; GitHub seulement.
- Prochaines actions propriétaire / opérateur : (1) preuve autorisée et horodatée GET /healthz + SHA du runtime Coolify pour apex et www; (2) confirmer dans les portails officiels Clover 6280, Uber Eats NDG (adresse / heures / zone), DoorDash 34525477; (3) attendre CI exacte de la nouvelle PR; (4) administrateur réactive Drive.
- Aucun achat, commande, paiement, remboursement, modification marchand, DNS, secret, déploiement manuel ni email. **NON FINALISÉ.** Détail : docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md.

## 2026-12-11 09:12 HNE — audit public actualisé (NON FINALISÉ)

- Public homepage/menu are reachable; current catalogue shows 173 items / 17 categories. `/order` renders a menu/cart shell with a $0.00 summary, not verified checkout. No order/payment was attempted.
- `/orders` stayed at “Loading orders…” in the current public read; `/track` presents order-channel choices but no receipt lookup was tested. Two operational branches are listed; Saint-Léonard explicitly says PPP online ordering is unavailable there.
- Rewards registration/points, online gift-card purchase and live offers remain inactive per their own public pages. Public review snippet is 4.0/21 with last sync 2026-08-09; refresh the data.
- `/healthz` status/body/served SHA are unknown: web reader inaccessible and audit container DNS failed. Neither is evidence of production outage. No LCP/INP/CLS/Lighthouse or real mobile/browser acceptance was captured.
- Footer subscription controls conflict with “email offers unavailable” messaging. Validate policy links, consent and forms.
- Detailed evidence and P0/P1/P2 actions: `docs/agent-notes/2026-12-11-ppp-public-live-audit.md`.
- Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive write. No code/PR/deploy/merchant/payment/customer-data changes; no email.
- Status: **PUBLIC SITE ACCESSIBLE; RELEASE NOT CERTIFIED; NOT FINALIZED**.

## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

## 2026-12-10 17:03 HNE — PPP finalization checkpoint: source CI green, production/runtime certification BLOCKED

- Exact repository: takatakca/pppmtl; latest main code SHA before documentation update: 95d745676c1f4ca848fb54acae9f6403c6c91b47.
- Merged PRs: #42 0f21fe54, #44 240d64b, #46 80a4138, #48 256e200, #49 95d7456. Each PR head and resulting main CI passed 2/2. See the top of docs/AGENT_HANDOFF.md and the dated audit note.
- Public UX improvements delivered: working mobile navigation/product interactions; corrected public route/contact destinations; Career/Franchise CTAs no longer point to the restaurant line; per-location ordering channels and temporary/closed state labels; more Spanish ordering copy; corrected combo 6–8 copy; improved accessibility across five pages.
- Exact main CI 48657984133 SUCCESS 2/2 on 95d74567. Coolify Actions deployment 48658131376 SKIPPED. No post-merge runtime SHA proof for 95d74567; last direct /healthz proof was pre-merge 361439ca at 16:52 HNE. **Status: NOT FINALIZED / LIVE SHA unverified.**
- Public crawl currently shows 173 products / 17 categories, zero active offers, Rewards not yet earning/tracking, and no online gift-card purchase. The crawler still surfaces legacy demo/subscribe markup that conflicts with current source; this increases the need to prove actual served SHA.
- Competitor gap: Pizza Expresso (NDG) advertises permanent 2-for-1 pizza, free delivery in its service zone, a $5-off-$30 coupon and 30–45m advertised ETA. PPP should not copy these offers until Matt approves the economics; PPP currently has 0 deals published.
- Google Drive is not available here (DISABLED_BY_ADMIN / NOT_AVAILABLE); do not retry. GitHub canonical notes updated.
- Remaining P0: Matt-authorized read-only Coolify/HTTP runtime proof and production DB/Clover/webhook/backup/print/SMTP evidence. Remaining owner approvals: permanent corporate/careers/franchise contact; ON2GO/Contabo hosts and logos; Poutine Steak price mismatch; three bowls and 14 missing master rows; official product images. Rewards, scheduled/group orders, coupons, privacy/legal and consent certification remain open.
- PR #47 Express/Voice remains draft, 5 commits ahead / 2 behind main; no merge until reconciled and real voice/browser acceptance completed. Old PR #36 is stale. PR #39 is superseded/closed; #48 is merged. #43 (OOEUF) and #45 (Po Poulet) are distinct brands and were not touched.
- No production secret, payment/refund, merchant configuration, DNS, paid trial, customer data or external communication performed. No completion email sent.
- Status: **SOURCE CHANGES MERGED + CI GREEN; NOT 100% FINALIZED; POST-MERGE LIVE SHA UNVERIFIED.**

---

## 2026-12-10 16:47 HNE — PR #36 and downstream readiness (NOT FINALIZED)

- PR #36 remains OPEN / DRAFT / UNMERGED; head `31862cfecce7826e3205d14517d93f5964e6f54b`, base recorded as `1d368f1499d6cfc79580dfa879ba2acb037a6e18`; GitHub says `mergeable=false`.
- Main at audit start: `2784fba1d97b3f414d4cfaf4caff8c7e78ca9a98`. Main is 20 commits ahead of historical PR base; feature and main have diverged, PR is 20 commits behind current main. Do not merge/rebase without explicit history-safe reconciliation.
- Exact PR-head CI [48170817390](https://github.com/takatakca/pppmtl/actions/runs/48170817390) SUCCESS 2/2. TypeScript, lint, Nitro, 326 tests passed / 14 skipped; PostgreSQL ephemeral tenant isolation/payment/worker/durable-order checks passed. PPP Express tests 4/4; Voice 31/31. CI does not establish live browser/mobile behavior or production runtime.
- Express favorites are local browser state; TAKATAK customer backend disabled. Voice source has EN/FR/ES parsing and safe review but no certified browser/mic/mobile order E2E.
- Rewards remains inactive; LOY4LTY issue #5 and merchant/webhook/refund/terms gates open. Schedule has no PPP future-slot contract. Group has no durable tenant-scoped participant/invitation/payer model. R/H/G acceptance grids remain BLOCKED/NOT RUN.
- Consent/legal, coupons, production runtime SHA, DB backups/restore, webhook replay, print-once and real Clover payment/refund remain unverified.
- Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE`; GitHub-only documentation updated. Audit note: `docs/agent-notes/2026-12-10-pr36-continuation-audit.md`.
- Status: EN COURS — NON FINALISÉ. No source changes, merge, deployment, payment/refund, merchant write, or completion email.

---

## 2026-12-09 20:16 HNE — Matt directive (c): ON2GO domain expansion blocked

Owner requests `pppmtl.com` be created in ON2GO and connected at zero cost to the existing PPP site, followed by the other restaurant-name `.on2go.ca` hosts, each with its own logo. The repo already has a multi-brand, brand-by-host architecture and per-host appearance/canonical SEO; this supports reuse of the existing codebase, not proof of the ON2GO configuration.

No ON2GO/Contabo/DNS/Coolify write access was available in this session. Google Drive connector remains `DISABLED_BY_ADMIN`; PPP Library search returned no note. Connected browser access required approval/login and was declined. Thus no live panel inspection, domain creation, DNS change, host attachment, TLS issuance, logo upload, copy, deployment or payment occurred. The domain inventory and full restaurant-host list remain unverified. Existing mail DNS must remain untouched. The previously documented Coolify target and `pppmtl.com` host mapping are historical, not current-state proof.

Latest observed CI: [48411590557](https://github.com/takatakca/pppmtl/actions/runs/48411590557) SUCCESS on `67914b0db2dca657aa38a17a419cb24396b231be`; Coolify deployment workflow for that SHA was SKIPPED. No LIVE production certification. Matt needs to provide authenticated ON2GO/Contabo management access and the exact list of restaurant-name hosts; each brand needs its confirmed official logo. No TERMINÉ email.

---

## 2026-12-09 — Pita Libanais status reconciliation

Pita Libanais is present as a brand on the shared PPPMTL platform: public route `https://www.pppmtl.com/marques/pitalibanais` was found in a current web crawl. This confirms indexed page/menu content, not direct browser checkout. Its source config has two menu rails, shared NDG/SL/Hochelaga kitchen entries, phone/email null, and all external DoorDash/Uber Eats links `live: false`. The standalone `pitalibanais.ca` is not verified as a purchased/hosted website; the recorded master company list says “à commander”. The connected mailbox `pitalibanais.ca@gmail.com` remains unconfirmed as this brand's account and was rejected in the 2026-10-30 TAKATAK email OTP test. No dedicated master fact sheet found in the recorded audit. Do not merge with Pi Pita or claim/create external accounts until Pierre/Matt confirms mailbox mapping and approves each action. ON2GO hours differ from source hours and require owner-approved correction; no external listing was changed. Google Drive is currently disabled by admin, so this audit is GitHub-only. ${noteLink}

---

# PPPMTL — project status

## 2026-12-05, 21:29 HE — Homepage Deals and Rewards LIVE (owner verified)

**Completed in production for this scope.** Owner Matt directly loaded `https://pppmtl.com/` at **21:29 HE (5 Dec 2026, Montréal)**, clicked **Deals** and **Rewards**, and confirmed both destinations rendered properly. Original navigation: Deals `#deals` (dead fragment) and Rewards `#rewards` (homepage-only fragment). Corrected routes: **`/offers`** and **`/rewards`**. Live browser titles: **Offers & Deals \| PPP Pizzeria NDG Montréal** and **PPP Rewards \| PPP Pizzeria Montréal**. The offers page shows **DEALS ON NOW — 0 ITEMS**, **No discounts are running right now**; the rewards page shows **REWARDS ARE ON THE WAY**, accurately explaining that no points accrue and sign-up is unavailable while TAKATAK-backed customer functionality remains off.

GitHub [PR #34](https://github.com/takatakca/pppmtl/pull/34) merged into `main` as **`2e8ec2dd45663026d841d942bc5481b43a4c31e7`**. CI on this merge SHA [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) **SUCCESS**, with source changes for header desktop/mobile, footer, homepage CTAs and ticker, public Rewards page FR/EN/ES and targeted regression tests. Issue [#35](https://github.com/takatakca/pppmtl/issues/35) **closed completed** with the owner's timestamped browser proof.

**Evidence precision:** Successful live route and content checks are reported by the **owner**, not independently remeasured in this session. No exact runtime SHA from Coolify or `/healthz` was read here; `2e8ec2d` is the proven GitHub **merge** SHA. The functional navigation fix is shipped; merchant-paid order / signed webhook / refund / print-once / backup operational checks remain separate and are **not proven** by this release.


Historical baseline: 2026-10-15 · branch: `main` · [repository](https://github.com/takatakca/pppmtl)

## Current update — 2026-12-05 (supersedes historical October readiness lines)

- GitHub `main` started this pass at `1ce5e0d`, with successful CI `47589551658` after PR #32/#33 merges, no open PR/issues. The project Google Doc records a Codex live `/healthz` exact-SHA verification for `1ce5e0d` at 19:47 Montréal on Dec 5, plus successful guest/mobile checkout to total $19.49 (without placing an order). This session has not independently repeated the public health check.
- Current runtime **has conditional PostgreSQL persistence** through `src/lib/orders/database.server.ts` and `durable-orders.server.ts`, including Clover order/checkout session persistence. `order-store.server.ts` is now a process cache. Historical statements that the code offers *only* in-memory orders are obsolete. This is not proof the deployed Coolify environment has database connectivity, backups, verified merchant configuration, safe worker recovery or completed real payments/refunds.
- A new source-only receipt safety guard restricts unpaid Clover `paymentUrl` to genuine HTTPS Clover domains; commits `55c32b5`, `0e345fb`, `b548b0d`. BMO Interac payment requests remain separate. New CI run `47597321884` initially pending.
- Preserve the existing closed-account UX and MontrealHub app rollout. Reassess old P0 tickets and old status matrices as dated records, not current open-issue truth.

## Product identity and current implementation

- PPP Pizzeria Montreal and franchise storefronts share a TanStack Start / React 19 / TypeScript / Tailwind application.
- Main experience, category rails, cart, order customization, brand-by-host routing, SEO / sitemaps / llms.txt and multi-language copy already exist.
- Clover real-menu overlay with mapping, option pricing, real product photography, server-side pickup checkout, signed payment webhook handling and restaurant register/KDS title/print workflow exist in source code.
- Owner decision 2026-10-28: UrbanPiper integration retired in draft PR #23; modules and credential handling removed, legacy webhook 410. Non-Clover stores point to first-party TAKATAK Food Hub **as intent only**, no active order transport. Marketplace storefront links are preserved. See `docs/integrations/foodhub.md`; no production merge/deploy verified.
- Business facts from PR #4 were merged: NDG 16:00–03:00, Saint-Léonard 10:00–23:00, Hochelaga listed across brands with hours unpublished until confirmed.
- On 2026-10-14 the payment return screen was corrected not to treat `?paid=1` as proof of payment, order quantities/modifiers were hardened, and an authenticated operations/guest-receipt security seam was added.

## Readiness matrix

| Area | Source status | Production status |
|---|---|---|
| Brand storefronts and catalog | Implemented | DNS/live domains still to verify |
| Clover price mapping/checkout | Code present | Production secrets/real payment/refund not verified |
| Clover print and webhook | Code present | Durable replay tracking and retry missing |
| Orders and history | In-memory implementation | **Not production ready**; issue #6 |
| Admin/integrations | Temporary signed admin login and server guards | Requires env secrets and TAKATAK roles later; issue #5 |
| Guest receipts | Signed HttpOnly same-browser grants | Cross-device TAKATAK account backend unavailable |
| Tests/build | GitHub CI added, checks triggered | A green end-to-end result not yet established |
| Deployment | Opt-in Coolify workflow plus `/healthz` | No verified release or active target configuration |

## Security caveats

- **Do not enable paid production checkout** until durable orders, provider event deduplication and retry are implemented and tested. Current in-memory order state is insufficient for multi-worker restarts.
- Temporary admin login requires three separate server-side secrets: `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`, `PPP_ORDER_ACCESS_SECRET`; all at least 32 characters, not shared. This is not yet TAKATAK Auth.
- Customer phone number and user-controlled customerId do not authorize history. The current browser's signed grant determines which orders may be read or cancelled.
- A guest changing browsers, clearing cookies or returning after a restart may lose access to historical orders; Clover is the authoritative payment source.

## Open issues

- [#5 Authentication, authorization and tenant isolation](https://github.com/takatakca/pppmtl/issues/5)
- [#6 Durable order and Clover webhook pipeline](https://github.com/takatakca/pppmtl/issues/6)

See [TASK_QUEUE.md](TASK_QUEUE.md), [AGENT_HANDOFF.md](AGENT_HANDOFF.md), [DEPLOYMENT.md](DEPLOYMENT.md), and [DECISIONS.md](DECISIONS.md).

## 2026-10-15 safety changes

- Formatter bot successfully committed the previous Prettier cleanup as `2de37b9`. Subsequent GitHub Actions jobs on October 15 have failed before publishing runner steps/logs; follow [#7](https://github.com/takatakca/pppmtl/issues/7). **No full green CI is confirmed** for newer commits.
- Real Clover Hosted Checkout is **disabled for production Clover payments in every Node environment while the order store remains in memory**. Clover sandbox/test routes remain available only with webhook verification credentials. This blocks charging customers until #6 is actually implemented.
- Clover price validation now rejects fractional, NaN, infinite, zero and >50 quantities. Guest checkout discards unverified browser-claimed TAKATAK/customer identity IDs.
- Reviewed `takatakca/takatak-v1` auth source; its current internal identity endpoints use an unrelated 1LV-specific integration credential. Do **not** reuse it for PPPMTL. See [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md).

## 2026-10-15 continuation — webhook, DB and delivery safety

- Clover Hosted Checkout now rejects signed events whose merchant ID does not match this site's merchant or whose type is not PAYMENT. On recoverable Clover REST lookup/title failures or unexpected processing exceptions, the process-local claim is released and HTTP 503/Retry-After is returned. A print failure is flagged for operator review rather than declared successful fulfilment. These are safety improvements, **not durable exactly-once guarantees** (#6 remains open).
- A production Clover payment cannot be enabled with the current in-memory store by changing `NODE_ENV`. `CLOVER_ENV=production` remains blocked until durable storage exists.
- PostgreSQL schema now uses same-tenant composite foreign keys for outbox/events, forces RLS for table owners and has a rollback-only isolation probe at `db/tests/tenant-isolation.sql`. Neither the schema migration nor the probe has been executed against a real PostgreSQL instance.
- CI has an additional ephemeral PostgreSQL 16 job. Latest verified GitHub CI run `38792224759` failed on two jobs with `runner_id=0` and `steps=[]`; no executable build/test result is available. Track issue #7.
- Optional Coolify workflow now polls the deployment's official API until `finished`, compares its actual commit with the green CI SHA and checks HTTPS `/healthz`. Deployment configuration remains disabled/unverified.

## Late-session hardening (2026-10-15)

- Clover integration mocks explicitly use `CLOVER_ENV=sandbox`; production quotations and payments now fail closed when live Clover inventory cannot be fetched. Production readiness also requires a Clover REST token and durable order storage (still absent).
- `db/migrations/0002_ppp_atomic_payments.sql` adds secure tenant-scoped, idempotent order-creation and verified-webhook/payment-to-title-outbox SQL operations; `db/tests/atomic-payments.sql` tests them. **Neither is applied or proven by a working PostgreSQL runner yet.** The backend still uses the in-memory order store.
- Public Clover webhook bodies are now capped at 128 KiB before signature verification; streaming/body-length regression tests committed.
- The production-payment lockout remains active; this is a security improvement, **not** a successful payment, fully durable implementation or live deployment.

## 2026-10-16 — SQL repair and transactional adapter progress

- Discovered that `db/migrations/0002_ppp_atomic_payments.sql` had an **invalid, truncated payment-digest expression and duplicated trailing SQL after its first COMMIT**. Repaired the migration in commit `3eba0bbb1`. Earlier claims that 0002 was ready to apply are superseded; the corrected SQL still requires a real PostgreSQL staging run.
- Added a dependency-free structural migration preflight (`scripts/check-sql-migrations.mjs`), five negative/positive `node:test` fixtures, and an extra PostgreSQL CI step. A local reproduction of the preflight tests passed 5/5; inspected both migrations' actual GitHub contents and saw one BEGIN/COMMIT pair and balanced function delimiters. **No live PostgreSQL syntax/execution proof.**
- Added `src/lib/orders/postgres-transactions.server.ts`: parameterized transaction-local tenant context, rollback/release safety, atomic create-order SQL function call, durable Clover checkout-session association, and recorded-payment SQL function call. Added mocked database transaction/identity/redirect tests. **These functions are not yet wired into the existing synchronous in-memory order path or any real database pool**; `ordersPersistAcrossRestarts=false` and Clover live payment guard remain unchanged.
- GitHub Actions job provisioning issue #7 remains open; neither the app build nor the PostgreSQL test suite is confirmed green on this source.

## 2026-10-16 — fulfillment worker and webhook safeguards (source-only)

- Updated PostgreSQL migration `0002_ppp_atomic_payments.sql` to **reject reused idempotency keys** when immutable checkout intent differs (location, provider, customer reference, items, customer, order type, address or notes). `db/tests/atomic-payments.sql` now checks changed cart and changed location rejection.
- The production Clover webhook refuses to reconcile/retitle/print when the active order store is still in memory: a valid signed payment event receives retryable HTTP 503. Sandbox webhook tests remain explicit; a new regression test covers this production block.
- Added `0003_ppp_fulfillment_leases.sql` and `db/tests/fulfillment-leases.sql`: RLS-scoped `claim_due_fulfillment` leases with per-claim UUID fencing tokens, `finish_fulfillment` with controlled title retry and print-after-title, and `quarantine_expired_prints` to require operator review for ambiguous physical prints. SQL is wired to the PostgreSQL CI job, but **has not run on a real database**.
- `src/lib/orders/postgres-transactions.server.ts` now includes typed, injected-pool claim/complete/quarantine primitives with unit tests. These are **not** a running worker, real provider integration or live payment backend.
- Structural source readback: migrations 0001/0002/0003 each have one top-level BEGIN/COMMIT and balanced function delimiters. GitHub Actions continues to fail without an allocated runner; no successful build, real SQL probe, production payment, or deployment is attested.

### 2026-10-16 — provider-aware worker source added

`src/lib/orders/clover-fulfillment-worker.server.ts` now implements **one opt-in batch** of paid-order/reconciliation work using the injected PostgreSQL pool: it reads the tenant-scoped PAID Clover order, verifies session and payment ID against the durable outbox, reads Clover provider state before touching a title/print, titles when necessary, skips already-printed orders and quarantines uncertain print outcomes. `src/lib/orders/__tests__/clover-fulfillment-worker.test.ts` adds mocked tests for title already present, incorrect payment association, already printed, uncertain print and expired-print counts. This source does **not** register a scheduler, live endpoint, verified TAKATAK tenant resolver or database connection; it has NOT executed on a GitHub runner or been deployed.

## 2026-10-28 — Mobile menu, Clover modifiers and project-history handoff

- Two simultaneous 28 Oct GitHub agents detected; preserved their commits rather than repeating edits: `b927e59f8` fixes category-chip scroll/jump/sticky rail; `b88ec0f62` fixes required-choice modal scroll; `747cb837c` reduces staggered mobile grid lag; `a9389f835` orders real Clover groups (base choice, sauce, garnish, beverage, trio, combo, extras); `c88097721` adds tests. All must be verified against a deployed exact SHA and real mobile interactions.
- CI has **assigned GitHub-hosted runners**. Run `40364935041` successfully built Nitro and typechecked, then stopped on 25 Prettier errors; PostgreSQL preflight failed one malformed Node fixture (4/5 pass). Fixed the fixture and moved its Node-only test out of Vitest discovery in commits `004e9c9`, `e1d64aa`, `9702122`; complete green CI still not proved.
- Historical evidence from 26 Oct: `48c00a4` hydration fix was verified deployed to native Coolify on Contabo vps2. A newer live SHA was **not** verified during this audit. A public HTTP check from this environment could not access `/menu` or `/healthz`.
- Google Drive PPP project handoff now at https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit and detailed GitHub note at [docs/agent-notes/2026-10-28-menu-clover-audit.md](agent-notes/2026-10-28-menu-clover-audit.md). Preserve owner-approved completed yellow Canva exports (issue #18) and the prepared-but-not-injected Clover secrets.

## 2026-10-28 — Verification update: full CI green after menu and Clover changes

- **GitHub Actions [40639386985](https://github.com/takatakca/pppmtl/actions/runs/40639386985) finished SUCCESS on commit `23043b539acdea63385d56bb3da6d31b2959c96e`.** The quality job passed Bun install, Nitro Node build, TypeScript, ESLint/Prettier and the complete configured application test suite. The database job passed migration structural preflight, PostgreSQL 16 migrations 0001–0003, limited-role tenant isolation, atomic payment and fulfillment-leasing SQL probes.
- The last SQL blocker was malformed `DO $` / `$;` in `db/tests/atomic-payments.sql`, repaired at `23043b5`; the preceding Node fixture missing `$$` was repaired at `74e1767`. Targeted source Prettier run `40639106678` successfully committed `783fe3e`.
- Green CI **does not prove interactive mobile behavior, a new live Coolify release, connected Clover merchant credentials or real transactions**. Source-only runtime and payment release gates #5/#6 remain in place; keep testing on the verified deployed SHA before reporting customer-visible success.

## 2026-10-28 — Second pass: menu-to-cart integrity (verified source)

- Advanced the owner-requested menu QA beyond scroll/visual work: `checkSelections` now rejects malformed JSON modifier values without throwing, and `canAddCartLine` gates the cart with current Clover required groups, availability, selected store and 1–50 safe integer quantity. Restored carts and reorders are checked/re-priced; reorder no longer mutates the live React state array. Mobile item dialogs reset to the first product choice on product swap and contain scrolling; cart has Escape and 50-unit limit.
- Additional tests exercise genuine PPP pita modifier requirements and malformed/null selections. Static snapshot check covered **175 items and 218 Clover groups**, finding zero missing references or groups whose available choices fell short of the required minimum.
- **CI proof:** GitHub Actions [40644711329](https://github.com/takatakca/pppmtl/actions/runs/40644711329) = SUCCESS on source SHA `3a584d6d8664d8621274618d04aa1367a3ffedef` (Node build, TS, lint, Vitest, PostgreSQL 16 migrations/tenant/payment/worker probes).
- **Not proven:** actual live Coolify SHA, mobile touch behavior, live Clover merchant/API, production DB/TAKATAK auth and paid checkout. Previous fail-closed payment gate remains. Full dated audit: [cart reliability notes](agent-notes/2026-10-28-cart-reliability-audit.md).

### 2026-10-28 — Runtime checkout API guard completed

Additional safe-request validation in `src/lib/orders/order-service.ts` and `src/lib/orders/orders.functions.ts` prevents malformed, null or oversized incoming browser checkout JSON from being dereferenced or reaching `createOrder` before server checks. Tests cover missing customer, wrong field types, invalid lines and >100 lines. **GitHub CI [40645275982](https://github.com/takatakca/pppmtl/actions/runs/40645275982) succeeded on code SHA `db58af73e7c1c42d3d261772195eb28de918a5c9`**, including all configured application tests and PostgreSQL 16 probes. This is not proof of an Oct 28 live Coolify rollout or paid Clover checkout; production prerequisites remain pending. See [full technical audit](agent-notes/2026-10-28-cart-reliability-audit.md).

## 2026-10-28 — Saved-cart recovery and modal keyboard reliability (third pass)

- Browser restoration now uses `reconcileSavedCart` to revalidate/prune/reprice historical cart lines against current Clover snapshot; instead of silently removing obsolete items or choices, the UI displays a dismissible English/French/Spanish notice with removal/update counts and a Review cart action. Valid Clover choices are preserved.
- `src/lib/use-dialog-keyboard.ts` supplies Tab/Shift-Tab focus containment, Escape close and previous-focus restoration for item customizer and cart; related-item swaps no longer rerun dialog focus restoration. Confirm interactions on real mobile/browser devices separately.
- Regression tests cover real pita choices, changed prices/options, invalid stores/items/quantities and malformed saved JSON. **GitHub CI [40646740316](https://github.com/takatakca/pppmtl/actions/runs/40646740316) SUCCESS for source SHA `297c0f9e2d4a657228638f90d7a0f5c5546acdd3`**, full app and PostgreSQL 16/RLS/payment/worker tests.
- No verified live Coolify image revision, device QA, production persistent orders, live Clover provider credential/merchant or production paid transaction. Existing payment safety gate remains intact. [Technical note](agent-notes/2026-10-28-cart-reliability-audit.md).

## 2026-10-28 — Evening release safety audit and inventory isolation

- **Source security fix:** `src/lib/orders/order-service.ts` now rejects sold-out items and products not offered by the requested restaurant before order creation. Previous negative availability check was built from an already filtered `getItems(locationId)` map and could miss invalid items. Clover delivery is refused at the server validation boundary (pickup only), before creating an order.
- Incoming checkout fields/choice counts are bounded by length as defense against malformed or oversized JSON. New regression tests cover merchant-sold-out item, wrong-store item, delivery rejection before creation, and oversized input; existing forged webhook tests preserved.
- **CI proof:** [40648225513](https://github.com/takatakca/pppmtl/actions/runs/40648225513) SUCCESS at source commit `eff248a211680e96b0879e455bdadc219e963202` (Nitro build/TypeScript/lint/tests and PostgreSQL 16 RLS/payment/worker). Additional admin auth guard commits `77555eb`, `8ce7481`, `2ea9781`, `28fbf21` reject malformed/oversized administrator credential payloads, with tests; check latest CI before claiming those commits individually verified.
- **Release decision:** site/UI source can be submitted to the already-authorized Coolify auto-deploy path only after verifying actual production SHA/health and mobile smoke; **paid checkout NO-GO** while in-process orders, unverified DB/merchant credentials and missing TAKATAK tenant scope remain. Read [evening release gate](agent-notes/2026-10-28-release-security-gate.md).

## 2026-10-28 — New guest order input/security CI proof

The guest read/list/cancel functions now refuse malformed/oversized runtime JSON before field access and only allow signed HttpOnly receipt grants as before. Oversized guest receipt/admin cookies fail verification early, with tests for valid and invalid cookies. Exact source CI 40740449073 on df190758e and 40740927778 on 762972778 both SUCCESS, with application and PostgreSQL 16 jobs green. Latest known pre-change main 82a1feb7 had CI 40660324160 green. Not a verified Coolify deployment; live payment remains blocked by in-memory storage and #5/#6/#13.

## 2026-12-09 — Pita Libanais facts reconciled; launch still blocked

Canonical master v3 resolves the phone distinction: agency +1 514-825-2825; restaurants +1 450-999-4999. Pita page uses the restaurant line. NDG postal H3X 2B6 and hours 16:00–03:00; Saint-Léonard H1S 1M4 and 11:00–23:00. Hochelaga address 3583 Rue Sainte-Catherine E, H1W 2E6 remains listed for Pita; its hours are unapproved. PPP Pizzeria's temporarily_closed status at that same address is not Pita's lifecycle status. Pita DoorDash IDs found historically (NDG 28719391; Hochelaga 33596955), not current live-order proof. Public Order online CTA destination inaccessible; all source-config external Pita links stay live:false. No code changes justified; source SHA 1d368f... CI 47857159501 green; docs-only main HEAD 6f61023.... No Pita PR; unrelated draft PR #36 open. Drive disabled by admin; live merchant portals, Hochelaga confirmation, Coolify runtime SHA and guest checkout remain blockers. Details: docs/agent-notes/2026-12-09-pita-libanais-resolution-pass.md.

---

## 2026-12-09 16:40 ET — CI green; production still not certified

CI run 48317964794 on fbb0a7fa43a2701d5bc5981ae3d7193aa021e4c5 completed SUCCESS: app build/typecheck/lint/tests and PostgreSQL schema/tenant-isolation/durable-order probes all passed. Latest public crawl (4 days old) still shows Pita Libanais at all three locations, phone (450) 999-4999, NDG 16:00–03:00, SL 11:00–23:00, Hochelaga call for hours, and Order online CTA. Direct page open failed; this is crawl evidence, not live interaction or checkout proof. Drive remains administrator-disabled. Merchant portal, CTA target, guest checkout and Coolify runtime SHA remain unverified; no deployment or paid action. Full note: agent-notes/2026-12-09-pita-libanais-ci-page-recheck.md.

---
## 2026-12-11 11:28 HNE — PPP NDG release and operational status

**Status: application LIVE on both hosts; project NOT FINALISÉ.** Main `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`; exact main CI [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621) SUCCESS 2/2. Latest GET-only public run [48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924): apex and www both return status=ok and exact current main SHA; all eight GET endpoint checks HTTP 200. Anonymous Chromium /orders [48806879435 attempt 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435) resolves after hydration to anonymous No orders state; does not certify private customer receipts. Fallback deploy [48824945517](https://github.com/takatakca/pppmtl/actions/runs/48824945517) SKIPPED; native Coolify logs remain unavailable.

CI and PR #67/#74 code fixes are merged. PR #78 (voice intent parser) is OPEN/DRAFT, exact CI 48825025958 SUCCESS 2/2, but parser remains isolated and not wired to the ordering UI; retain draft pending review UI, language and physical microphone/device/accessibility acceptance. PR #57 closed without merge as superseded; old PR #71 closed without merge because its docs checkpoint diverged and has been superseded. Separate PR #45 is outside PPP NDG.

Production operational evidence remains **0/6**: (1) production DB migrations/RLS/limited role and backup/restore, (2) durable Clover order/payment, (3) signed webhook and durable replay, (4) refund, (5) physical print-once/recovery, (6) SMTP receipt delivery. Tests use isolated CI PostgreSQL. See current audit note `docs/agent-notes/2026-12-11-ppp-finalization-current-checkpoint.md` and issue #37. Operator must provide redacted read-only Coolify/DB evidence for resource `r13hz1mmbi4eeoc6ssxbvxnv`; Matt must approve price/photo/hour/channel discrepancies; customer receipt test must use an existing signed browser cookie. Drive remains DISABLED_BY_ADMIN; no sync.


## 11 décembre 2026, 11 h 30 HNE — OOEUF NDG : état actuel

PR #43 est fusionnée. HEAD main `cf2880100b03c502bc53d6a2dc852ab9ee004941`; CI exact [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2. Deploy Coolify [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) SKIPPED. Le runtime public a été prouvé en GET-only à SHA `c08378f...` sur apex et www (8/8 HTTP 200), et le compare c083→cf288 ne contient que six fichiers docs; le SHA complet n'est pas strictement égal au HEAD. Le log indique `equals_target=False` face au `target_main` de cette exécution; ne pas décrire ce test comme une égalité exacte avec main.

Pour OOEUF, source + test maintiennent Uber Eats et DoorDash NDG à `live:false`. Les snapshots de page publique de 2–5 jours montrent encore les CTA, sans preuve de HTML actuel; Clover 6280 est JavaScript-only pour le lecteur; Uber Eats affiche livraison indisponible/too far et H4B 2V5 + 16:30–03:15 (en conflit avec H3X 2B6 + 16:00–03:00 PPP); DoorDash 34525477 indique « OOeuf is not active ». Statut OOEUF **NON FINALISÉ**. Les actions exactes sont consignées dans `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md` (preuve GET route OOEUF + Coolify read-only par opérateur; confirmation Clover/Uber/DD par opérateur marchand; réactivation Drive par administrateur). Drive demeure `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, non synchronisé.


## 11 décembre 2026, 11 h 40 HNE — OOEUF : preuve publique fraîche

Les deux fiches [apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) ont été ouvertes aujourd'hui. Le bloc principal OOEUF ne montre qu'un CTA vers Clover 6280; pas de boutons Uber Eats/DoorDash OOEUF. Le footer partagé du site PPP présente toutefois des liens génériques PPP Direct/Uber Eats/DoorDash/Skip : les deux liens marketplace testés pointent vers PPP Pizzeria (NDG), et non OOEUF. Owner doit décider de masquer ou d'étiqueter ce groupe dans les pages `/marques/$brandId`; aucun changement sans décision.

La page Clover 6280 est JS-only au lecteur. Uber Eats OOEUF NDG indique Delivery unavailable, H4B 2V5, 16:30–03:15 (contre H3X 2B6, 16:00–03:00 dans PPP); DoorDash 34525477 affiche OOeuf is not active. Uber/DD restent `live:false`.

Sonde GET-only [48720289924 attempt 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150130884025 : 8/8 GET HTTP 200 sur apex/www; /healthz sert SHA `78202d4...`. Journal indique `equals_target=False` contre l'ancien `target_main=84cb2f...`; compare 78202d4→main `c3ae16f...` = 5 commits docs-only, aucun changement de code applicatif. Main CI [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) était encore pending au dernier contrôle; CI précédent [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) SUCCESS 2/2. Les jobs Coolify du main précédent étaient SKIPPED; preuve de l'état natif et GET direct de /marques/ooeuf hash/SHA restent à fournir.

Blocages : décision owner footer; opérateur Coolify fournit GET horodaté /healthz + /marques/ooeuf sur deux hôtes et état resource read-only; opérateur marchand confirme Clover/Uber/DD; Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro. Statut NON FINALISÉ; aucun achat/commande/paiement/remboursement/déploiement/email.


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


## 11 décembre 2026 — OOEUF NDG, revalidation 12:20 HNE

Main `94184988c0da0b6f1196c38b20344e12931eaa16`; CI exact [48835312427](https://github.com/takatakca/pppmtl/actions/runs/48835312427) SUCCESS 2/2; workflow Coolify [48835555915](https://github.com/takatakca/pppmtl/actions/runs/48835555915) SKIPPED. PR #43 fusionnée à `e286613...`. Preuve GET-only [48720289924 tentative 14](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/14), job 150159437809 : apex+www /healthz HTTP200, SHA servi `07a81de...`; les autres trois routes sur les deux hôtes aussi HTTP200 (8/8). Le compare 07a81de→941849 est 2 commits ahead/0 behind, deux fichiers documentaires seulement : le code LIVE est donc identique au code applicatif main, sans égalité du SHA complet. Le script affiche un comparator false périmé car il compare à l'ancien `84cb2f...`; les SHA `served=` sont bien `07a81de...` sur les deux domaines.

Fiche OOEUF ouverte aujourd'hui : CTA principal Clover seul; footer partagé PPP présente PPP Direct/Uber/DD/Skip, dont Uber et DoorDash pointent vers PPP Pizzeria, pas OOEUF. Clover 6280 est JS-only pour le lecteur, donc parcours inconnu. Uber OOEUFS EXPRESS NDG indique Delivery unavailable, H4B 2V5 /16:30–03:15, Pickup tab sans test; son menu contient d'autres familles de plats et Big Matt 12,00 $ contre 10,00 $ sur la fiche OOEUF. L'association du store à la cuisine NDG reste à confirmer. DoorDash 34525477 inaccessible au lecteur aujourd'hui; le dernier contrôle officiel lisible le 10 décembre disait « OOeuf is not active ». Les deux marketplaces restent `live:false` dans le source et le test. Owner doit décider du libellé/footer. Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro.

Bloqueurs : (1) owner décide masquer ou annoter les liens de footer PPP; (2) Matt/opérateur marchand vérifie Clover 6280, l'identité/menu/prix/adresse/heures/canaux Uber, et le statut DoorDash 34525477; (3) opérateur Coolify fournit logs/état natifs read-only et GET horodaté /healthz + /marques/ooeuf apex/www; (4) admin Workspace réactive Google Drive puis sync et relecture. Aucun achat/commande/paiement/remboursement/déploiement/email/PII.


## 11 décembre 2026 — OOEUF NDG : revalidation 12:50 HNE

Statut **NON FINALISÉ**. Main 19db9634640fc46c8e32ca1d9c67794403c487ea; CI exact [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) SUCCESS 2/2; Coolify [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) SKIPPED. PR #43 OOEUF est fusionnée; seuls #79 (voix PPP) et #45 (Po Poulet) restent ouverts en brouillon. GET-only [48720289924 tentative 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) : 8/8 GET HTTP 200; SHA servi 14808285307fc0b8f71fc474b5dfe7b6c724db9f; écart au HEAD actuel de deux commits documentaires seulement (aucun code applicatif différent), mais SHA complet différent et aucun déploiement nouveau prouvé.

La fiche OOEUF n'a que Clover dans son CTA principal; les liens du footer global conduisent à PPP Pizzeria. Clover reste non vérifiable au lecteur; Uber Eats présente divergences H4B 2V5 / 16:30–03:15 / Big Matt 12 $ vs fiche OOEUF H3X 2B6 / 16:00–03:00 / 10 $; DoorDash direct inaccessible au contrôle du jour. Les deux marketplaces restent masquées dans source + test. Référence complète, preuves et actions owner/marchand/Coolify dans [la note d'audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; **aucune synchro faite**. Bloqueurs : décision owner sur le footer; confirmations Matt/opérateur Clover/Uber/DoorDash; snapshot GET-only + état du resource Coolify; activation Drive par administrateur puis write/read-back.


## 11 décembre 2026 — OOEUF NDG, revalidation publique 13:05 HNE

Main `976877943c6b3067be7f893d557c97e97eb97481`; CI exacte [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) SUCCESS 2/2; Coolify [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) SKIPPED. PR #43 OOEUF fusionnée; #79 (voice parser PPP) et #45 (Po Poulet) DRAFT, sans PR OOEUF active.

Preuve anonyme GET-only [48720289924 tentative 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) : 8/8 HTTP 200 sur apex et www; SHA servi exact `69cc43609cc97f019706b49404b9c4889fc614f0`. Compare vers main : 4 commits / 7 fichiers docs-only; aucun diff applicatif, mais SHA complet antérieur au HEAD et déploiement Coolify toujours non prouvé.

Fiche OOEUF : CTA principal Clover seulement; Big Matt 10 $, H3X 2B6, 16:00–03:00. Déjeuners (10 références) téléphone seulement. Footer PPP Direct/UE/DD/Skip dirige vers PPP Pizzeria. Clover non vérifiable au lecteur. Uber OOEUFS EXPRESS affiche H4B 2V5, 16:30–03:15, Big Matt 12 $, catalogue multi-catégories, « Delivery unavailable »; Uber PPP Pizzeria au même numéro civique H4B affiche 16:00–03:00. DoorDash 34525477 inaccessible; une autre fiche 27870472 est trouvée mais adresse absente, heures 11:00–22:40 et catalogue PPP élargi; ne pas substituer l'ID. Source et test maintiennent les marketplaces `live:false`.

Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation. Le détail, les preuves et les prochaines actions exactes sont dans [la note audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — reprise, 11 décembre 2026, 13:31 HNE

Main `f15dc59063b9bf12186043fa25616a45ead8238e`; CI [48848193724](https://github.com/takatakca/pppmtl/actions/runs/48848193724) SUCCESS 2/2; déploiement [48848458043](https://github.com/takatakca/pppmtl/actions/runs/48848458043) SKIPPED. PR #43 OOEUF fusionnée; #79 et #45 restent DRAFT hors périmètre. Preuve publique attempt20 : 8/8 GET HTTP200, mais apex sert `b8641ade...` et www sert `08270cf...`; compare vers main : trois ou deux commits, seulement deux chemins docs/worklog. Code applicatif identique, SHA de domaine différent; la sonde déclare quand même PROBE_VALID=True. Exiger parité des deux domaines et SHA exact approuvé. La page OOEUF reste CTA Clover; footer global mène aux canaux PPP Pizzeria; déjeuner 10 plats téléphone. Uber info confirme l'UUID configuré mais menu/adresse/heures/prix encore divergents. DoorDash 34525477 non accessible; 27870472 reste une fiche non attribuée à NDG. Source/test gardent live:false. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune sync. Décisions owner, confirmations marchand, snapshot Coolify + GET de /marques/ooeuf, branch protection admin requis; détail dans [note d'audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — 11 décembre 2026, 13:45 HNE

Main `ba114fe2a96bc693c7dd4dc7c587f814301ee7b9`; CI [48849900422](https://github.com/takatakca/pppmtl/actions/runs/48849900422) SUCCESS 2/2; Coolify [48850829677](https://github.com/takatakca/pppmtl/actions/runs/48850829677) SKIPPED. PR #80 fix probe OPEN/DRAFT/UNMERGED, head 46f41cc; CI [48850679122](https://github.com/takatakca/pppmtl/actions/runs/48850679122) SUCCESS 2/2. Strict probe [48850679234](https://github.com/takatakca/pppmtl/actions/runs/48850679234): expected main resolved read-only; apex+www health serve exact same ba114fe; 10/10 GET200 including /marques/ooeuf; OOEUF/Big Matt/Clover markers true; host SHA parity and expected main match true, no failures. Prior attempt20 split no longer observed. Probe correction remains in PR #80, not merged. Owner footer/breakfast decision, merchant Clover/Uber/DD confirmations, Coolify native snapshot, Drive admin enablement and GitHub branch protection remain open. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync. Status NON FINALISÉ.


## OOEUF NDG — 11 décembre 2026, 17:50 HNE : main courant et preuve LIVE revalidés

Main `3dd745f3b813800a3e23fa98725b2e976d339e6d` (PR #81 produit traiteur hors OOEUF incluse), CI [48881065739](https://github.com/takatakca/pppmtl/actions/runs/48881065739) SUCCESS 2/2; Coolify [48881201732](https://github.com/takatakca/pppmtl/actions/runs/48881201732) et [48892628519](https://github.com/takatakca/pppmtl/actions/runs/48892628519) SKIPPED. Strict probe [48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200), depuis PR #82 sur current main, SUCCESS : apex et www servent exact SHA 3dd745f; 10/10 GET200 incluant OOEUF, markers OOEUF/Big Matt/Clover vrais, no failures. CI PR #82 [48892512207](https://github.com/takatakca/pppmtl/actions/runs/48892512207) SUCCESS 2/2. PR #82 reste DRAFT/UNMERGED; ancienne PR #80 fermée sans fusion comme superseded. PR #43 OOEUF merged; #79/#45 drafts hors périmètre.

Fiche OOEUF : Clover seul CTA principal, Big Matt 10 $, H3X/16–03, 10 déjeuners téléphone. Footer global mène à PPP Pizzeria. Uber store UUID correspond au store public mais H4B/16:30–03:15/Big Matt 12 $/menu large; DoorDash 34525477 inaccessible et 27870472 non identifié NDG. Les deux liens restent live:false. Clover page JS-only.

Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune synchronisation. Blocages : owner tranche footer + déjeuner; Matt confirme Clover/Uber/DD, adresse/heures/prix/menu/modalité; Coolify fournit snapshot read-only; Workspace réactive Drive et lecture-retour; GitHub admin vérifie protection main. [Audit détaillé](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

<!-- notes PR #101 (union append-only, résolution conflit 2026-12-16) -->
# PPP — état courant angle C, 14 décembre 2026
**NON FINALISÉ — pas certifié 100 % LIVE.** Main exact `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`; CI [49299355648](https://github.com/takatakca/pppmtl/actions/runs/49299355648) SUCCESS 2/2; diagnostic fallback [49299355553](https://github.com/takatakca/pppmtl/actions/runs/49299355553) SUCCESS. Main est `protected=false`, rulesets `[]`; protection endpoint 403 `Resource not accessible by integration`. #97 diverged 109 ahead / 28 behind et exact-head CI non retrouvée; #98 CI 2/2 mais navigateur LIVE [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) FAILURE; #99 CI 2/2 mais Draft/non mergeable. Rapport parallèle [#37/7700871637](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7700871637) donne la dernière preuve LIVE historique (runtime `ae555f102112fd0a69e0fa07660c889e158552e5`, catalogue 173 attendu / 174 mobile, QA 12/48); non re-sondé dans angle C. Six preuves d’exploitation production : 0/6. Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false` dans cette session; aucune sync.

<!-- notes PR #97 (union append-only, résolution conflit 2026-12-16) -->
<!-- notes PR #97 (union append-only, résolution conflit 2026-12-16) -->
## PPP Pizzeria — source complete / live blocked — 14 December 2026, 08:29 HNE
Current main 3f86496e5b45fa9e58a41ec31c0eed409b904ea8. Main CI 49294376425 SUCCESS2/2; candidate native 49290239492 SUCCESS3/3 (Android APK/AAB, iOS simulator build artifacts); app release PR96 merged at e3681d5; candidate integrated browser QA72/72 local-only. Fresh live audit 49294472877 remains red: production serves old ae555f on both hosts; mobile catalog 174 includes Noel orderable $434.88; hydrated browser 12/48.
Fallback diagnostic 49294375984 confirms switch false/unset, webhook missing and API-token secret missing; native Coolify path is not exposed. DNS/TLS/HTTP/robots/sitemap healthy. Deployment hard blocker; do not enable fallback blindly. Drive admin-disabled, operational production proof 0/6. Full evidence in successor audit note.
## PPP Pizzeria — latest verified disposition, 14 December 2026, 08:27 HNE
**NOT 100% LIVE.** Current main 3f86496e5b45fa9e58a41ec31c0eed409b904ea8; app changes merged e3681d5, later main commits are docs/workflow only. Exact current main CI 49294376425 web job SUCCESS and PostgreSQL test steps SUCCESS; PR98 audit CI 49294472933 SUCCESS2/2. Candidate native build 49290239492 SUCCESS including Android APK/AAB + iOS simulator build artifacts.
Exact live proof 49294472877 fails: both hosts still serve ae555f, mobile catalogue still has Noël orderable at $434.88, hydrated browser 12/48 (7UP positive 12/12; stale items fail). DNS/TLS/HTTP/robots/sitemap are healthy. Diagnostic exact main 49294375984 proves fallback switch false/unset and two deploy secrets missing; native Coolify status not exposed in this session. No deployment path proven; do not enable fallback blindly. Drive admin-disabled. Production ops proof 0/6. Full evidence in dated successor audit note.
## PPP Pizzeria — disposition at 08:24 HNE, 14 December 2026
**NOT 100% LIVE.** Main is 3f86496...; the only new commit beyond diagnostic 82214f is documentation-only. PR #96 app fixes are merged at e3681d5 and candidate CI/browser QA passed (2/2, 72/72 local-only). Fresh exact-main public audit [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877): expected main 3f86496, both hosts serve old runtime ae555f, mobile catalog contains Noël orderable 434.88, browser score 12/48. No DNS/TLS outage; network endpoints healthy.
Fallback config diagnostic [49294321379](https://github.com/takatakca/pppmtl/actions/runs/49294321379) proves switch false/unset and both required webhook/API token secrets missing (no values displayed). Native Coolify context inaccessible here; no deployment logs/image/digest/rollback proof. Do not enable fallback blindly. Google Drive admin disabled; ops proof 0/6. Android candidate APK/AAB success, iOS candidate package pending. Full audit note attached to docs PR97.
## PPP Pizzeria — current checkpoint, 14 December 2026, 08:16 HNE
NOT 100% LIVE. Main SHA 82214f34a0491590fec4139082927f15d5aa9605 (only addition after release merge is non-deploying workflow diagnostic). App merge e368 has exact CI 49291586664 SUCCESS2/2. Last exact live test 49291803262 expected e368 but both public hosts served ae555f; mobile catalog still contains Noël orderable $434.88; hydrated live QA 12/48. DNS/TLS/robots/sitemap are healthy. Eight fallback deploys skipped; no native Coolify session/logs/resource/rollback.
PR100 merged diagnostic run 49294321379 queued; current main CI 49294321370 queued; exact live/transport probe to current main 822 run 49294472877 queued. Native package checks JS green, Android running/iOS queued. Drive admin-disabled. Production operating proofs 0/6. Full state in dated successor audit note.
## PPP — current status after exact post-merge probe, 14 December 2026, 08:07 HNE
NOT 100% LIVE. Main merge SHA e3681d5881a2e3fa691f45988eda38ff341c79b9; main CI 49291586664 SUCCESS 2/2. Post-merge exact probe 49291803262 dynamically expected e368, but both health endpoints served ae555f102112fd0a69e0fa07660c889e158552e5; both mobile catalogs have 174 rows including service-traiteur-noel orderable at $434.88; release checks 0/4; hydrated browser 12/48. DNS/TLS/robots/sitemap are healthy. Coolify fallback workflow was skipped eight times; native Coolify access and rollback evidence unavailable. Production operating proofs 0/6; Drive disabled by admin. Full evidence in the dated successor audit note.
## PPP Pizzeria — statut après fusion, 14 décembre 2026, 08 h 03 HNE
**NON 100 % LIVE.** PR #96 merged to main `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Candidate CI 49290239482 SUCCESS 2/2, candidate local browser QA 49290239504 SUCCESS 72/72. Post-merge production runner 49291261675 still returns old health SHA `ae555f102112fd0a69e0fa07660c889e158552e5` on apex/www; mobile catalog still includes `service-traiteur-noel`; live hydrated result 12/48 (Clean Water, Cheesecake and Noël dialogs still include Add). DNS/TLS baseline valid: A 209.145.49.63 both, www CNAME apex, HTTP 307→HTTPS, HTTPS/health/robots/sitemap 200, Let's Encrypt certs SAN-valid to Jan 24 2027. No HSTS or CAA/DS record observed.
Main CI 49291586664: DB test green; quality job queued. Native 49291586617 in progress. Enhanced transport compare `main` SHA and mobile stale IDs run 49291803262 queued. Coolify fallback prior-main 49291452327 skipped; no Coolify connector/session/logs/rollback. Drive admin-disabled. Production operational proofs still 0/6. Full detail in `docs/agent-notes/2026-12-14-ppp-successor-live-recheck-0745.md`.
## PPP production status — post-merge 14 décembre 2026, 07 h 58 HNE
PR #96 merged to main at `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Exact candidate CI 49290239482 SUCCESS 2/2; isolated acceptance 49290239504 SUCCESS 72/72 local-candidate-only. Main CI 49291586664 and native build 49291586617 queued at this checkpoint. **This is not a live deployment certificate.** Last known live SHA ae555f...; previous exact probe 10/10 GET200 but both hosts served old SHA; catalogue 173/174; hydrated browser 12/48. Post-merge transport probe/health/catalogue/browser still outstanding. Coolify deployment route not confirmed, fallback skipped; production gates 0/6; Google Drive admin-disabled this session. See `docs/agent-notes/2026-12-14-ppp-successor-live-recheck-0745.md`.
## PPP Pizzeria — état courant au 14 décembre 2026, 07 h 52 HNE
**Production : PARTIEL / NON CERTIFIÉ.** Main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; dernier runtime identifié `ae555f102112fd0a69e0fa07660c889e158552e5` (apex et www). Le probe P0 attempt47 donne 10/10 GET200 et health status ok mais 2/2 SHA mismatch. Le catalogue public reste 173/174 attendu; Noël est exposé côté mobile à $434.88; l'audit navigateur public est 12/48, les articles stale exposant encore Add. Aucun 503 n'a été observé par ces runs.
Candidat #96 non fusionné, HEAD `a0e4e3f741692fb39efe1d66f2605ed359e37159`; corrections ItemSheet/availability/mobile/location/FR-EN-ES et descriptions franchise factuelles; exact CI 49290239482 + QA 49290239504 encore pending/queued au relevé. Deploy fallback Coolify 49277148669 SKIPPED; aucune preuve de déploiement natif. Production ops 0/6. Drive admin-disabled dans la session actuelle; aucune écriture Drive revendiquée. Détail : `docs/agent-notes/2026-12-14-ppp-successor-live-recheck-0745.md`.
## PPP — statut cycle 20 — 14 décembre 2026, 06:34 HNE
**HOLD / NO-GO / NON FINALISÉ À 100 % LIVE.** PR #96 exact a823751 CI 2/2, 355 tests pass/34 skipped, mobile Node logic guards pass; native store.addLine fail-closed. Native iOS/Android bundle and exact-head integrated browser remain in progress. Public mobile catalog confirms Noël orderable=true $434.88 with checkout.onlineOrdering=true; runtime SHA ae555f != main 97c65d2; public browser 12/48. No Add click/POST/order/payment. Matt approval absent; no merge/deploy. Main protected=false; P0/Coolify skipped; production 0/6.
## PPP — statut cycle 19 — 14 décembre 2026, 06:27 HNE
**HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** Public mobile catalog on apex/www confirms Noël orderable=true at $434.88 with checkout.onlineOrdering=true; clean-water and cheesecake absent. Runtime SHA ae555f != main 97c65d2. Public browser 12/48: 7up 12/12, 36 stale deep links expose old UI; mutation=0. PR #96 exact candidate f23251a CI 2/2, 355 tests pass, QA 72/72; mobile tests pass. PR #98 CI 2/2, public catalog check 0/2, live browser 12/48. Clover Checkout NDG unconfigured only in CI, not LIVE; public checkout is enabled. Matt decision required before merge/deploy. Main protected=false; P0/Coolify skipped; production 0/6.
## PPP — statut cycle 18 — 14 décembre 2026, 06:26 HNE
**HOLD / NO-GO / NON FINALISÉ À 100 % LIVE.** PR #96 exact HEAD f23251a CI 2/2, 355 tests pass/34 skipped, browser QA 72/72, 108 labels/0 gaps; mobile catalog + mobile order fail-closed tests pass. Public runtime still ae555f != main 97c65d2; browser 12/48 with 36 stale links exposing old UI. PR #98 adds GET-only public mobile catalog check; runs 49275361214/49275360928 queued. Clover Checkout NDG unconfigured; Matt approval absent; no merge/deploy. Main protected=false; P0/Coolify skipped; production 0/6.
## PPP — statut cycle 17 — 14 décembre 2026, 06:23 HNE
**HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** Runtime /healthz 2/2 shows apex/www serve ae555f102112fd0a69e0fa07660c889e158552e5 != main 97c65d2. Public browser 12/48: 7up 12/12; 36 stale links still expose old ItemSheet and prices. Main snapshot Clean Water/Cheesecake false but ItemSheet lacks guard; cart/server reject them; Noël main true and passes. PR #96 candidate 795a871 CI 2/2, QA 72/72 local-only; new HEAD f23251a adds mobile API fail-closed tests and mobile catalog exclusion, CI pending. Clover Checkout NDG unconfigured (mobilePlace may return location_not_mapped first). Matt decision needed before merge/deploy. PR #98 CI 2/2 but public browser failed. Main protected=false; P0/Coolify skipped; production 0/6.
## PPP — statut cycle 16 — 14 décembre 2026, 06:16 HNE
**HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** Runtime /healthz 2/2 shows apex/www serve ae555f102112fd0a69e0fa07660c889e158552e5 != main 97c65d2. Browser live 12/48: 7up 12/12, 36 stale cases expose old ItemSheet (Clean Water Add $0.42; Cheesecake options/Add $8.25; Noël Add $434.88), mutation=0. Main snapshot Clean Water/Cheesecake false but ItemSheet no guard; cart/server reject them; Noël main true and passes. PR #96 candidate 795a871 CI 2/2, 353 tests pass, QA 72/72 local-only. PR #98 d1cc93 CI 2/2, live QA failed. PR #97 docs CI 2/2. Main protected=false; P0/Coolify skipped; production 0/6; Matt decision needed before merge/deploy.
## PPP — statut cycle 15 — 14 décembre 2026, 06:12 HNE
**HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** Public browser run 49264346536 FAILED 12/48: three stale deep links still show old purchase UI; Clean Water and Cheesecake are unavailable in main snapshot but ItemSheet lacks guard; cart/server reject them; Noël is available in main and passes cart/server. PR #96 candidate 795a871 CI 2/2 with 353 tests pass / 34 skipped; local browser prior head 72/72; current exact-head QA in progress. PR #98 diagnostic HEAD d1cc93 adds fast-fail UI and public /healthz SHA reads; CI and browser runs queued. Main 97c65d2 protected=false; P0/Coolify workflows skipped; production 0/6. Matt decision needed before merge/deploy; operator and GitHub admin gates remain.
## PPP — statut courant / cycle 13 — 14 décembre 2026
**HOLD / NO-GO / production 0/6.** Main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`, protected=false, rulesets []. P0 attempt46 : 10/10 GET200 mais apex/www servent `ae555f102112fd0a69e0fa07660c889e158552e5`, pas main; deux erreurs SHA. Catalogue attempt6 : 16/16 GET200, 173/174, Noël mobile-only. Deploy 49270948799 SKIPPED.
PR #96 OPEN/DRAFT/UNMERGED, HEAD `f226c2935d052b80ec4c44bd5978b6e3a8fb915c`, compare main 10 ahead/0 behind, CI 49271121612 SUCCESS 2/2, acceptation intégrée 49271121639 SUCCESS, Playwright candidat local 72/72; ItemSheet guard corrigé sur candidat uniquement. PR #98 live browser 49264346536 FAILED 36/48; 12/12 7UP pass, 36 cas indisponibles échouent; Add visible sur clean-water et Noël, sélecteur actif sur cheesecake, mutation=0. PR #97 docs HEAD initial `f8f5c144dda7637c172aaf7c4da4d8e0ff43fffa`, CI 49264638242 SUCCESS 2/2, sept fichiers docs. PR #85 confidentialité head `436ff815bafb64b14b85d3321c7a321e90d27433`, CI 49271008397 SUCCESS 2/2; BMO/Twilio précisés, suppression des données dans sitemap; branche 8 ahead/41 behind, Matt/revue juridique et sync requis.
Blocages : Matt doit autoriser séparément release SHA/rollback et arbitrer Noël/SEO/faits des succursales; opérateur Coolify doit fournir snapshot read-only de r13hz1mmbi4eeoc6ssxbvxnv et six preuves historiques; admin GitHub doit protéger main. Aucune mutation de production.
## PPP — statut cycle 12 — 14 décembre 2026, 05:25 HNE
**HOLD / NO-GO / NON FINALISÉ À 100 % LIVE.** PR #96 candidate bb7269f CI 2/2, 352 tests pass / 34 skipped, browser QA 72/72 local-only. PR #98 first public hydrated test failed 12/48: positive 7up 12/12, stale deep links 0/36 expected unavailable copy; mutation=0; Add presence not yet proven. Diagnostic commit da15f4 is running exact live browser and logs text/buttons/Add/fields with credential guards. P0 attempt46 10/10 GET200 but runtime SHA mismatch; catalogue attempt6 173/174, Noël mobile-only. PR #97 docs CI 49263951933 SUCCESS 2/2. Coolify fallback skipped by gate, no 503 observed. Production 0/6; owner/operator gates remain.
## PPP — statut cycle 11 — 14 décembre 2026, 05:20 HNE
**HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** PR #96 candidate bb7269f has explicit tests pinning Noël and three stale deep links as non-sellable; exact CI/QA pending. PR #98 live hydrated browser proof (48 cases, GET/HEAD-only, no credentials, no mutations) has standard quality and PostgreSQL jobs successful, browser job(s) in progress. P0 attempt46 10/10 GET200 but runtime SHA mismatch; runtime→main 20 commits / seven docs-only files. Catalogue attempt6 16/16 GET200 but 173/174, Noël mobile-only. Coolify fallback skipped by gate, no 503 observed by that workflow. Production 0/6; owner/operator gates remain.
## PPP — statut cycle 9 / QA finale — 14 décembre 2026, 04:59:40 HNE
**HOLD / NO-GO / NON FINALISÉ À 100 % LIVE.** PR #96 candidate 40bfd5d CI 49259533098 SUCCESS 2/2 and integrated browser QA 49259533019 SUCCESS 72/72, 108 labels / 0 gaps; local-only loopback, mutation=0. This does not prove LIVE publication. Main 97c65d2 remains unchanged; public P0 attempt46 10/10 GET200 but runtime ae555f ≠ main; runtime→main compare 20 commits / 7 docs-only paths, no application source diff. Catalogue attempt6 16/16 GET200 but 173/174, Noël mobile-only. PR #97 docs CI 49260446717 SUCCESS 2/2, P0 docs skipped. Coolify fallback 49258045817 skipped; no deploy POST, no observed 503 from workflow. Production 0/6; owner/operator gates remain.
## PPP — statut cycle 9 — 14 décembre 2026, 04:56–04:57 HNE
**HOLD / NO-GO / NON FINALISÉ à 100 % LIVE.** Main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63, protected=false. P0 attempt46 10/10 GET200 but runtime ae555f on both hosts, exact-main false (two SHA mismatches). Runtime→main Git compare 20 commits / 7 docs-only paths, no application source diff; strict exact SHA remains unproven. Catalogue attempt6 16/16 GET200, 173/174, Noël mobile-only. PR #96 candidate commit 40bfd5d added structural franchise SEO meta assertions; CI 49259533098 SUCCESS 2/2; browser QA 49259533019 pending. PR #97 remains docs-only, draft and unmerged. Coolify fallback 49258045817 skipped by workflow gate; no deploy call and no observed 503 in that workflow. Production 0/6. Owner and operator decisions/evidence remain required.
## PPP — statut courant / cycle 8 — 14 décembre 2026, 04:35–04:42 HNE
**HOLD / NO-GO / production 0/6.** Main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`, CI 49232512427 SUCCESS 2/2; `main` protected=false, rulesets `[]`, protection detail 403. PR #96 reste OPEN/DRAFT/UNMERGED au HEAD `9b93a2a91e051cff6f44335ff7c929648665abeb`, compare main→head 6/0 et 23 chemins; CI 49233774173 SUCCESS 2/2, QA navigateur 49233774239 72/72 local-only, P0 candidat SKIPPED. PR #97 documentaire reste OPEN/DRAFT/UNMERGED au HEAD de départ `a90fd70086f60e5256f6f0c9216d08ff11255a48`, 7 fichiers docs seulement, CI 49253201391 SUCCESS 2/2, P0 docs SKIPPED.
P0 frais [48892512200 attempt45](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/45), job 151539575426 : 10/10 GET200, mais apex/www servent `ae555f102112fd0a69e0fa07660c889e158552e5`, pas main; host parity true, exact-main false, deux échecs SHA, aucun déploiement. Compare runtime→main : 20 ahead/0 behind, sept chemins docs seulement, aucun delta app.
Catalogue frais [49210563517 attempt5](https://github.com/takatakca/pppmtl/actions/runs/49210563517/attempts/5), job 151540155316 : 16/16 GET200, Clover 195 items/18 catégories/226 groupes, 173 vendables attendus, mobile 174/17 catégories, parité 173/174 sur apex et www; `service-traiteur-noel` absent Clover vendable mais offert mobile. SHA runtime stable avant/après. Tests offline du validateur verts; probe LIVE échoue sur les deux offres inattendues.
Propriétaire : décisions Noël/SEO/adresses/heures/prix/canaux/IDs + approbation SHA/rollback. Opérateur : snapshot Coolify read-only et preuves historiques DB/RLS/backup/restore/Clover/webhook/refund/print/SMTP. Admin GitHub : protéger main/required checks. Aucun merge/deploy/restart/transaction/email/achat/reset/logout.
## PPP — statut courant / cycle 7 — 14 décembre 2026, 04:10–04:16 HNE
**HOLD / NON FINALISÉ / production 0/6.** Main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63, CI 49232512427 SUCCESS 2/2. Fresh P0 attempt44 job 151524202474: 10/10 anonymous GET200 on apex/www, but both serve ae555f102112fd0a69e0fa07660c889e158552e5 instead of expected main; exactly two SHA failures; no deploy. Runtime→main +20/0, seven docs-only paths, no app source delta, exact SHA gate still fails.
PR #96 remains OPEN/DRAFT/UNMERGED, head 9b93a2a; exact CI 49233774173 2/2, browser 49233774239 72/72 local-only, P0 skipped. PR #97 docs-only remains OPEN/DRAFT/UNMERGED, head 94f7cca; current-main compare 46 ahead/0 behind, seven docs paths; CI 49247835041 SUCCESS 2/2, P0 skipped. Other active PRs #90/#91/#92/#94/#95 untouched.
Fresh public storefront check: menu 174/17; service-traiteur-noel $434.88 still Add, parity last structured 173/174. NDG page exposes PPP Direct/Uber/DD/Skip; Uber listing matches store and hours but postal code H4B vs site H3X. Saint-Léonard page shows 11–23 and Uber link but direct ordering unavailable; Uber listing says delivery unavailable with Pickup selector, neither modality certified without an approved address test. Historical DoorDash SL ID 33598081 not confirmed.
Drive PPP continuation and global live journals were read; separate master fiche (modified Dec9, body dated Oct26) and product master v3 (modified Dec10, body version Oct23) are historical, not current live evidence. No edit to either master.
Production gates 0/6; owner catalogue/SEO/store identity/release approvals, Coolify read-only active-release/rollback and pre-existing production evidence, and GitHub main protection remain open. No merge/deploy/production write/email/external message/purchase/order/payment/refund/print/reset/logout; inntime.ca untouched.
## PPP — statut courant / cycle 6 — 14 décembre 2026, 03:32–03:42 HNE
**HOLD / NON FINALISÉ / production 0/6.** Main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`, CI 49232512427 SUCCESS 2/2. Fresh P0 attempt43 job 151499699185: 10/10 GET200 on apex/www, both hosts serve `ae555f102112fd0a69e0fa07660c889e158552e5`, not expected main; exactly two SHA mismatch failures. No deploy. Menu still 17 categories / 174 products with `service traiteur NOEL` 434.88$ Add; Saint-Léonard online direct ordering unavailable.
PR #96 OPEN/DRAFT/UNMERGED, candidate 9b93a2a, CI 49233774173 2/2, browser QA 49233774239 72/72 local-only, P0 skipped; franchise meta SEO awaits owner decision. PR #97 OPEN/DRAFT/UNMERGED docs-only; previous head CI 49244988605 SUCCESS 2/2, P0 docs skipped. No merge/deployment.
Owner gates: catalogue decision, SEO approval, branch facts + exact release/rollback authorization. Operator gate: redacted read-only Coolify active release/rollback and pre-existing DB/RLS/backup/restore/outbox/webhook/print/SMTP evidence. GitHub admin gate: main protection + required checks. Six production evidence gates remain 0/6. Target PPP Drive journal and master doc were readable in this session; do not repeat the older DISABLED_BY_ADMIN status for these two documents.
## PPP — statut fleet pass — 14 décembre 2026, 02:25–02:45 EST
**NOT FINALIZED / HOLD.** Main 97c65d2 CI 49232512427 SUCCESS 2/2. PR #96 head 9b93a2a, CI 49233774173 SUCCESS 2/2, browser 49233774239 72/72 local-only, P0 49233774184 SKIPPED. Strict public P0 attempt42 48892512200: 10/10 GET200 apex/www, route markers pass, but runtime SHA ae555f != expected main 97c65d2; PROBE_VALID=false. Catalogue 49210563517 attempt4 173/174 due mobile-only service-traiteur-noel. PR #97 docs-only CI 49237642446 SUCCESS 2/2, P0 skipped. Production gates 0/6. Owner approvals, preview candidate proof, Coolify snapshot, catalog decision, and production evidence remain open. No merge/deploy/production change/email/external message; inntime.ca untouched.
## PPP Pizzeria — statut actualisé 14 décembre 2026, 02 h 24 HNE
**NON FINALISÉ.** Main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`, CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2; fallback courant connu SKIPPED; protected=false.
PR #96 : HEAD `9b93a2a91e051cff6f44335ff7c929648665abeb`, 6 ahead / 0 behind de main, mergeable=true mais Draft/unmerged; CI exact-head [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2 et navigateur exact [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239) 72/72, 108 labels / 0 gaps, loopback-only. P0 candidat [49233774184](https://github.com/takatakca/pppmtl/actions/runs/49233774184) SKIPPED; pas de preuve LIVE nouvelle.
LIVE : P0 main attempt41 10/10 GET200 mais runtime `ae555f` ≠ main `97c65d2`; catalogue public Noël mobile-only, parité 173/174. Les six portes métier production restent 0/6. Méta SEO franchise encore à arbitrer/commenter en #96. Drive DISABLED_BY_ADMIN; aucune synchro. [Checkpoint détaillé](agent-notes/2026-12-14-ppp-continuation-0205.md).

<!-- notes PR #89 (union append-only, résolution conflit 2026-12-16) -->
## PPP — 13 décembre 2026, 21 h 05 HNE — NON FINALISÉ
- Main `7cc84e276b8323e09517a9ecbb91cae1c931620d`, CI [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) SUCCESS 2/2; main `protected=false`.
- Production publique : [probe 48892512200 attempt36/job151342048174](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151342048174), 10/10 GET 200 sur apex/www; deux hôtes servent `ae555f102112fd0a69e0fa07660c889e158552e5`, pas le main 7cc84e27. Échecs limités aux deux comparaisons SHA.
- PR #88 OPEN/DRAFT/UNMERGED, CI [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) SUCCESS 2/2; fix disponibilité par article/succursale + liens profonds et paniers mixtes, non publié. Coolify [49172594068](https://github.com/takatakca/pppmtl/actions/runs/49172594068) SKIPPED.
- API catalogues non revalidée dans cette passe; dernier relevé direct 18:38 HNE est historique. Aucun statut API LIVE actuel ne doit être inféré.
- Production 0/6 : PostgreSQL/RLS/backup-restore; commande/paiement Clover; webhook HMAC/idempotence; remboursement; impression exactly-once/recovery; preuve SMTP remise + réception.
- Bloqueurs : approbation explicite Matt pour #88/publication/rollback; snapshot opérateur Coolify expurgé; preuves des six gates; protection main par admin.
- Benchmark Pizza Pizza : menu/prix par adresse/succursale, pickup/delivery, repeat order, tracking, future orders, adresses sauvegardées, carte/heures. Opportunité PPP : disponibilité réelle par cuisine avant affichage; PR #88 apporte le garde utile mais non publié.
**Aucun merge, déploiement, redémarrage, commande, paiement, remboursement, email, écriture marchand, changement DNS/secrets, reset ou déconnexion. inntime.ca non touché.**
## PPP Pizzeria — état vérifié 2026-12-13 20:17 HNE
**NON FINALISÉ.** Main 7cc84e276b8323e09517a9ecbb91cae1c931620d; CI [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) SUCCESS 2/2. Runtime public apex/www : [sonde GET-only 151324645200](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151324645200), 10/10 HTTP 200, mais SHA servi ae555f102112fd0a69e0fa07660c889e158552e5 ≠ main; échecs du probe limités aux deux comparaisons SHA. Code applicatif runtime/main équivalent (3 commits docs-only), SHA Git exact main non servi.
- PR #88 OPEN/DRAFT/UNMERGED, head 7c7ddeb67a328b00a54711225452eec24025d3c8, CI [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) SUCCESS 2/2; fix ItemSheet/cart/catalogue source-only, pas déployé. Déploiement workflow [49172594068](https://github.com/takatakca/pppmtl/actions/runs/49172594068) SKIPPED.
- Dernier contrôle direct catalogue (18:38 HNE, pas renouvelé à 20:16) : Clover 195 articles/18 catégories/226 groupes; mobile 174 offres, 173/174 concordantes; Noël 434,88 $ absent du flux mais encore commandable; liens clean-water et cheesecake-chocolat-chips encore problématiques sur le runtime connu.
- Exploitation métier : 0/6 preuves prod (PostgreSQL/RLS/backup-restore; commande/paiement Clover; webhook HMAC/idempotence; remboursement; impression/outbox/recovery; SMTP remis+reçu).
- Blocage Coolify : snapshot read-only expurgé du resource r13hz1mmbi4eeoc6ssxbvxnv absent; Chrome context error. Main protected=false.
- Concurrent direct analysé : Pizza Pizza. Différenciateurs : menu par adresse/succursale, delivery/pickup, suivi, repeat/favourites, adresses enregistrées, commandes futures, offres groupées et programme de fidélité en transition. Priorité PPP : fiabilité catalogue et exactitude par succursale avant marketing/loyalty.
Voir docs/agent-notes/2026-12-13-ppp-finalization-chat.md et le ticket [#37](https://github.com/takatakca/pppmtl/issues/37).

<!-- notes PR #45 (union append-only, résolution conflit 2026-12-16) -->
## Po Poulet — read-back post-écriture (14 décembre 2026)
PR #45 après les notes : dernier HEAD observé e91df28f9325785ef7f6729a565f486c5eb77566, OPEN/DRAFT/UNMERGED, mergeable=false, base 97c65d2e. Compare avec main c7b0e57e : 55 ahead / 28 behind, onze chemins documentaires seulement. Aucun résultat CI exact-head n’était présent au dernier contrôle; les anciens succès ne doivent pas être réutilisés. Statut NON FINALISÉ. Détails : docs/agent-notes/2026-12-14-po-poulet-angle-c-notes-ci-queue.md.
## Po Poulet — angle C status, 14 December 2026
**NON FINALISÉ / P0.** GitHub CI green on main c7b0e57e (#49299355648) and current PR #45 head 157d50ac (#49245577481); requested historic SHA 592b89af also green (#49234678053). PR #45 is OPEN/DRAFT/UNMERGED and no longer aligned to main: 44 ahead / 28 behind, stale base 97c65d2, mergeable=false. Coolify diagnostic #49299355553 is SUCCESS but reports fallback=false_or_unset and missing GitHub webhook/API-token secrets; main deploy workflows #49299535230, #49302493952 and #49302684368 SKIPPED. Public GET-only proof #49245577536 SKIPPED.
Public /order says Commander NDG with 17 categories while footer identifies Po Poulet Saint-Léonard at 5839 Rue Jean-Talon E; public home still mentions Po Poulet NDG and direct ordering from Somerled. Both location pages use Bin Molle & Bin Dure titles. Source/tests remain Saint-Léonard-only; 34494017 stays live:false and 27982486 is prohibited. Uber storefront identity is unapproved; no real order or payment tested. Coolify native release/SHA and merchant conformity remain unverified. Drive unavailable admin-side; no sync.
Details and 18 read-only cycles: [angle C audit note](agent-notes/2026-12-14-po-poulet-angle-c-notes-ci-queue.md).
## Po Poulet — cycle 4 : nouvelle preuve publique et cohérence source (14 décembre 2026, 03 h 34 HNE)
**P0 NON FINALISÉ — aucun changement applicatif ou marchand.** La relecture publique du 14 décembre confirme que le rendu apex reste incohérent avec le contrat de marque dans main : la page d'accueil affiche 193 articles, mentionne « Po Poulet NDG » et promet une commande directe depuis Somerled; `/order` affiche « Commander NDG » et 17 catégories, alors que le pied de page identifie Po Poulet Saint-Léonard au 5839 Jean-Talon; les fiches NDG et Saint-Léonard sont nommées « Bin Molle & Bin Dure ». Le lien Uber de Saint-Léonard mène bien à un storefront du même nom, à l'adresse du 5839, 11 h–23 h; le site indique « Livraison non disponible » et demande de saisir une adresse, ce qui n'a pas été fait. Aucun panier, checkout, adresse, commande ou paiement n'a été tenté.
Source/test main (inchangés sur la branche) : Po Poulet est configuré Saint-Léonard seulement; le test refuse NDG/Somerled et DoorDash 27982486; DoorDash 34494017 demeure `live:false`. La divergence du site public demeure réelle; la cause de runtime/domaine n'est pas prouvée.
- PR #45 : OPEN / DRAFT / UNMERGED; tête avant ce cycle `a21c4a6a29994024c768aa8356f294b1171e7bab`; main `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`; compare 43 ahead / 0 behind, 10 chemins documentaires, aucun code/config/test/migration modifié.
- CI exacte sur la tête avant ce cycle : [49245142970](https://github.com/takatakca/pppmtl/actions/runs/49245142970) COMPLETED SUCCESS 2/2. La CI du commit de contenu cycle 3 [49245113003](https://github.com/takatakca/pppmtl/actions/runs/49245113003) est également SUCCESS 2/2. Release proof de la PR [49245142917](https://github.com/takatakca/pppmtl/actions/runs/49245142917) SKIPPED par la condition de branche du workflow.
- Les fallbacks Coolify main [49245249607](https://github.com/takatakca/pppmtl/actions/runs/49245249607) et [49245209172](https://github.com/takatakca/pppmtl/actions/runs/49245209172) sont SKIPPED. Ce statut n'atteste ni la réussite ni l'échec du déploiement natif Coolify.
- Nouvelle tentative de lecture de `/healthz`, `www.popoulet.ca`, `www.popoulet.ca/healthz` et `/api/release` : indisponibles au lecteur Web, sans code HTTP d'origine ni SHA servi. Il ne s'agit pas d'une preuve d'outage. Aucun relevé opérateur Coolify.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; synchronisation impossible. La branche main demeure non protégée (`protected=false`); la lecture du endpoint branch-protection renvoie 403 « Resource not accessible by integration »; aucun changement de protection.
**Décisions externes toujours requises :** Matt confirme le périmètre Po Poulet (SL seul ou NDG expressément autorisé), les heures officielles (site/source 11–23 vs snapshot ON2GO 09–21), le storefront Uber approuvé au 5839 et l'ID DoorDash Jean-Talon. L'opérateur Coolify fournit un relevé horodaté, expurgé et strictement read-only : hôte→app/ressource, image/digest, SHA/conteneur par hostname, release active, readiness, events/logs, GET /healthz apex/www. L'administrateur Workspace rétablit Drive pour synchroniser le document existant et confirmer par read-back. Aucun déploiement, redémarrage, DNS, secret, activation marchand, commande, paiement ou courriel.
## Po Poulet — cycle 3 : intégrations et blocages administratifs (14 décembre 2026, 03 h 31 HNE)
**P0 BLOQUÉ / NON FINALISÉ.** HEAD avant checkpoint : e2721ec10c28b5d40fc7530cf489e9be34045056; PR #45 OPEN/DRAFT/UNMERGED, base main 97c65d2. CI exacte visible 49244673929 PENDING; release probe GET-only 49244673939 SKIPPED. Drive re-découvert : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune action Drive. Recherche intégrations : aucun connecteur Coolify. /healthz, www, /api/release non accessibles au lecteur Web, aucun HTTP status d'origine ni SHA runtime. GitHub branch protection API 403 Resource not accessible by integration, rulesets []. foodhubca#105 commentaire refusé 403 Commenting is disabled on issues with more than 2500 comments. Aucun achat, commande, paiement, email, modification marchand, DNS, secret, déploiement ou restart.
## Po Poulet — cycle 2 : contrôle des parcours et des storefronts (14 décembre 2026, 03 h 28 HNE)
**NON FINALISÉ.** /order relu aujourd'hui affiche « Commander NDG » et un menu 17 catégories alors que son pied de page affiche Po Poulet SL au 5839. Les pages NDG et Saint-Léonard sont titrées « Bin Molle & Bin Dure »; leurs liens Uber ouvrent les storefronts de cette marque (6280 Somerled / 5839 Jean-Talon), pas un listing identifié Po Poulet. NDG Uber affiche 16 h 30–03 h 15; SL Uber 11 h–23 h et livraison non disponible avant saisie d'adresse. Aucun test panier/checkout, aucune adresse client, aucune commande/paiement. Le propriétaire doit confirmer l'Uber store approuvé et l'ID DoorDash. Aucun SHA runtime/Coolify; ne pas modifier les canaux.
## Po Poulet — cycle 1 de continuité (14 décembre 2026, 03 h 26 HNE)
**P0 NON FINALISÉ.** PR #45 reste OPEN/DRAFT/UNMERGED, tête vérifiée 592b89af1f404d7cf9aa4d09986a927be10efcea; CI exacte PR 49234678053 SUCCESS 2/2 et CI main 49232512427 SUCCESS 2/2. Compare main→branche : 36 ahead / 0 behind, 10 fichiers documentation seulement. Lecture publique du jour : homepage Po Poulet Saint-Léonard affiche aussi Po Poulet NDG et commande directe Somerled; pages NDG et Saint-Léonard portent le nom Bin Molle & Bin Dure; SL indique commande téléphonique. Source/tests main exigent Po Poulet SL seulement, sans Somerled ni DoorDash 27982486. Aucun SHA LIVE ni preuve Coolify natif; /healthz, /api/release et www non lisibles par le lecteur Web (limite de lecture, pas preuve de panne). Fallbacks Coolify et release probe SKIPPED. Drive exact : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Le tableau de coordination foodhubca#105 refuse les nouveaux commentaires (HTTP 403 : plus de 2 500 commentaires). Aucun changement de production ou marchand, aucun email.
## Po Poulet — P0 live-domain / ordering mismatch — 14 December 2026, 02 h 08 HNE
**NON FINALISÉ.** Public popoulet.ca now shows a live ordering interface, but its location/order routing conflicts with current main source/tests. Main 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; exact CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2. Coolify fallback runs [49232644769](https://github.com/takatakca/pppmtl/actions/runs/49232644769), [49232567793](https://github.com/takatakca/pppmtl/actions/runs/49232567793) and [49232518663](https://github.com/takatakca/pppmtl/actions/runs/49232518663) SKIPPED; native Coolify served SHA/app mapping is unknown.
Public read-only evidence:
- Homepage identifies Po Poulet / Saint-Léonard but also names “Po Poulet NDG”, shows 193 menu items / 17 categories, and offers direct online ordering from 6280 Av. Somerled (NDG).
- Public /order says “Commander NDG”, with 17 categories and a generic PPP multi-cuisine menu. Its footer displays Po Poulet / Saint-Léonard identity and 5839 Rue Jean-Talon E.
- /locations lists both NDG / Somerled and Saint-Léonard; /locations/saint-leonard labels the store “Bin Molle & Bin Dure — Saint-Léonard”. Its Uber Eats link opens a storefront named BIN MOLLE & BIN DURE at the same address, not a store page named Po Poulet.
- ON2GO snapshot dated 11 Dec shows Po Poulet Saint-Léonard as counter-only, 09:00–21:00, while the public Po Poulet site and source/test show 11:00–23:00.
Source/test recheck:
- brands.ts comment and brand config restrict Po Poulet to Saint-Léonard only. listKitchens(popoulet) returns only st-leonard; tests reject DoorDash 27982486.
- DoorDash 34494017 remains live:false and is described as an inactive former Hochelaga store intended to become Jean-Talon, not owner approval.
- canOrderDirectly(popoulet) should return false because the brand has no NDG kitchen; BrandStorePage should not expose the direct order button. Yet the public site offers direct NDG ordering.
- Shared /order route is hard-coded for PPP Pizzeria NDG in metadata and uses PPP usePPP/selected-location state defaulting to NDG_LOCATION_ID. It is not a Po Poulet Saint-Léonard checkout.
- Diagnosis is public runtime/host mismatch or stale app/build/mapping; exact cause is not proven. Do not change code, merchant links, store flags, DNS or deployment without owner/operator evidence.
Exact blockers:
1. Matt: confirm Po Poulet is Saint-Léonard-only or authorize any NDG location; confirm actual daily hours (11–23 site/source vs 09–21 ON2GO); confirm whether BIN MOLLE & BIN DURE Uber storefront is approved for Po Poulet and supply the exact authorized Uber/DD store URLs/IDs. 34494017 remains inactive; 27982486 excluded; 32501399 is another storefront.
2. Coolify operator: provide sanitized strictly read-only mapping for popoulet.ca and www.popoulet.ca to native app/resource, project/resource identifier, image/digest, served commit SHA/container per host, active release, readiness/health and last routing/start logs. Include timestamped GET /healthz on both hosts with HTTP code and non-sensitive body/SHA if exposed. No credentials, cookies, customer data, deploy/restart/DNS.
3. Workspace admin: Drive is DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Restore connector before any update/read-back of existing Po Poulet Drive note. No sync is claimed.
4. Merchant validation: no add-to-cart, checkout, order, payment, refund or personal-data entry. Any E2E requires separate authorization and a real no-charge sandbox.
No app code, tests, listings, store flags, prices, hours, DNS, secret or production changed. No purchase/order/payment/refund/email/deploy/restart. Google Drive not synchronized.
Full audit: docs/agent-notes/2026-12-14-po-poulet-public-routing-p0.md
## Po Poulet — preuve finale du HEAD documentaire, 14 décembre 2026, 02 h 08 HNE
- Main contrôlé: 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; exact main CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- Branche Po Poulet avant cette entrée: 1fc75279ab061ef77c02ac1905d100dfe3970289. Exact PR CI [49233552334](https://github.com/takatakca/pppmtl/actions/runs/49233552334) **SUCCESS 2/2**; TypeScript/lint/tests/Nitro build et PostgreSQL schema/tenant isolation réussis, y compris la vérification catalogue sur transaction READ ONLY.
- Le merge commit de synchronisation a main comme premier parent et l'ancien historique Po Poulet comme second parent. Compare direct après cette synchronisation: 34 ahead / 0 behind, merge-base current main, dix chemins seulement, tous documentation/notes. Aucun code app, config, test ou migration modifié.
- PR #45 est OPEN/DRAFT/UNMERGED, base rafraîchie sur main, changed_files=10, mergeable=true au dernier relevé. Ne pas fusionner: la preuve publique révèle un P0 de routage/domaine et des décisions propriétaire/opérateur manquantes.
- Main CI est verte; les fallbacks Coolify 49232644769, 49232567793 et 49232644769 SKIPPED (run 49232644769 est le fallback sur SHA main actuel; 49232567793 et 49232644769 observés ensemble dans la vérification). Aucun de ces SKIPPED n'atteste le Coolify natif.
- Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun read/write/sync Drive.
- P0 public: popoulet.ca expose NDG/Somerled et Commander NDG, tout en affichant Po Poulet Saint-Léonard; la fiche locale s'intitule Bin Molle & Bin Dure et le lien Uber ouvre un storefront sous ce nom. Current main source/test Po Poulet = Saint-Léonard seulement, no NDG direct order; store DoorDash 34494017 live:false, 27982486 excluded. Ne modifier aucun canal ni code avant l'accord écrit Matt et le rapport opérateur.
- Exact owner/operator actions sont dans docs/agent-notes/2026-12-14-po-poulet-public-routing-p0.md: Matt confirme les magasins autorisés, les heures et l'ID/URL exact Uber/DD; opérateur Coolify fournit mapping apex/www, app/ressource native, image/digest/SHA servi, health/readiness et logs/events en lecture seule; administrateur Workspace rétablit Drive.
- Aucun achat/commande/paiement/remboursement, panier/checkout, écriture marchand, changement source/heure/listing, DNS/secret, déploiement/redémarrage, partage de données personnelles ou courriel.
**Statut: P0 NON FINALISÉ; CI/documentation validées, runtime/identité marchand non certifiés.**
## Po Poulet — exact latest documentation HEAD CI, rechecked 14 December 2026
- Documentation branch HEAD at this checkpoint: 4f42e70186ebec88f8cc30c19954d5d98af6e87f. Exact PR run [49234024922](https://github.com/takatakca/pppmtl/actions/runs/49234024922) **COMPLETED SUCCESS 2/2**.
- Both jobs succeeded: Typecheck, lint, tests and Nitro server build; PostgreSQL schema and tenant isolation. The database job also passed catalog readiness using only SELECT in a READ ONLY transaction, tenant isolation, atomic payments, fenced worker leases, and durable-order/courier database tests.
- Exact current main remains 97c65d2e821c1a2b92012da0aa7b48d7afa78c63; main CI [49232512427](https://github.com/takatakca/pppmtl/actions/runs/49232512427) SUCCESS 2/2.
- Branch's current direct comparison to main: 35 ahead / 0 behind, 10 documentation-only paths. PR #45 remains OPEN/DRAFT/UNMERGED, base current main, changed_files=10, mergeable=true. No code or production release claim.
- Public P0 remains unresolved: homepage says Po Poulet Saint-Léonard and simultaneously shows Po Poulet NDG / direct Somerled ordering; /order says Commander NDG; local Saint-Léonard page is labelled Bin Molle & Bin Dure and links to an Uber storefront with that name. Current source/test is Saint-Léonard-only and has no direct ordering; exact host runtime SHA is not exposed to the web reader.
- Public reader cannot retrieve popoulet.ca/healthz, www.popoulet.ca or www.popoulet.ca/healthz. Operator must supply the sanitized read-only host/app/image/digest/served SHA/readiness/log evidence.
- Matt must confirm location scope, real daily hours, approved Uber storefront identity and exact DoorDash ID. Workspace Drive remains DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no sync.
- No purchase, cart/checkout, order, payment, refund, merchant write, deployment/restart, DNS/secret change, personal-data sharing or email.
**P0 — NON FINALISÉ; CI et documentation validées, runtime et autorisations métier non certifiés.**
## Po Poulet — statut, cycle 3 intégrations (14 décembre 2026, 03 h 31 HNE)
**P0 BLOQUÉ / NON FINALISÉ — runtime et décisions propriétaires manquants.**
- Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune lecture/écriture/synchronisation possible.
- Aucun connecteur Coolify trouvé. /healthz, /api/release, www et www/healthz non lisibles par le lecteur Web; aucun HTTP status origine ni SHA servi.
- PR #45 ouverte, Draft, non fusionnée; HEAD pré-étape e2721ec; CI run 49244673929 PENDING, release proof 49244673939 SKIPPED. Main CI 49232512427 SUCCESS 2/2.
- Branch protection API 403 Resource not accessible by integration; rulesets []. Board foodhubca#105 commentaires bloqués HTTP 403 Commenting is disabled on issues with more than 2500 comments.
- Opérateur : relevé Coolify read-only horodaté, redacted, par hostname. Workspace admin : restaurer Drive. Matt : confirmer marque/site, heures, Uber approuvé, ID DoorDash. Aucun changement prod/marchand.
