## PPP — Angle D P0 decision queue — 14 décembre 2026

- [x] Re-read canonical GitHub notes before evidence collection; confirmed main `9f1b6d5c046d6e56387f2a853897f3706c01b54a`.
- [x] Verify PR #97/#98/#99/#85 heads, exact check-runs and compare to current main; all remain OPEN/DRAFT/UNMERGED, details in angle-D audit note.
- [x] Recheck issue #37 and latest operator evidence: open, 276 comments; runtime f370 still reported on apex/www at 13:26 HNE.
- [x] Public GET-only evidence: #105 36/36 HTTP200 but exact SHA mismatch and deep fields absent; #98 attempt3 browser 48/48 and mobile catalog 173/Noël not orderable; public /menu still displays 174 and Noël $434.88 Add.
- [ ] **Matt:** authorize/confirm whether `9f1b6d5c046d6e56387f2a853897f3706c01b54a` is the release target; decide how Noel should appear in the public SSR menu while non-orderable; approve privacy/legal content #85 and OIDC owner parameters #99 before any merge.
- [ ] **Coolify operator:** redacted read-only snapshot of resource `r13hz1mmbi4eeoc6ssxbvxnv`: domain/branch, completed deployment, active commit/image/digest, events/logs, readiness and rollback. Confirm native release path. Do not activate Actions fallback in parallel.
- [ ] After proof of authorized release promotion, run one existing GET-only SHA/deep-health check against both hosts. Then obtain the six production attestations: PostgreSQL backup/restore; durable Clover order/payment reconciliation; signed webhook replay/idempotence; authorized refund; physical print exactly-once/recovery; SMTP delivery. Current count 0/6.
- [ ] Workspace admin restore Drive connector; current status DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; no Drive sync claimed.
- [ ] GitHub admin restore main branch protection (currently protected=false).

No deployment, restart, DNS, merchant write, order, checkout, payment, refund, email or secret action is authorized by this checklist.
See `docs/agent-notes/2026-12-14-ppp-angle-d-independent-readonly-recheck.md`.

## OOEUF NDG — file P0 14 décembre 2026 — 02 h 04 HNE

- [x] HEAD de base `6e57d7bc9731f784998944eaf94e1c7755927d3f`; CI 49231981981 PENDING au contrôle; deploy 49231987515 SKIPPED.
- [x] PR #43 CLOSED/MERGED (`e286613cc65871e35b99a457d80560435e9ace7a`); Uber/DD OOEUF toujours `live:false`, DoorDash 34525477 indique non actif.
- [x] Comparaison source : `ooeuf.ca` et `www.ooeuf.ca` sont mappés à la même marque par `resolveBrandId` (www retiré).
- [x] Crawl apex 14 déc : 193 articles/17 catégories, NDG+SL, heures 11–23, pages « Bin Molle & Bin Dure », Rewards/carte-cadeau inactifs, aperçu démo.
- [x] Crawl www (3 jours) : site déjeuner Montréal-Nord+SL, 6241 boul. Léger H1G 6K8 + 5839 Jean-Talon E H1S 1M4, 514-458-4587/WhatsApp 450-999-4999; aucun Somerled/NDG listé.
- [x] Source main : OOEUF = 6280 Somerled H3X 2B6, 16–03, deux rails marque + dix extras déjeuner téléphone; `/order` et registry locations restent PPP NDG. Divergence publique/source/mapping non résolue.
- [ ] **Matt / owner** : décider quelle vitrine et quels points de vente constituent la marque OOEUF officielle (NDG/Somerled vs Montréal-Nord/Léger + SL), identité des pages, heures, menu et prix.
- [ ] **Opérateur** : mapping apex/www, app Coolify, image/digest/SHA actif, readiness/logs expurgés read-only, ou GET `/healthz` autorisé horodaté sur les deux hôtes avec code/corps/SHA.
- [ ] **Matt / Clover** : confirmer store 6280, menu/modificateurs, prix Big Matt et propriétaire du compte.
- [ ] **Matt / Uber/DD** : confirmer UUID, stores et disponibilité; DoorDash 34525477 actuellement explicitement inactif, garder `live:false`. Pas d'adresse personnelle, de panier ni de commande.
- [ ] **Workspace admin** : réactiver Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), mettre à jour et relire le journal existant.
- [ ] **GitHub admin** : examiner `main protected=false`, rulesets `[]`.
- [ ] Pas de correction code ni déploiement avant résolution owner + preuve opérateur; aucun DNS, secret, marchand, paiement, commande, courriel ou reset.

Maintenir **NON FINALISÉ**.


---
## OOEUF NDG — tâches P0 ouvertes (13 décembre 2026, 16 h 07 HNE)

- [x] Relecture des notes GitHub OOEUF et état `main` `9fc3c431329a32bbfb22d5232d475dbf0188150f`.
- [x] CI main [49070587513](https://github.com/takatakca/pppmtl/actions/runs/49070587513) SUCCESS 2/2.
- [x] Nouvelle sonde publique [48892512200 attempt 31 / job 151239191942](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151239191942) : 10/10 GET 200, parité apex/www, runtime `ae555f10`; deux échecs SHA seulement car main `9fc3c431` est 2 commits docs-only plus loin.
- [x] Confirmer que l'UUID Uber Eats et DoorDash `34525477` restent `live:false`, gardés par test.
- [ ] **Owner PPP/UX** : trancher le footer Order partagé et l'état téléphonique des dix déjeuners.
- [ ] **Matt / Clover** : confirmer le rattachement du store 6280 à OOEUF NDG, menu et modificateurs en lecture seule.
- [ ] **Matt / Uber Eats** : confirmer le vrai rattachement du UUID OOEUF, adresse canonique, heures, prix Big Matt, catalogue et pickup/delivery; ne pas entrer d'adresse personnelle.
- [ ] **Matt / DoorDash** : confirmer quel store OOEUF NDG est officiel (`34525477` vs `27870472`) et son statut dans le portail marchand.
- [ ] **Opérateur Coolify** : snapshot read-only horodaté du resource `r13hz1mmbi4eeoc6ssxbvxnv`, sans secrets/PII; pas de restart/deploy.
- [ ] **Workspace admin** : Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; réactiver voie autorisée puis ajouter au document existant et faire read-back. Aucun accès ni carte d'autorisation obtenue dans cette passe.
- [ ] **GitHub admin** : examiner main `protected=false`, rulesets non configurés.
- [ ] **Reset** : Matt a dit NON le 13 décembre 2026 à 11:07 HNE. Aucun reset autorisé.
- [ ] **Production PPP 0/6** : DB/restore; Clover durable; webhook signé/idempotent; refund; impression/recovery; SMTP reçu remis/reçu.

Maintenir OOEUF NON FINALISÉ jusqu'à preuve du magasin Clover et des canaux, décision owner et preuves runtime/opérateur. [Audit détaillé](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## OOEUF NDG — actions ouvertes après preuve LIVE 12 décembre 2026 — 23 h 42 HNE (13 décembre 2026, 04:42 UTC)

- [x] Vérifier le SHA exact de `main` : `ae555f102112fd0a69e0fa07660c889e158552e5`.
- [x] CI exacte main : [49054987224](https://github.com/takatakca/pppmtl/actions/runs/49054987224), SUCCESS 2/2.
- [x] Sonde publique anonyme GET-only : [48892512200 attempt 25 / job 150924885930](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/150924885930), SHA exact sur apex/www, 10/10 routes HTTP 200.
- [x] Confirmer que les liens Uber Eats et DoorDash NDG restent `live:false` et couverts par un test de garde.
- [ ] **Owner PPP/UX** : décider si le footer partagé Order est masqué ou étiqueté PPP Pizzeria; confirmer le statut téléphone des dix déjeuners.
- [ ] **Matt / Clover** : confirmer en lecture seule le menu et les options publiés du store 6280.
- [ ] **Matt / Uber Eats** : confirmer UUID, adresse canonique, horaires, prix Big Matt et catalogue; vérifier pickup/livraison seulement avec code postal non personnel autorisé, sans panier.
- [ ] **Matt / DoorDash** : confirmer le store officiel OOEUF NDG entre 34525477 et 27870472, son adresse, ses horaires et son état.
- [ ] **Opérateur Coolify** : snapshot horodaté read-only de `r13hz1mmbi4eeoc6ssxbvxnv`; aucun restart/deploy manuel.
- [ ] **Workspace admin** : Drive actuellement `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; rétablir une voie autorisée, ajouter cet audit au journal existant et faire un read-back. Le commentaire #37 rapporte un read-back antérieur à 23:06; non vérifiable depuis cette session.
- [ ] **GitHub admin** : vérifier/configurer la protection de main (`protected=false`, rulesets `[]`).
- [ ] **Production 0/6** : preuve DB réelle et backup/restore; Clover durable; webhook signé/idempotent; refund autorisé; ticket cuisine exactly-once/recovery; preuve SMTP/remise du reçu préexistant.

Garder la tâche ouverte malgré le code LIVE tant que les décisions owner, preuves marchandes et six preuves d'exploitation ne sont pas fermées. [Audit détaillé](agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

---
## PPP Saint-Léonard — actions P0 (11 décembre 2026 — contrôle ~13 h 15 HNE)

**Ne pas déclarer 100 %.** Main `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601` CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) SUCCESS 2/2; Coolify [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) SKIPPED; runner [48720289924 attempt 17](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/17) 8/8 GET 200, served SHA 69cc436..., runtime→main cinq commits docs-only.
- [ ] **Opérateur Coolify**: lecture seule/expurgé ressource `r13hz1mmbi4eeoc6ssxbvxnv`, image/SHA/conteneur/readiness/events/logs, migrations, `ppp_app`/RLS, backup+restore, worker/outbox, webhook sans secret, imprimante exactly-once/recovery, traces SMTP existantes.
- [ ] **Matt**: décision écrite prix Poutine Steak 7,56 $ / Clover 9,00 $; cheesecake 60,00 $ / Clover 66,58 $; approbation Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; heures/canaux; confirmer DD 33598081 et Uber pickup/livraison sur zone non personnelle.
- [ ] **Workspace admin**: Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; réactiver puis copier/re-lire le journal. Aucune synchro en l'état.
- [ ] **Repo admin**: main non protégé, checks requis off; examiner rulesets/branch protection et exiger CI selon politique.
- [ ] **Engineering**: garder #79 en Draft jusqu'au raccordement parseur et aux essais ES/micro/mobile/a11y; #45 Po Poulet hors scope.
- [ ] **Customer history**: session déjà autorisée avec reçu PPP signé préexistant uniquement; pas de commande test ni de contournement téléphone/email.
- [ ] **Production gates 0/6**: PostgreSQL/RLS/backup-restore; Clover durable; webhook HMAC/idempotence; refund sandbox; print-once/recovery; SMTP preuve existante/sink non délivrant.

Détails : [audit PPP Saint-Léonard](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1315.md).

---

## PPP Saint-Léonard — file P0 actuelle (11 décembre 2026 — contrôle ~12 h 56 HNE)

**Ne pas fermer / ne pas déclarer 100 %.** Main 69cc43609cc97f019706b49404b9c4889fc614f0, CI [48841371876](https://github.com/takatakca/pppmtl/actions/runs/48841371876) SUCCESS 2/2; fallback Coolify [48841752714](https://github.com/takatakca/pppmtl/actions/runs/48841752714) SKIPPED; LIVE [48720289924 attempt 16](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/16) 8/8 GET 200, runtime SHA 148082853..., compare au main = 3 commits doc-only / 0 behind / aucun delta app.

- [ ] **Opérateur Coolify** — snapshot expurgé STRICTEMENT read-only pour r13hz1mmbi4eeoc6ssxbvxnv : image/revision/container/readiness/events/logs; migrations PostgreSQL, ppp_app, RLS; backup + restore réel; worker/outbox/scheduler; webhook statut sans secret; queue printer, exactly-once et recovery; traces SMTP existantes. Aucun secret/PII, restart ou deploy.
- [ ] **Matt/propriétaire** — confirmer par écrit Poutine Steak 7,56 $ master vs 9,00 $ Clover; cheesecake entier 60,00 $ master vs 66,58 $ Clover; approuver photos Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise; confirmer heures, canaux et ID DoorDash canonique 33598081, statut Uber pickup/delivery par zone non personnelle. Ne rien changer avant écrit.
- [ ] **Workspace admin** — réactiver Google Drive actuellement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; ensuite copier le journal PPP et faire read-back. Aucune sync faite.
- [ ] **Engineering** — ne garder PR #79 qu'en Draft jusqu'à intégration avec confirmation ligne par ligne, locale ES, tests micro/mobile/a11y; PR #45 est Po Poulet et hors périmètre.
- [ ] **Gouvernance GitHub** — main est non protégé, required checks off; administrateur à activer branche protégée + CI obligatoire selon la politique du dépôt.
- [ ] **Client orders** — pas d'accès à l'historique client dans ce mandat. Réserver la validation à une session déjà autorisée munie du cookie PPP signé; aucune commande test ou contournement téléphone/email.

Six preuves opérationnelles production : 0/6 (PostgreSQL/RLS/backup-restore; Clover order/payment; webhook HMAC/replay; refund sandbox; worker/printer exactly-once; receipt SMTP existant/sink non délivrant). Page publique indique que l'online ordering est indisponible à Saint-Léonard; canaux locaux restent désactivés jusqu'à validation. Détails : [note de reprise](agent-notes/2026-12-11-ppp-saint-leonard-recheck-1256.md).

---

## 11 décembre 2026, 12 h 33 HNE — PPP Saint-Léonard : main CI verte, canaux réconciliés, 100 % bloqué

### P0 — prochaines actions bloquantes

- [ ] Opérateur Coolify : fournir pack redacted, strictement read-only, ressource `r13hz1mmbi4eeoc6ssxbvxnv` (revision/conteneur/readiness/logs, migrations/RLS/role, backup/restore, worker/outbox, webhook state, printer/print-once, SMTP evidence).
- [ ] Matt : confirmer prix Poutine Steak et cheesecake, 4 photos, heures/canaux Saint-Léonard; confirmer ID/statu DoorDash `33598081` et pickup/delivery Uber Eats pour une zone test non personnelle approuvée.
- [ ] Conserver les canaux localement désactivés tant que les états marchands ne sont pas établis. PPP Direct /order pointe NDG; fiche Saint-Léonard dit « Online ordering unavailable here ».
- [ ] Workspace admin : rendre Drive disponible (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), puis copier/re-lire le journal PPP.
- [ ] Garder PR #79 en Draft; parser non intégré, UI/locale ES/micro/mobile/a11y non acceptés.
- [ ] Obtenir les six preuves réelles production (DB/RLS/backup-restore, Clover order/payment, webhook signed/replay, remboursement sandbox autorisé, print-once/récupération, SMTP preuve existante ou sink non délivrant).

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

### P0 — à obtenir avant toute clôture

- [ ] Vérifier la CI complète sur le HEAD exact `c3ae16f619436a7a34bd593b9f3c09ae863f4786` ([48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745)); ne pas la déclarer verte avant la fin.
- [ ] Opérateur Coolify : dossier expurgé read-only pour `r13hz1mmbi4eeoc6ssxbvxnv` (revision/conteneur, readiness, logs, migrations/RLS/role, backup/restore, worker/outbox, webhook, imprimante, SMTP). Pas de restart ni déploiement.
- [ ] Obtenir les six preuves réelles énumérées au checkpoint; les tests CI isolés ne comptent pas.
- [ ] Matt : arbitrages écrits prix, photos, heures et canaux Saint-Léonard. Ne pas substituer NDG ni publier un lien non vérifié.
- [ ] Workspace admin : activer Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), puis synchroniser et relire le journal PPP.
- [ ] Garder PR #79 en brouillon : parser vocal non intégré, revue humaine/locale ES/micro/mobile/accessibilité manquantes.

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

## 11 décembre 2026 — OOEUF NDG, priorités après fusion #43 (P0; NON FINALISÉ)

1. **P0 — Runtime LIVE :** Matt/opérateur fournit GET `/healthz` horodaté et strictement read-only sur `https://pppmtl.com/healthz` et `https://www.pppmtl.com/healthz`, avec status, corps et SHA de build exact. Confirmer le SHA du conteneur et l'état du déploiement natif Coolify dans le panneau/journal. Le workflow fallback `48815203026` est SKIPPED; ne pas activer de second mécanisme.
2. **P0 — Fiche publique :** après preuve du SHA servi, confirmer sur apex et www que les CTAs Uber Eats et DoorDash sont masqués tant que leur état marchand n'est pas confirmé. Les crawls connus sont âgés de 5 jours / 1 jour.
3. **P0 — Marchands :** opérateur confirme Clover 6280 et la disponibilité de son menu; confirme l'identité Uber Eats NDG, le code postal de test autorisé, les heures officielles et éligibilité pickup/livraison; confirme DoorDash 34525477 dans le portail. Résoudre H3X 2B6 / H4B 2V5 et 16:00–03:00 / 16:30–03:15. Aucune soumission de panier ni commande réelle.
4. **P0 — CI / code :** PR #43 fusionnée; tête 5f76b4bc CI 48814663760 SUCCESS et merge commit e286613 CI 48815044660 SUCCESS, deux jobs chaque fois. Le test de garde est dans main; aucune autre correction code nécessaire avant preuve marchande.
5. **P0 — Drive :** administrateur réactive le connecteur Google Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE`); GitHub seulement en attendant. Ne jamais écrire que Drive est synchronisé.

Audit détaillé : `docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md`. Garder NON FINALISÉ jusqu'à preuve runtime/merchant. Pas de commande, achat ou paiement.
## 2026-12-11 10:25 HNE — OOEUF NDG — prochaines actions (P0; NON FINALISÉ)

1. **P0 — CI / PR #43 :** l'ancienne tête dc087b2 a échoué au lint (Prettier dans src/config/brands.ts:474); son job PostgreSQL a réussi. Elle était 20 commits ahead / 36 behind et réactivait Uber Eats (live:true). La branche est réalignée à l'historique sur main 569920e, où Uber Eats + DoorDash sont live:false; vérifier les deux jobs sur la nouvelle tête et le diff avant intégration.
2. **P0 — preuve production :** obtenir de Matt / opérateur un GET autorisé et horodaté de https://pppmtl.com/healthz et https://www.pppmtl.com/healthz, avec statut / corps / SHA exact, puis l'état / journal natif Coolify. Les workflows Actions de déploiement sont SKIPPED; ne pas activer le fallback ou changer les paramètres Coolify.
3. **P0 — preuve marchand sans commande :** opérateur vérifie le menu Clover 6280, le store Uber Eats NDG et son éligibilité pickup / livraison pour le code postal exact, ainsi que DoorDash 34525477 dans le panneau officiel. Confirmer adresse et horaires canoniques; aucun panier soumis ni paiement.
4. **P0 — réconciliation de la fiche publique :** après preuve runtime, vérifier que les CTA Uber / DD masqués dans le code le sont bien sur apex et www; les crawls connus sont anciens et affichent encore Clover / Uber / DD.
5. **P0 — Google Drive :** administrateur réactive le connecteur (DISABLED_BY_ADMIN / NOT_AVAILABLE); ne pas prétendre que GitHub a été synchronisé vers Drive.

Audit détaillé : docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md. Ne pas marquer LIVE / 100 % ni envoyer de courriel avant toutes les preuves.

## 2026-12-11 09:12 HNE — public audit follow-up (priority order; NOT FINALIZED)

1. **P0 — Runtime proof:** operator-authorized GET-only evidence for `pppmtl.com/healthz` and `www.pppmtl.com/healthz`, with timestamp, HTTP status, response and exact served SHA; compare with current intended main SHA. Audit tooling could not resolve/read the endpoint; this is not an outage claim.
2. **P0 — Orders state:** diagnose why public `/orders` remains “Loading orders…”; prove no-orders and authenticated receipt-history states without creating a real order.
3. **P0 — Safe order E2E:** on an isolated preview/sandbox only, exercise product selection, modifiers, cart repricing, location/channel eligibility, checkout-session creation, webhook/replay, durable order, receipt and track. Never charge a real card for this acceptance pass.
4. **P0 — Production operations:** close the existing issue #37 evidence for DB migrations/RLS/limited role, backup/restore, Clover configuration and signed webhook/replay, worker/outbox recovery, print-once, and receipt/SMTP delivery. Secrets are never to be exposed.
5. **P1 — Customer trust:** reconcile newsletter capture controls with the “email offers unavailable” message; refresh stale Google rating snapshot; make Saint-Léonard’s unavailable PPP Direct ordering clear on every CTA; keep Rewards/gift cards/offers inactive until real operating capability is ready.
6. **P1 — Catalogue and owner decisions:** reconcile the public chicken-combo label/portion/price with approved POS data; Matt to resolve Poutine Steak master-vs-Clover price and missing catalogue rows before changing prices or IDs.
7. **P1 — Privacy and forms:** prove reachable privacy/terms disclosures and consent behavior for contact, careers, franchise and newsletter data capture.
8. **P2 — SEO/performance:** verify robots, sitemap, canonical, redirects, hreflang, structured data and Search Console; run Lighthouse/CrUX and record LCP/INP/CLS from current production and exact-head preview.
9. **P2 — Mobile/accessibility:** perform real desktop/mobile browser and device checks at 360/390/430 px; test keyboard, focus, screen reader, touch targets, cart/dialog and EN/FR/ES.
10. **Closeout:** keep NOT FINALIZED until runtime SHA, server-side order and production controls are evidenced. Google Drive sync is blocked by `DISABLED_BY_ADMIN / NOT_AVAILABLE`; do not retry or bypass. No completion email was sent or requested in this continuation.

Audit note: `docs/agent-notes/2026-12-11-ppp-public-live-audit.md`.

## 2026-12-10 17:06 HNE — post-closeout branch refresh

- Main is documentation commit c41f3b257250dc171f62f7825281edb0353fcd23; its CI [48658614364](https://github.com/takatakca/pppmtl/actions/runs/48658614364) completed SUCCESS 2/2. Coolify fallback runs [48658663691](https://github.com/takatakca/pppmtl/actions/runs/48658663691) and [48658757354](https://github.com/takatakca/pppmtl/actions/runs/48658757354) were SKIPPED. No runtime SHA proof after application merge #49.
- Concurrent PR #47 (PPP Express/Voice) advanced to head 34f8d6edacb9bc451bbd23a8d4b09ee20cabe229. Compare with current main: 7 commits ahead / 1 behind; GitHub marks it dirty / not mergeable. Exact latest-head CI has no green run. Earlier green run 48657767135 belongs to an older head 16775b8649cc92d9c6caff333a7d2a275eddfd16 and is not reusable. Keep #47 draft; no merge or rebase. Browser/microphone/mobile acceptance remains unrun.
- Concurrent PR #50 is Pita Libanais branding/location data, not PPP public work. It was not modified or merged. Its observed CI run [48658541956](https://github.com/takatakca/pppmtl/actions/runs/48658541956) failed TypeScript; this separate brand change remains outside this PPP closeout.
- Other distinct-brand PRs #43 (OOEUF) and #45 (Po Poulet) remain untouched. Stale audit PRs #38/#40/#41 and old #36 remain open pending reconciliation. #39 is closed as superseded by merged #48.
- PPP status remains **SOURCE CHANGES + DOCUMENTATION CI GREEN; PRODUCTION LIVE SHA NOT VERIFIED; NOT FINALIZED**. Matt's exact next step remains an approved read-only Coolify view or authorized timestamped /healthz probe returning the served SHA, plus separate production/merchant evidence.

## 2026-12-10 17:03 HNE — current verified queue (source merged; PPP remains NOT FINALIZED)

1. **P0 — prove current release is LIVE:** current main 95d745676c1f4ca848fb54acae9f6403c6c91b47; main CI 48657984133 SUCCESS 2/2. Coolify fallback 48658131376 SKIPPED. Get Matt-authorized read-only Coolify runtime evidence or direct timestamped /healthz with exact SHA. Do not enable Actions fallback until the native deployment mode is known; never run both.
2. **P0 — production data/payment safety:** read-only DB migration/backup/restore evidence, env-presence flags (never values), Clover merchant/Hosted Checkout configuration, webhook signature/replay, durable order + worker, kitchen print-once, SMTP and per-location marketplace readiness. No real charge/refund without separate explicit approval.
3. **P0 — authoritative contacts:** Matt confirms a monitored corporate/careers/franchise email or form endpoint; code currently routes Careers/Franchise to /contact, and on2go.ca@gmail.com is a legacy fallback only.
4. **P1 — catalogue master reconciliation:** Matt resolves Poutine Steak $7.56 (master) vs $9.00 (Clover), PPP Direct treatment of three Chef's Choice bowls, 14 other master rows without Clover/site mapping, six active SKUs lacking verified Clover photos. No price or SKU change pending confirmation; acquire original official assets and verify them visually.
5. **P1 — promotions / conversion:** PPP Offers currently shows zero live deals; compare Pizza Expresso's permanent 2-for-1, free zone delivery, $5-off-$30 and 30–45m advertised ETA. Matt must approve margins, scope, exclusions and delivery promise before publishing any PPP promotion. Do not copy competitor terms.
6. **P1 — ON2GO domain expansion:** obtain approved ON2GO/Contabo access, exact .on2go.ca host inventory, zero-cost confirmation and official logo per host; inspect DNS/ownership/TLS and rollback before any write; preserve all mail records.
7. **P1 — Rewards / LOY4LTY:** merchant installation, authenticated webhook, Food Hub bridge, phone capture, refund/idempotency, economics and terms; keep inactive until full test.
8. **P1 — schedule and group ordering:** owner contract for slot capacity/payment/cancellation, group roles/invitations/cart/payer/split/refund and durable tenant-scoped service; no UI claims until implemented.
9. **P1 — privacy / Loi 25:** legal review, complete FR/EN/ES disclosures, consent persistence/enforcement and rights workflows.
10. **P2 — PPP Express / Voice:** PR #47 is draft, branch 5 commits ahead / 2 behind main and exact PR CI passed on head 16775b8649cc92d9c6caff333a7d2a275eddfd16; reconcile safely, then real mic/browser/mobile and order-review acceptance. Older #36 is stale; no blind merge.
11. **P2 — stale documentation work:** #38/#40/#41 use older bases; review, consolidate and close only after contents are reconciled. #43 (OOEUF) and #45 (Po Poulet) are separate brands; do not touch in PPP closeout.
12. **Closeout:** re-read WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE and DEPLOYMENT after the next update. Mark 100% / LIVE only with exact served-SHA and operational proofs. Prepare the requested completion email only after true completion; send only on Matt's separate explicit approval.

Audit: docs/agent-notes/2026-12-10-ppp-finalization-audit.md. Google Drive unavailable (DISABLED_BY_ADMIN / NOT_AVAILABLE), so GitHub is the only updated record. Status **NOT FINALIZED**.

---

## 2026-12-10 16:47 HNE — verified continuation queue (PR #36 NOT FINALIZED)

1. **P0 — History-safe PR reconciliation:** review the 20 main-only commits and the PR's feature commits; preserve Lovable history; no blind merge/rebase. PR #36 remains OPEN/DRAFT/UNMERGED and GitHub says mergeable=false.
2. **P0 — Browser/mobile acceptance:** use an owner-authorized isolated preview matching the candidate SHA; test Express favorites, Voice EN/FR/ES, microphone permission, ambiguous/compound orders, modifier review, item/cart totals, consent, keyboard/screen-reader and mobile navigation. No preview/browser E2E is certified.
3. **P0 — Production operational proof:** authorized read-only evidence for running SHA, DB readiness/migrations, backup/restore, signed Clover webhook/replay and print-once. Real charge/refund only with separate explicit merchant-test approval and reconciliation.
4. **P1 — Rewards / LOY4LTY:** issue #5; merchant installation, authenticated webhook, Food Hub bridge, supported phone capture, authoritative refund semantics/idempotency and owner-approved economics/terms. Keep inactive.
5. **P1 — Schedule:** owner selects Clover OLO external handoff (with per-location enabled merchant proof) or approves PPP server-authoritative slot/capacity/payment/cancellation contract. No date picker before proof.
6. **P1 — Group:** owner approves roles, invite scope/expiry/revocation, member lifecycle, cart ownership/merge/repricing, payer/split payment, cancellation/refund and abuse/support; implement only with durable tenant-scoped service.
7. **P1 — Privacy/consent:** privacy officer/legal review of data map, claims, FR/EN/ES policy, actual consent enforcement and rights workflows; validate banner in browser.
8. **P1 — Coupons:** owner-approved amount, eligibility, expiration, stacking and funding; durable idempotent redemption service before display.
9. **P2 — Drive reconciliation:** remains unavailable `DISABLED_BY_ADMIN / NOT_AVAILABLE`; do not retry connection. Mirror only after admin enables it or owner supplies export.
10. **Closeout:** only after verified completion, update handoff/status/queue/worklog and send the requested completion email with precise done/remaining items.

Audit note: `docs/agent-notes/2026-12-10-pr36-continuation-audit.md`. Current state EN COURS — NON FINALISÉ.

---

## 2026-12-09 20:16 HNE — Matt directive (c): ON2GO domain expansion blocked

Owner requests `pppmtl.com` be created in ON2GO and connected at zero cost to the existing PPP site, followed by the other restaurant-name `.on2go.ca` hosts, each with its own logo. The repo already has a multi-brand, brand-by-host architecture and per-host appearance/canonical SEO; this supports reuse of the existing codebase, not proof of the ON2GO configuration.

No ON2GO/Contabo/DNS/Coolify write access was available in this session. Google Drive connector remains `DISABLED_BY_ADMIN`; PPP Library search returned no note. Connected browser access required approval/login and was declined. Thus no live panel inspection, domain creation, DNS change, host attachment, TLS issuance, logo upload, copy, deployment or payment occurred. The domain inventory and full restaurant-host list remain unverified. Existing mail DNS must remain untouched. The previously documented Coolify target and `pppmtl.com` host mapping are historical, not current-state proof.

Latest observed CI: [48411590557](https://github.com/takatakca/pppmtl/actions/runs/48411590557) SUCCESS on `67914b0db2dca657aa38a17a419cb24396b231be`; Coolify deployment workflow for that SHA was SKIPPED. No LIVE production certification. Matt needs to provide authenticated ON2GO/Contabo management access and the exact list of restaurant-name hosts; each brand needs its confirmed official logo. No TERMINÉ email.

---

## 2026-12-09 — Pita Libanais continuation: next owner gates

1. **Admin:** enable the Google Drive connector so the canonical project journal/master notes can be read and this audit mirrored there. Exact current status: `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`.
2. **Pierre/Matt:** confirm whether `pitalibanais.ca@gmail.com` is the Pita Libanais mailbox. Recorded 2026-10-30 TAKATAK OTP check rejected it (“Email address not found”); no identity login completed. Confirm current address/hours facts, especially Hochelaga, before any external publication.
3. After confirmation only: capture existing platform profiles and align them in place, one platform/action at a time; no duplicate listing, no Facebook account/page claim from the unconfirmed mailbox, and do not merge with Pi Pita.
4. Verify each order-link destination and the Pita-specific guest cart/checkout before claiming online ordering works. All DoorDash/Uber Eats links in source are `live: false`; no order/payment test was performed.
5. Standalone domain `pitalibanais.ca` purchase remains Matt-only and unpaid. Do not change DNS or incur a charge without Matt's explicit approval.

Shared page exists at `https://www.pppmtl.com/marques/pitalibanais`; it is not a standalone domain or proof of successful checkout. Boustan competitor review and product recommendations are documented in ${noteLink}. No code change or deployment was justified while owner facts and access remain gated.

---

# PPPMTL — prioritized task queue

## 2026-12-05, 21:29 HE — Priority completed: homepage Deals / Rewards (PR #34, issue #35)

**DONE — owner-validated production navigation.** Old homepage links: Deals `#deals` (no matching section), Rewards `#rewards` (homepage-only anchor). New: Deals `/offers`, Rewards `/rewards` (new truthful FR/EN/ES page). Also updated desktop/mobile header, footer, homepage loyalty CTAs/ticker and regression tests, without modifying checkout/payment configuration. [PR #34](https://github.com/takatakca/pppmtl/pull/34) merged at `2e8ec2dd45663026d841d942bc5481b43a4c31e7`; source CI [47598229264](https://github.com/takatakca/pppmtl/actions/runs/47598229264) green. **Matt personally verified at 21:29 HE on 5 Dec 2026** that both homepage links loaded real public pages: Offers & Deals page showed **0 ITEMS / No discounts are running right now**; PPP Rewards showed **REWARDS ARE ON THE WAY**, points not earned and sign-up unavailable. [Issue #35](https://github.com/takatakca/pppmtl/issues/35) CLOSED (completed; browser proof in final issue comment).

**No further action required for navigation ticket #35.** Distinguish the owner's functional live proof from an independently retrieved Coolify runtime SHA (not measured here). Future tasks must not re-open these links based only on older crawl results. Other independent production readiness work remains: authorized Clover payment/refund and webhook/print-once reconciliation, database backup/recovery and separate TAKATAK identity integrations. Do not invent a paid-order test.


Historical backlog created 2026-10-15; verify current issues and the latest handoff before using this as an open-task list.

## Reconciled 2026-12-05 status

On current GitHub `main` `1ce5e0d`, no open PRs or open issues were returned; older issue numbers below are historical completion/decision context, NOT a live list of outstanding open issues. A PostgreSQL runtime pool, durable Clover order paths and signed TAKATAK Auth functions now exist in source; validate actual operational configuration and payment/refund evidence rather than assuming they are absent. Project Drive records the public exact SHA on Dec 5 (Codex); this agent's public `/healthz` request was not independently retrieved. Immediate follow-up: CI and production-source match on the new Clover URL receipt guard; then merchant-authorized live checkout + refund, printing/queue reconciliation, mobile regression and disaster recovery in the appropriate operational process.

## P0 — mandatory before enabling production payments

**Owner migration directive, 2026-10-28:** Replace UrbanPiper with own TAKATAK Food Hub; track PPP draft PR #23 and `docs/integrations/foodhub.md`. Before any production switch, compare with security PR #22 (legacy webhook overlap), merge/retest on the final SHA, validate Clover→Food Hub order mirror and a reversible external marketplace routing plan. No automatic Food Hub transmission, payments, or vendor cancellation actions from this source change.


1. **#6 Durable order store:** choose a production PostgreSQL service or TAKATAK tenant-scoped order API; implement schema/migrations, atomic order/payment transactions, unique provider checkout+payment ids, outbox for Clover title/print retries, durable webhook delivery claims, backup/restore; no duplicate charges or tickets. Tests must exercise parallel workers, restarts, duplicate callbacks, declined payments and refunds. Status: open, not implemented.
2. **#5 Verified identity and permissions:** replace temporary PPP admin credential with authenticated TAKATAK roles, tenant scope and entitlements; authorize customer order access with verified TAKATAK identity and/or signed guest grants. Status: *temporary server gate and cookie grants committed*, permanent integration open.
3. **Clover live credential onboarding:** configure merchant ID, Hosted Checkout private key, webhook signing secret, REST token, taxes and webhook URL on verified backend host. Confirm production merchant and HTTPS before payment test. Status: external access required.
4. **Server and CI validation:** successful typecheck, lint, tests, Node/Nitro build and a controlled real payment/refund test before launch. Status: CI added; outcome to read from GitHub Actions.

## P1 — operations and usability

5. Verify actual target hosting: do not assume old MochaHost or Coolify is active. Attach pppmtl.com domains and HTTPS, preserve email DNS, configure health check, back-ups and deployment rollback.
6. Admin workflow: improve sign-in UX, rate-limit attempts at trusted edge, add logout and operator auditing. Temporary admin cookie is 8 hours and HttpOnly; no privileged action is allowed without it. Do not publicly expose any admin data.
7. Connect TAKATAK customer profiles/rewards/favourites/addresses and real order history without creating a competing master customer database.
8. Update the `/track` and support flows to identify signed-browser receipts as such rather than promising lookup by phone alone. Use verified identities for cross-device support.
9. Verify external delivery menus/links and operating hours with owner-approved facts; Hochelaga hours remain unpublished pending approval.

## P2 — refinements

10. Full mobile visual QA of customizer, cart, checkout, brand domains and accessibility.
11. Verify webhook failure monitoring, metrics, alerts, analytics, uptime and incident-response procedure.
12. Remove stale Lovable placeholder references only after migrations/hosting are verified; preserve Git history and existing design.

## Work protocol

- Read `AGENTS.md`, `WORKLOG.md`, this queue and `AGENT_HANDOFF.md` before changing code.
- Claim a single task in `WORKLOG.md`; do not redo open agent work; make narrow commits to `main` only when permitted.
- Never mark an integration as live because a file or secret *name* exists. Obtain API/response evidence.
- Keep `AGENT_HANDOFF.md` and this queue aligned after every complete development session.

## Update 2026-10-15

- **Safety applied:** source now fails closed on real Clover production checkout until the order repository becomes durable (not just a configuration flag), and refuses malformed Clover quantities.
- **Identity boundary applied:** guest checkouts ignore caller-supplied TAKATAK/customer IDs; a dedicated TAKATAK-scoped auth assertion/service is still needed. Review [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md) and do not borrow 1LV credentials.
- **#7 CI infrastructure blocker:** recent Actions runs have `runner_id=0`, no job steps, logs returning 404 BlobNotFound. Inspect repo/org Actions billing, quotas, disabled runners and policies; restore an actual runner, then run the full CI suite. GitHub's public service-status page cannot verify this account's runner availability.
- **Migration remains unapplied:** `db/migrations/0001_ppp_orders.sql` defines tenant-scoped order, webhook and outbox tables. It is not a working database or replacement for #6 without a verified PostgreSQL instance, application driver, transaction logic, backups and restart/replay tests.

## Current next actions (continuation 2026-10-15)

1. **#7:** restore GitHub-hosted runner provisioning; run `PPPMTL CI` and fix real diagnostics (Nitro build, TypeScript, lint, Vitest **and** PostgreSQL RLS smoke job). Latest observed run `38792224759` had two failed unstarted jobs with `runner_id=0` and no steps; job logs are not evidence of an executed test.
2. **#6:** implement `db/migrations/0001_ppp_orders.sql` against an approved database, wire the actual driver/transactions/outbox and verify restart, concurrent, signed webhook replay and print-once behavior. Schema and `db/tests/tenant-isolation.sql` are committed but not run; see `docs/DB_ROLLOUT.md`.
3. **#5:** integrate central TAKATAK verified identity and restaurant-scoped entitlements; temporary signed admin cookie and browser guest receipt do not replace SSO.
4. Confirm the real Coolify PPPMTL resource, API access, domain routing and secrets. Optional post-CI pipeline now verifies completion/status/SHA/HTTPS health but is **disabled** until its authorized trigger and credentials are configured. Do not switch on paid Clover until #5/#6 are actually verified.

## Late-session additions (2026-10-15)

- The atomic PostgreSQL operations migration and corresponding rollback-only tests were committed; CI is configured to execute both SQL migrations and tenant/isolation/atomic tests once GitHub runners are available. **Implement the TypeScript/PostgreSQL transactional connection, outbox worker, lease/retry and verified tenant integration next.** See `docs/DB_ROLLOUT.md`.
- Clover production pricing cannot fall back to the committed snapshot if the live REST inventory is unavailable. Real payment readiness requires a REST token and a durable order repository.
- Webhook HTTP request bodies now have a verified-on-stream 128 KiB upper bound with regression coverage. Tests have not run on a real GitHub-hosted runner.
- GitHub issue #7 remains first infrastructure blocker. Preserve the release gate until a full green quality and PostgreSQL CI run exists for the actual main SHA.

## 2026-10-16 continuation — concrete remaining tasks

- **Integrity repaired:** fixed broken `0002_ppp_atomic_payments.sql` from the previous session; an automated Node preflight now refuses an unbalanced/truncated/duplicated migration. The preflight is structural only; PostgreSQL must still parse and execute 0001+0002.
- **Durable adapter started:** `src/lib/orders/postgres-transactions.server.ts` encapsulates `BEGIN`, parameter-bound `set_config('ppp.tenant_id', ..., true)`, COMMIT/ROLLBACK/release, SQL-order idempotency, Clover checkout-session binding and verified-payment persistence. Its unit tests are committed, not run via Vitest. It is not a live storage replacement.
- **Next executable #6:** provision an *approved* database and application role, run both migrations/probes in staging, wire the verified-tenant PostgreSQL pool into all order APIs without a second identity authority, implement lease/retry and operator-safe title/print outbox, and prove restart/concurrency behavior.
- **Next external #7:** inspect GitHub Actions billing, settings and runner registration; newest Actions jobs have continued to fail with no assigned runner/steps. Then rerun full CI and fix genuine diagnostics.
- **#5:** connect PPP-scoped TAKATAK assertions/entitlements before granting cross-device order retrieval or persistent authenticated customer IDs. Guest-only storage must reject browser-claimed master identities.

## 2026-10-16 — title/print worker increment

- Done in source: mismatched-cart idempotency-key reuse is rejected; signed live Clover webhooks refuse payment or print side effects without a durable order ledger.
- Added unapplied `db/migrations/0003_ppp_fulfillment_leases.sql`, regression `db/tests/fulfillment-leases.sql` and the CI SQL step. Leases use UUID fencing tokens; title calls may be retried after a provider read, while an uncertain printed ticket must enter FAILED/manual review, never automatic reprint.
- Added `claimFulfillmentWork`, `finishFulfillmentWork`, `quarantineExpiredPrintWork` PostgreSQL adapter methods and mocked tests. They require a verified TAKATAK tenant and do not start a worker.
- **Next #6:** identify/authorize actual PostgreSQL service; run 0001/0002/0003 as the limited app role; implement the runtime Postgres pool, durable order transitions, verified webhook inbox, real outbound Clover title/print worker, outage alerting, manual-review queue and concurrent restart tests. Never enable live checkout based only on source migrations.
- **Next #7:** restore GitHub Actions runner allocation (no runner steps reported), then run full Bun/Nitro/typecheck/ESLint/Vitest/PostgreSQL CI and repair actual diagnostics.
- **Next #5:** integrate scoped TAKATAK identity and product/tenant verification for all guest, operator and customer permissions.

### 2026-10-16 — next integration after worker source

The opt-in `processPppCloverFulfillmentBatch` worker and mocked tests have been committed. Migration 0003 excludes unrelated CUSTOMER_NOTIFICATION tasks from Clover claims. Next: wire a real PostgreSQL pool and trusted TAKATAK-verified tenant mapping; schedule bounded worker runs with alerts and operator reconciliation UI; resolve crash/retry tests under real PostgreSQL; validate that the signed webhook always persists the session/payment event before worker processing; verify merchant print behavior. Keep the server gate shut before these checks.

## 2026-10-28 — Owner-reported UX bug and verified next actions

1. **Menu lag / Desserts category:** commits `b927e59f8`, `b88ec0f62` and `747cb837c` changed scroll/sticky/animations; perform real mobile/desktop and keyboard test on deployed exact SHA, not just source review. Preserve PR #12 simplified layout.
2. **Required Clover modifier sequencing:** `a9389f835` sorts base / sauce / garnish / beverage / trio / combo / extras while keeping Clover min/max/ids/prices; `c88097721` adds tests. Check representative burger, pita, pizza, chicken, desserts/trio/combos and group membership. No fake group on unrelated items.
3. **CI repair:** runner now provisioned (supersedes earlier issue #7 status). Run 40364935041 had real execution: build/typecheck pass, lint 25 Prettier errors, SQL Node fixture 4/5. GPT-6 changed test to `scripts/sql-migration-check.cases.mjs` and fixed `$$` fixture; await newest build/lint/Vitest/SQL success, repair other formatting failures without bypassing tests.
4. **Real Clover and #5/#6:** project Drive journal reports merchant ecomm/webhook/REST credentials prepared externally, but **not installed in Coolify**. Do not enable card charges before verified PostgreSQL, webhook/outbox, tenant identity and signed end-to-end reconciliation. Keep the source-only distinction.
5. **Handoff:** [GitHub 2026-10-28 notes](agent-notes/2026-10-28-menu-clover-audit.md) and [Drive PPP project notes](https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit). Update both after further changes.

## 2026-10-28 — Post-CI priorities (green code SHA `23043b5`)

- **Completed verification:** CI run 40639386985 succeeded both quality and PostgreSQL jobs (Nitro build/TypeScript/lint/Vitest + PostgreSQL migrations 0001–0003 and transaction/RLS/worker probes). Runner provisioning issue #7 no longer prevents CI; assess issue closure separately with repository owner.
- **Next P0 visual check:** connect to authorized Coolify deployment for `pppmtl.com`, prove actual running SHA and HTTPS `/healthz`; reproduce and verify a **real mobile** Desserts/category tap, horizontal swipe, sticky navigation, product sheet required-group scrolling and rapid category switching. This was not physically browser-tested from the current environment.
- **Next P0 Clover verification:** on each representative real item (burger/pita/pizza/chicken/trio/combo/dessert), inspect actual linked modifier group order, required min/max, price and identity. Tokens prepared in merchant dashboard are **not** proof of production configuration or real payments; maintain fail-closed payment until durable DB, tenant assertions and webhook/outbox end-to-end release gates succeed (#5/#6/#13).
- **Agent rule:** start GitHub WORKLOG claim before coding; preserve concurrent changes; close/update handoff at end; mirror same verified results into the existing PPP Google Drive handoff document, not a duplicate file.

## 2026-10-28 — Next actionable tasks after cart safety fixes

1. **Source task complete:** `3a584d6` (CI `40644711329` SUCCESS) validates cart lines against actual product min/max, availability, location, quantity 1–50, and safely rejects malformed selections before reaching checkout; stale old cart/reorders are filtered and re-priced. Mobile modal background scroll, Escape handling and product-swap scroll reset were addressed in source.
2. **Highest priority live QA:** confirm actual Coolify app deployed SHA and `/healthz` for this code; real Android/iOS/desktop browser test of category Desserts, horizontal nav, item customization and old-cart behavior. GitHub Actions Coolify fallback is intentionally skipped; native Coolify auto-deploy is separate.
3. **P1 UX follow-up:** notify customers when outdated saved selections/lines are dropped from localStorage on restore; safety is now fail-closed, but silently losing a previously selected item is confusing. Verify focus trapping/scroll behavior on iOS.
4. **Keep payment release gates #5/#6/#13:** confirm actual production role-scoped DB, signed Clover callbacks and durable order/outbox, merchant keys configured in protected environment, TAKATAK identity and controlled refund/reconciliation. Do not activate live checkout based solely on green CI.
5. **Full technical evidence:** [2026-10-28 cart reliability audit](agent-notes/2026-10-28-cart-reliability-audit.md); append updates to the *existing* PPP Pizzeria Drive project handoff and global summary, not duplicate folders.

### 2026-10-28 — Checked off additional server input-safety task

- **Completed in source:** `db58af73` validates untrusted checkout JSON at runtime before creating orders or sanitizing guest identity. New malformed-body tests passed in **CI 40645275982 (success)** together with build, lint and PostgreSQL tenant/atomic-payment probes. It supplements the browser cart guards; do not redo it.
- **Still blocking release:** current Coolify container SHA/health not verified here, no real Android/iOS modal/cart QA or live Clover inventory assertion, production tenant/DB/merchant/outbox gates #5/#6/#13 unresolved. Do not activate payments.

## 2026-10-28 — UX/QA progress after saved-cart and modal repairs

- **Source complete (CI GREEN 40646740316 at `297c0f9`):** customer notice for restored cart removals/updated items, safe cart reconciliation/pricing tests, and keyboard focus trap for cart/customizer with Escape and focus restoration. Read [dated technical audit](agent-notes/2026-10-28-cart-reliability-audit.md).
- **P1 remain:** verify mobile/desktop keyboard, screen reader, swipe/scroll and recovery-notice behavior on actual public build; inspect native Coolify running SHA + `/healthz` instead of assuming CI is a deployment; confirm live Clover inventory choices and prices.
- **P0 remains #5/#6/#13:** durable production DB, scoped TAKATAK authorization, signed Clover webhook and outbox/print/replay safety, controlled real payment/refund. Leave checkout fail-closed pending actual integration evidence.

## 2026-10-28 — Evening go/no-go order

1. **Done in source, tested:** sold-out and cross-restaurant products can no longer escape validation because of an already-filtered menu map; Clover DELIVERY is refused before order creation. Input length guards and regression tests passed full CI `40648225513` at `eff248a211`. Admin malformed-login guard added afterward; verify current full CI.
2. **First external check required now:** inspect authorized native Coolify application `r13hz1mmbi4eeoc6ssxbvxnv` running SHA/container deployment log and `https://pppmtl.com/healthz`. GitHub Actions deployment fallback is intentionally skipped; do not turn it on beside native Coolify. A cached home page does not confirm the running commit.
3. **Then:** real Android/iOS and desktop smoke (Desserts swipe, required Clover options, cross-sell, cart saved-state warning, keyboard focus trap, no asset 404, checkout fail-closed).
4. **Payment release NO-GO until #5/#6/#13:** actual tenant-authorized PostgreSQL, applied migrations and backup/restore, order persistence before redirect, signed merchant-verified webhooks, durable inbox/outbox/worker, printer reconciliation and controlled refund test. No replacement of `ordersPersistAcrossRestarts=false` without wiring and proving all of these.
5. [Detailed source and production checklist](agent-notes/2026-10-28-release-security-gate.md).

## 2026-10-28 — Guest order input boundary (source completed)

DONE: validate guest order read/history/cancel runtime JSON, limit malformed receipt/admin cookies before signature verification and test the safe behavior. CI 40740927778 SUCCESS at 762972778 (both jobs). NEXT: verify native Coolify running SHA, anonymous /dev/menu-audit=401, /healthz=200, webhook GET=405, real mobile menu/cart, approved Canva imagery and rollback. NO-GO real Clover payments until authorized production PostgreSQL, tenant-scoped auth, signed webhook/outbox/worker and controlled charge/refund #5/#6/#13.

## 2026-10-29 — #6 durable order store wired (1e57831)

Source done and tested on real PostgreSQL (see AGENT_HANDOFF.md). Remaining: owner's first controlled real payment + refund on pppmtl.com, then close #6 with that evidence. #5 (TAKATAK identity/entitlements) still open; the tenant is server config for this single-merchant site.

## 2026-11-01 — Owner switch-on steps (source done, off until set)

1. Coolify server back up, redeploy main, confirm `/healthz` + checkout (tip, delivery) + one real pickup payment and refund.
2. Interac: env vars + Twilio + Clover tender "Interac e-Transfer" + Orders write on the REST token (`docs/integrations/interac.md`); first order: compare the register total with the amount received.
3. Sign in with TAKATAK: Google provider in TAKATAK Supabase, Google button on takatak.ca login (takatak-v1), OAuth client, env vars.
4. Couriers: DoorDash Drive + Uber Direct keys and webhooks (`docs/integrations/couriers.md`).
5. Confirm the delivery postal codes in `src/config/delivery.ts`.

## 2026-11-02 — BMO keys (owner)

Follow `docs/integrations/interac.md` › Monday checklist: BMO app redirect + push URL + our public key, Coolify `BMO_*` variables, migration 0004 + grant, Connect BMO on `/admin/interac`, one sandbox request. Then: choose the ID-verification provider for cash (`docs/integrations/cash-verified-accounts.md`).

## 2026-12-09 — Pita Libanais launch gates updated

Resolved from COMPANY-INFORMATION.md master v3: agency phone +1 514-825-2825 vs restaurant phone +1 450-999-4999; NDG H3X 2B6 / 16:00–03:00; Saint-Léonard H1S 1M4 / 11:00–23:00; Hochelaga 3583 Rue Sainte-Catherine E H1W 2E6 is listed for Pita but hours/orderability are unconfirmed. Never copy PPP Pizzeria's temporarily_closed status onto Pita. Historic DD merchant IDs: NDG 28719391 and Hochelaga 33596955; not proof of current status. Keep external Pita links live:false until merchant portals and CTA target are verified. Remaining: Drive admin enable; live DoorDash/Uber Eats/Clover access; owner confirms Hochelaga; Coolify runtime SHA; guest checkout to payment step. No code change justified; CI green on unchanged source SHA. Full details in docs/agent-notes/2026-12-09-pita-libanais-resolution-pass.md.

---

## 2026-12-09 16:40 ET — Pita Libanais verification update

DONE: CI run 48317964794 on fbb0a7fa43a2701d5bc5981ae3d7193aa021e4c5 = SUCCESS; both app build/typecheck/lint/tests and PostgreSQL tenant/durable-order job green. Latest public crawl still lists Pita NDG, Saint-Léonard, Hochelaga, restaurant phone, published NDG/SL hours and “call for hours” at Hochelaga. Direct page reader failed twice; CTA destination/checkout not certified. Drive connector still DISABLED_BY_ADMIN / NOT_AVAILABLE. Keep all external order links live:false. No deploy, purchase, payment, DNS or merchant portal changes. Detailed note: docs/agent-notes/2026-12-09-pita-libanais-ci-page-recheck.md.

---
## 2026-12-11 11:28 HNE — PPP NDG P0 closeout queue (do not mark complete)

- [x] Confirm current main and exact source CI: `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`, run [48819795621](https://github.com/takatakca/pppmtl/actions/runs/48819795621), SUCCESS 2/2.
- [x] Confirm public LIVE source parity read-only: [run 48720289924 attempt 9](https://github.com/takatakca/pppmtl/actions/runs/48720289924), both apex/www /healthz return exact main SHA; 8/8 GETs HTTP 200.
- [x] Confirm anonymous /orders hydration only: [run 48806879435 attempt 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435), No orders after hydration on both hosts, no JS errors; no real customer receipt history tested.
- [x] Close stale PR #71 without merge; update PR #78 exact-head CI state (run 48825025958 SUCCESS 2/2), keep #78 draft/unmerged because parser is not integrated/accepted.
- [ ] Operator — resource `r13hz1mmbi4eeoc6ssxbvxnv`: provide redacted read-only Coolify deployment/events/logs and DB evidence: active revision/readiness, migration ledger, role/RLS, last backup + restore test, worker/outbox/scheduler, webhook presence/config status (never secret value), printer queue/physical print evidence, SMTP transport/delivery evidence. No restart or deploy.
- [ ] Matt — written approval/correction of Poutine Steak $7.56 master vs $9.00 Clover; whole cheesecake $60.00 master vs $66.58 Clover; approve official images for Pizza Tacos, Combo #5, Combo #7 and Cheesecake Fraise; confirm canonical weekly hours, address/postal code and each marketplace's actual store ID/orderability. No catalog/merchant changes before decision.
- [ ] Existing customer order history — perform read-only check only inside an authorized existing browser that already holds a signed PPP receipt cookie; do not create an order or use phone/email as a substitute.
- [ ] Workspace admin — enable Google Drive connector (currently DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false); then copy current audit note into existing PPP journal and verify by re-reading.
- [ ] Six production operations remain unproven (0/6): production PostgreSQL/RLS/backup restore; durable Clover order/payment; signed webhook replay/idempotency; refund; kitchen print-once; SMTP receipt delivery. No purchase, order, payment, refund or email undertaken in this task.


## 11 décembre 2026, 11 h 30 HNE — OOEUF NDG (ne pas fermer)

- [x] PR #43 fusionnée; main `cf2880100b03c502bc53d6a2dc852ab9ee004941`.
- [x] CI exact main [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2.
- [x] Vérifier le workflow de déploiement correspondant : [48825788960](https://github.com/takatakca/pppmtl/actions/runs/48825788960) SKIPPED; ne pas activer la voie de secours ni lancer un déploiement manuel.
- [x] Reconfirmer dans le source OOEUF NDG Uber Eats et DoorDash `live:false`; test de régression vert.
- [x] Lire la preuve GET-only : deux `/healthz` HTTP 200 et 8/8 GET HTTP 200; runtime SHA `c08378f...`. Le log marque `equals_target=False` face à son `target_main`; comparaison c083→cf288 = 6 commits documentation-only. Ne pas décrire comme un exact SHA parity test.
- [ ] Opérateur infrastructure : fournir GET horodaté de `/marques/ooeuf` sur apex + www avec statut, SHA, hash du corps et état des liens; joindre l'état/journal natif Coolify en lecture seule pour resource `r13hz1mmbi4eeoc6ssxbvxnv`.
- [ ] Opérateur marchand : fournir la confirmation read-only du menu/options Clover 6280, résoudre l'adresse et les horaires divergents de Uber Eats et confirmer pickup/livraison avec zone de test non personnelle approuvée; confirmer DoorDash 34525477 (actuellement « OOeuf is not active »). Garder les liens masqués tant que non prouvés.
- [ ] Administrateur espace ChatGPT : réactiver Drive (`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`), puis synchroniser et relire les notes; aucune synchro prétendue.
- [ ] Ne pas fermer OOEUF NDG avant les preuves opérateur ci-dessus. Aucun achat, commande, paiement, remboursement ni email.


## 11 décembre 2026, 11 h 40 HNE — OOEUF : preuve publique fraîche

Les deux fiches [apex](https://pppmtl.com/marques/ooeuf) et [www](https://www.pppmtl.com/marques/ooeuf) ont été ouvertes aujourd'hui. Le bloc principal OOEUF ne montre qu'un CTA vers Clover 6280; pas de boutons Uber Eats/DoorDash OOEUF. Le footer partagé du site PPP présente toutefois des liens génériques PPP Direct/Uber Eats/DoorDash/Skip : les deux liens marketplace testés pointent vers PPP Pizzeria (NDG), et non OOEUF. Owner doit décider de masquer ou d'étiqueter ce groupe dans les pages `/marques/$brandId`; aucun changement sans décision.

La page Clover 6280 est JS-only au lecteur. Uber Eats OOEUF NDG indique Delivery unavailable, H4B 2V5, 16:30–03:15 (contre H3X 2B6, 16:00–03:00 dans PPP); DoorDash 34525477 affiche OOeuf is not active. Uber/DD restent `live:false`.

Sonde GET-only [48720289924 attempt 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job 150130884025 : 8/8 GET HTTP 200 sur apex/www; /healthz sert SHA `78202d4...`. Journal indique `equals_target=False` contre l'ancien `target_main=84cb2f...`; compare 78202d4→main `c3ae16f...` = 5 commits docs-only, aucun changement de code applicatif. Main CI [48827426745](https://github.com/takatakca/pppmtl/actions/runs/48827426745) était encore pending au dernier contrôle; CI précédent [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) SUCCESS 2/2. Les jobs Coolify du main précédent étaient SKIPPED; preuve de l'état natif et GET direct de /marques/ooeuf hash/SHA restent à fournir.

Blocages : décision owner footer; opérateur Coolify fournit GET horodaté /healthz + /marques/ooeuf sur deux hôtes et état resource read-only; opérateur marchand confirme Clover/Uber/DD; Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro. Statut NON FINALISÉ; aucun achat/commande/paiement/remboursement/déploiement/email.

- [ ] Owner PPP : décider si la liste Order globale du footer (Uber Eats/DoorDash/PPP Direct/Skip vers les magasins PPP) doit être masquée ou clairement marquée « PPP Pizzeria » sur `/marques/ooeuf`; liens testés Uber/DD vont vers PPP, pas OOEUF.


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

- [ ] Bloqueurs owner/opérateurs ci-dessus; garder le statut OOEUF NON FINALISÉ jusqu'à preuve publique / merchant / Coolify et décision footer.


## 11 décembre 2026 — OOEUF NDG, revalidation 12:20 HNE

Main `94184988c0da0b6f1196c38b20344e12931eaa16`; CI exact [48835312427](https://github.com/takatakca/pppmtl/actions/runs/48835312427) SUCCESS 2/2; workflow Coolify [48835555915](https://github.com/takatakca/pppmtl/actions/runs/48835555915) SKIPPED. PR #43 fusionnée à `e286613...`. Preuve GET-only [48720289924 tentative 14](https://github.com/takatakca/pppmtl/actions/runs/48720289924/attempts/14), job 150159437809 : apex+www /healthz HTTP200, SHA servi `07a81de...`; les autres trois routes sur les deux hôtes aussi HTTP200 (8/8). Le compare 07a81de→941849 est 2 commits ahead/0 behind, deux fichiers documentaires seulement : le code LIVE est donc identique au code applicatif main, sans égalité du SHA complet. Le script affiche un comparator false périmé car il compare à l'ancien `84cb2f...`; les SHA `served=` sont bien `07a81de...` sur les deux domaines.

Fiche OOEUF ouverte aujourd'hui : CTA principal Clover seul; footer partagé PPP présente PPP Direct/Uber/DD/Skip, dont Uber et DoorDash pointent vers PPP Pizzeria, pas OOEUF. Clover 6280 est JS-only pour le lecteur, donc parcours inconnu. Uber OOEUFS EXPRESS NDG indique Delivery unavailable, H4B 2V5 /16:30–03:15, Pickup tab sans test; son menu contient d'autres familles de plats et Big Matt 12,00 $ contre 10,00 $ sur la fiche OOEUF. L'association du store à la cuisine NDG reste à confirmer. DoorDash 34525477 inaccessible au lecteur aujourd'hui; le dernier contrôle officiel lisible le 10 décembre disait « OOeuf is not active ». Les deux marketplaces restent `live:false` dans le source et le test. Owner doit décider du libellé/footer. Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchro.

Bloqueurs : (1) owner décide masquer ou annoter les liens de footer PPP; (2) Matt/opérateur marchand vérifie Clover 6280, l'identité/menu/prix/adresse/heures/canaux Uber, et le statut DoorDash 34525477; (3) opérateur Coolify fournit logs/état natifs read-only et GET horodaté /healthz + /marques/ooeuf apex/www; (4) admin Workspace réactive Google Drive puis sync et relecture. Aucun achat/commande/paiement/remboursement/déploiement/email/PII.

- [ ] Owner footer decision, merchant portal confirmations (Clover 6280 / Uber UUID and mismatch / DoorDash 34525477), Coolify read-only snapshot, and Workspace Drive enablement remain prerequisites. Do not close.


## OOEUF NDG — reprise du 11 décembre 2026, 12:50 HNE

- [ ] **Owner PPP** : décision écrite sur le footer partagé des pages brand : masquer le bloc Order ou étiqueter ses destinations comme PPP Pizzeria. Les liens Uber/DoorDash du footer OOEUF ouvrent PPP Pizzeria.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + menu/options; confirmer que l'Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a est réellement OOEUF NDG et résoudre H4B 2V5 / 16:30–03:15 / Big Matt 12 $ contre H3X 2B6 / 16:00–03:00 / 10 $; confirmer pickup/livraison seulement avec zone non personnelle préalablement approuvée; confirmer statut actuel DoorDash 34525477. Garder les deux liens live:false.
- [ ] **Opérateur Coolify** : snapshot read-only horodaté du resource r13hz1mmbi4eeoc6ssxbvxnv, plus GET apex/www /healthz et /marques/ooeuf avec HTTP, SHA et hash du corps; aucun redémarrage/déploiement.
- [ ] **Administrateur Workspace/ChatGPT** : activer Google Drive (actuellement DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false), puis synchroniser la note d'audit existante et vérifier par relecture. Aucune synchro n'est prétendue avant activation.
- [ ] Vérifier à nouveau le SHA servi après tout déploiement officiellement autorisé. Main actuel 19db963...; CI [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) SUCCESS 2/2; Coolify [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) SKIPPED; runtime attempt 16 148082853..., 8/8 GET HTTP 200, compare docs-only.

**Ne pas fermer cette tâche** tant que les quatre validations ci-dessus ne sont pas acquises. Note détaillée : [audit OOEUF NDG](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — recheck du 11 décembre 2026, 13:05 HNE

- [ ] **Owner PPP** : décision écrite sur le footer Order partagé (masquer sur pages marque ou étiqueter « PPP Pizzeria »); décider si les 10 articles de déjeuner restent téléphoniques ou doivent entrer dans Clover.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + menu/options; résoudre adresse H3X 2B6 vs H4B 2V5, 16:00–03:00 vs 16:30–03:15 et Big Matt 10 $ vs 12 $; confirmer que le store Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a appartient bien à OOEUF NDG et vérifier le catalogue; confirmer le bon store DoorDash entre 34525477 et la piste 27870472, avec adresse et horaires. Ne saisir aucune adresse personnelle; si un postal de test est nécessaire, obtenir d'abord l'accord owner pour un code non personnel. Garder les liens live:false jusque-là.
- [ ] **Opérateur Coolify** : snapshot read-only horodaté du resource r13hz1mmbi4eeoc6ssxbvxnv (révision/image/container/health/logs/events), plus GET /healthz et /marques/ooeuf sur apex/www avec code HTTP, SHA et hash de corps; aucun restart/deploy.
- [ ] **Administrateur Workspace/ChatGPT** : activer Google Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false) puis synchroniser et relire la note. Aucune synchronisation n'est revendiquée.
- [ ] **Administrateur GitHub** : confirmer Settings → Branches pour main (API metadata protected=false); aucune setting modifiée.
- [ ] Après un déploiement autorisé et vérifiable, refaire la sonde sur le SHA exact. Current main 976877... CI [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) SUCCESS 2/2; deploy [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) SKIPPED; current public proof attempt17 serves 69cc436..., 8/8 GET 200, docs-only compare.
  
Ne pas fermer OOEUF NDG tant que les actions ci-dessus ne sont pas acquises. [Audit détaillé](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — reprise du 11 décembre 2026, 13:31 HNE

- [ ] **Owner PPP** : décision écrite sur footer Order partagé (masquer sur pages marque ou étiqueter canaux PPP Pizzeria); confirmer si les 10 produits déjeuner restent appel téléphonique / non online ou si une préparation d'ajout Clover est souhaitée après validation marchand.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + menu/modificateurs; adresse canonique H3X 2B6 vs H4B 2V5; heures 16:00–03:00 vs 16:30–03:15; prix Big Matt 10 $ vs 12 $; confirmer portée du store Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a et pickup/livraison; confirmer DoorDash ID + adresse + horaires, 34525477 vs piste 27870472. Ne pas entrer une adresse personnelle; aucun panier/commande test. Garder Uber/DD live:false.
- [ ] **Opérateur Coolify / réseau** : résoudre le split de SHA public, apex b8641ade... / www 08270cf..., malgré 8/8 HTTP200 et sans delta applicatif vers main; snapshot read-only du resource r13hz1mmbi4eeoc6ssxbvxnv et GET apex/www /healthz + /marques/ooeuf avec HTTP, SHA, hash corps, mapping révision/domain. Le test GET doit échouer sur SHA différent par hôte; corriger TARGET_MAIN obsolète 84cb2f uniquement par PR contrôlé.
- [ ] **Administrateur Workspace** : réactiver Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false), puis copier et relire cette note. Aucune synchronisation revendiquée.
- [ ] **Administrateur GitHub** : vérifier Settings → Branches / rulesets, car API main protected=false et le détail protection retourne 403; aucune setting modifiée.
- [ ] CI exacte sur le nouveau commit d'audit doit être SUCCESS 2/2; Coolify ne doit pas être déclaré déployé à partir d'un run SKIPPED.
- [ ] Nouveau probe read-only seulement quand autorisé par la voie existante; confirmer égalité des SHAs avant de déclarer cohérence runtime.

**Ne pas clôturer OOEUF NDG.** [Note de preuves détaillée](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — tâche mise à jour, 11 décembre 2026, 13:45 HNE

- [ ] **Owner PPP** : décision écrite footer commun (masquer sur pages marque ou étiqueter canaux PPP Pizzeria) et confirmer le caractère téléphone seulement des dix déjeuners.
- [ ] **Matt / opérateur marchand** : confirmer Clover 6280 + modificateurs; H3X/16:00–03:00 vs Uber H4B/16:30–03:15; Big Matt 10 $ vs 12 $; pickup/livraison et catalogue Uber UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a; ID/address/hours DoorDash (34525477 ou 27870472). Aucun PII ou panier/commande test.
- [ ] **Opérateur Coolify** : snapshot read-only resource r13hz1mmbi4eeoc6ssxbvxnv, mapping domaines/révision/conteneur/health/logs/events. SHA public maintenant exact/égal sur apex+www (strict probe 48850679234), mais journaux natifs restent absents.
- [ ] **Workspace admin** : Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; réactiver puis sync et read-back. Aucune sync faite.
- [ ] **GitHub admin** : examiner branch protection main (protected=false; endpoint 403).
- [ ] **PR #80** : maintenir DRAFT; head 46f41cc; CI 48850679122 SUCCESS 2/2 et sonde stricte 48850679234 SUCCESS; patch pas encore mergé.

Garder cette tâche ouverte. Voir [audit OOEUF](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).


## OOEUF NDG — tâche réactualisée 11 décembre 2026, 17:50 HNE

- [ ] **Owner PPP** : décision écrite footer global (masquer sur OOEUF ou étiqueter canaux PPP Pizzeria); confirmer si les 10 déjeuners restent appel téléphonique seulement.
- [ ] **Matt / Clover** : vérifier store 6280, menu/options/modificateurs et disponibilité du CTA; fournir confirmation en lecture seule.
- [ ] **Matt / Uber** : confirmer adresse H3X vs H4B, heures 16:00–03:00 vs 16:30–03:15, Big Matt 10 $ vs 12 $, scope catalogue, pickup/livraison et identité du UUID 6cbb374c-c3a2-5951-b88c-11142bd5121a. Aucun renseignement personnel à fournir; tout code postal test doit être non personnel et approuvé avant usage.
- [ ] **Matt / DoorDash** : confirmer ID marchand OOEUF NDG entre 34525477 et 27870472, adresse/horaire/statut du bon store via portail officiel.
- [ ] **Coolify operator** : snapshot read-only horodaté du resource r13hz1mmbi4eeoc6ssxbvxnv (domain mapping, revision/image/container, health/readiness, release events/logs); SHA live exact 3dd745f est prouvé sur apex et www, 10/10 GET200, mais preuve native Coolify manque.
- [ ] **Workspace admin** : réactiver Drive (DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false), copier et relire la note. Aucune sync effectuée.
- [ ] **GitHub admin** : vérifier/protéger main, API protected=false, rulesets [] et branch-protection detail 403.
- [ ] **PR #82** : garder DRAFT/UNMERGED; current-main base 3dd745f, CI 48892512207 SUCCESS 2/2, strict probe 48892512200 SUCCESS 10/10; PR #80 fermée UNMERGED superseded.

Garder cette tâche ouverte jusqu'à preuve owner/marchand et snapshot opérateur. [Note d'audit](https://github.com/takatakca/pppmtl/blob/main/docs/agent-notes/2026-12-11-ooeuf-ndg-live-audit.md).

<!-- notes PR #101 (union append-only, résolution conflit 2026-12-16) -->
# PPP — prochaine file décisionnelle angle C (14 décembre 2026)
**NON FINALISÉ.** Priorités sans décision implicite :
1. Opérateur : snapshot Coolify strictement read-only/expurgé (ressource `r13hz1mmbi4eeoc6ssxbvxnv`, domaine↔app↔branche, SHA/image digest/container, readiness, events/logs, rollback). Ne pas activer le fallback tant que le mode natif n’est pas confirmé.
2. Matt : approuver explicitement le SHA release et le rollback avant toute publication.
3. Après une publication autorisée : GET exact SHA sur apex/www, catalogue 173/173 sans offre périmée, QA hydratée 48/48; ne pas dupliquer le rapport historique #37/7700871637 avant mise à jour.
4. Opérateur données/commerce : réunir les six preuves préexistantes expurgées (PostgreSQL/RLS/backup-restore; Clover durable; webhook HMAC/idempotence; refund autorisé; print-once/recovery; SMTP delivered). Production demeure 0/6.
5. Réconcilier PR #97 contre main c7b0, préserver historique, obtenir CI exact-head; ne pas merger PR97 actuelle diverged 109/28.
6. Garder #98 en attente de réussite de l’audit LIVE; #99 Draft/non mergeable malgré CI verte; examiner les autres drafts individuellement, sans merge implicite.
7. GitHub admin : protéger main/required checks. Workspace admin : rendre Drive disponible avant sync/read-back.
Détails et preuves : [note angle C](agent-notes/2026-12-14-ppp-angle-c-notes-ci-queue.md).

<!-- notes PR #97 (union append-only, résolution conflit 2026-12-16) -->
<!-- notes PR #97 (union append-only, résolution conflit 2026-12-16) -->
## PPP P0 — after code validation — 14 December 2026, 08:29 HNE
1. Code release candidate complete: main CI 49294376425 SUCCESS2/2, candidate native build 49290239492 SUCCESS3/3, candidate browser QA 49290239504 72/72 local-only.
2. Production still old ae555f on apex/www; mobile catalog contains Noel as orderable $434.88; public hydrated browser 12/48. Run 49294472877 failed expected SHA/catalog/browser checks.
3. Diagnostic 49294375984 proves fallback switch false/unset and two secrets missing. No native Coolify read-only console/log/resource/digest/rollback available. Obtain authorized operator to configure one path and supply redacted release evidence; do not enable fallback until native auto-deploy ruled out.
4. After release require exact main SHA on apex+www, mobile catalog 173/173 with stale IDs absent and browser 48/48.
5. Six production proofs remain 0/6: prod PG/RLS/backup+restore; durable Clover order/payment; signed webhook/replay; refund; exactly-once print/recovery; pre-existing delivered SMTP trace.
6. Drive DISABLED_BY_ADMIN; sync/read-back impossible until Workspace admin re-enables it.
## PPP P0 — remaining exact release gates, 14 December 2026, 08:27 HNE
1. Current main 3f86496e5b45fa9e58a41ec31c0eed409b904ea8. Main CI 49294376425: web job SUCCESS and PostgreSQL test steps SUCCESS; PR98 CI 49294472933 SUCCESS2/2. App candidate native 49290239492 fully built Android APK/AAB + iOS simulator artifacts. These do not establish live release.
2. Current exact public run 49294472877: both apex/www /healthz 200 but serve old ae555f; mobile 174 items still includes Noël orderable $434.88; live browser 12/48 (7UP only positive). Must deploy one approved path first, then exact SHA on both hosts, 173/173 catalogue, 48/48 browser.
3. Exact main config diagnostic 49294375984 SUCCESS: fallback variable false/unset; webhook/API token secrets missing. No native Coolify connector/session. Authorized hosting operator to supply redacted Coolify app/branch/domain mapping, deployment event/logs, image digest, readiness and rollback snapshot; or admin provisions exactly one fallback method outside this chat. Do not enable both.
4. Production proof 0/6: PostgreSQL prod/RLS/backup-restore; durable Clover order+payment; HMAC webhook/replay; refund; exactly-once kitchen printing/recovery; existing delivered SMTP trace. No order/payment/refund/email here.
5. Drive still DISABLED_BY_ADMIN; Workspace admin must re-enable before sync.
## PPP P0 — remaining hard gates, 14 December 2026, 08:24 HNE
1. **Deployment gate:** PR96 fixes merged at e368; current main 3f864 is docs-only beyond diagnostic commit. Live run 49294472877 proves both hosts still serve ae555f, Noel remains orderable at $434.88, hydrated browser 12/48.
2. Safe diagnostic 49294321379: fallback variable false/unset; webhook and API-token secrets missing. No secret values exposed. Native Coolify app not accessible to this session. Obtain authorized native Coolify resource mapping/branch/app/GitHub connection/Deployments/Events/Logs, image digest/commit, readiness and rollback snapshot; or an admin explicitly provisions one fallback method after ruling out native auto-deploy. Do not activate two paths.
3. Once published, require /healthz exact current main SHA on apex+www, Clover/mobile parity 173/173, stale IDs Clean Water/Cheesecake/Noël absent, browser 48/48 and positive 7UP control. No Add on unavailable deep links.
4. Complete six prod proofs: PG migrations/RLS/role/backup-restore; durable Clover payment/order; signed webhook/replay; refund; exactly-once printer worker/recovery; already-delivered SMTP trace (no email sent).
5. Current main CI 49294376425 pending; PR98 CI 49294472933 PostgreSQL green, web job queued. Candidate Android APK/AAB success; candidate iOS pending. No store submission.
6. Drive admin-disabled; Workspace admin must enable before mirror/read-back. No Drive write claimed.
## PPP P0 — current next actions, 14 December 2026, 08:16 HNE
1. Read Coolify config diagnostic 49294321379 (prints only boolean switch/secret presence, no values). Read current-main CI 49294321370 and post-822 live/transport+hydrated run 49294472877.
2. Exact production remains last seen on ae555f while main is 82214f34a0491590fec4139082927f15d5aa9605. Eight Coolify fallback jobs against e368 skipped. Do not enable fallback until native auto-deploy is ruled out; get authorized read-only Coolify app/domain/repo/branch, events/logs, image digest, readiness and rollback.
3. After one legitimate deployment, verify /healthz exact SHA both hosts, mobile stale IDs absent and 173/173 parity, hydrated browser 48/48 with no stale Add; keep 7UP positive control.
4. Native build: JS/typecheck/unit green; Android/iOS packages still in progress/queued. No store submission.
5. Six production proofs remain 0/6: DB/RLS/backup-restore, durable Clover order/payment, signed webhook/replay, refund, exactly-once print/recovery, pre-existing delivered SMTP trace.
6. Drive admin-disabled, no sync possible until Workspace re-enables it.
## PPP P0 — post-merge deployment gate — 14 December 2026, 08:07 HNE
1. Main merge e3681d5881a2e3fa691f45988eda38ff341c79b9 and main CI 49291586664 SUCCESS 2/2. 2. Production still serves ae555f on apex/www; mobile 174 rows includes Noël orderable $434.88; exact probe 49291803262 release checks 0/4; browser 12/48. 3. Eight Coolify fallback runs on e368 are skipped; the workflow requires PPPMTL_DEPLOY_VIA_ACTIONS=true and deploy webhook/API token secrets. Obtain the authorized native Coolify resource mapping, events/logs, image SHA/digest and rollback snapshot. Do not enable duplicate deployment. 4. After one deployment, rerun exact health SHA, 173/173 catalog, and hydrated browser 48/48. 5. Production proofs remain 0/6: PostgreSQL/RLS/backup-restore, durable Clover, signed webhook/replay, refund, exactly-once print/recovery, existing delivered SMTP trace. 6. Google Drive remains admin-disabled.
## PPP — P0 post-merge LIVE recovery — 14 décembre 2026, 08 h 03 HNE
1. Read exact post-merge main CI [49291586664] and native build [49291586617]. DB job main has succeeded; quality/native steps continue.
2. Read enhanced post-merge live audit [49291803262]: compare live /healthz commit to dynamically resolved main `e3681d5881a2e3fa691f45988eda38ff341c79b9`, verify stale IDs absent in mobile catalog, capture DNS/TLS/robots/sitemap. Both hosts were still `ae555f...` at 13:00 UTC post-merge.
3. If runtime remains stale, establish Coolify native app/connection/deploy event/active image+digest and rollback via the authorized Coolify route; no Coolify plugin or native browser context exists in this chat, fallback skipped. Do not use alternate host or expose secrets.
4. After release, rerun anonymous hydrated browser on both hosts: 48/48, stale-item dialogs exit-only, 7UP positive control, location switch/cart checkout stays fail-closed.
5. Run catalogue/mobile/Clover parity 173/173, no Noël stale ID, no Add for unavailable items. Do not call live when catalog mismatch remains.
6. Six business proofs remain 0/6: prod DB/RLS/backup+restore, durable Clover, signed webhook/replay, refund proof, exactly-once print/recovery, existing delivered SMTP trace.
7. Google Drive is disabled by Workspace policy; no mirror write possible until admin enables it.
## PPP — P0 post-merge verification — 14 décembre 2026, 07 h 58 HNE
1. Read exact main CI [49291586664] and native job [49291586617]; do not use pre-merge CI as main proof.
2. Read transport probe #98 [49291803262] and latest live hydrated run; confirm /healthz exact SHA `e3681d5881a2e3fa691f45988eda38ff341c79b9` on apex + www; verify DNS/TLS, redirects, robots/sitemap.
3. Confirm mobile catalog has no Clean Water/Cheesecake/Noël stale IDs; Clover/mobile parity and all stale hydrated dialog controls pass; 7UP positive control remains Add-capable.
4. If production SHA remains old, obtain operator Coolify snapshot/logs/mapping/readiness/rollback through the authorized native session; fallback 49291452327 and 49291306168 SKIPPED. Do not expose secrets or enable two deploy triggers.
5. Complete six production proofs (DB/RLS/backup+restore, durable Clover, signed webhook/replay, refund proof, exactly-once print/recovery, pre-existing delivered SMTP trace). Current status 0/6.
6. Workspace admin must restore Google Drive connector before read/write/read-back; current status admin-disabled.
## PPP P0 — suite du contrôle LIVE, 14 décembre 2026, 07 h 52 HNE
1. Terminer la CI exacte #96 HEAD `a0e4e3f741692fb39efe1d66f2605ed359e37159` (49290239482) et recette intégrée exact HEAD (49290239504); ne pas réutiliser les résultats verts d'un HEAD antérieur pour la nouvelle copie SEO.
2. Utiliser la route Coolify réellement autorisée et disponible; fallback 49277148669 est SKIPPED, aucun snapshot/rollback natif fourni. N'exposer aucun secret et ne pas activer deux déclencheurs de déploiement.
3. Après toute publication, exiger SHA exact de main sur `pppmtl.com` et `www.pppmtl.com`, /healthz status ok, catalogue Clover/mobile 173/173 sans Noël mobile-only, deep links stale exit-only / zéro CTA Add; relancer les probes GET/HEAD uniquement.
4. Obtenir les 6 preuves d'exploitation de prod : PostgreSQL/RLS/backup-restore; commande et paiement Clover durables; webhook signé/replay; refund autorisé ou preuve sandbox; worker/outbox + impression exactly-once/recovery; preuve SMTP préexistante et expurgée (aucun envoi).
5. Revalidation DNS/TLS/robots/sitemap depuis un réseau externe fonctionnel; curl local de cette session n'a pas résolu les domaines et ne permet aucune conclusion sur DNS public.
6. Google Drive : réactivation Workspace admin nécessaire avant sync/read-back; actuel `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`.
## PPP — file d'actions cycle 20 — 14 décembre 2026, 06:34 HNE
- [x] PR #96 exact a823751 CI 2/2, 47 files/355 tests pass, Node mobile logic tests pass; native store addLine fail-closed.
- [x] Native workflow npm ci/typecheck/unit tests success; iOS/Android bundle in progress.
- [x] Public mobile catalog: 174 items, Noël orderable=true $434.88, checkout.onlineOrdering=true; health 2/2, runtime ae555f != main.
- [x] Browser public 12/48; 36 stale links expose old UI; mutation=0.
- [ ] Exact-head integrated browser and native bundle completion.
- [ ] Matt decision for controlled merge/deploy; P0/Coolify gates; GitHub main protection.
- [ ] Production 0/6.
No merge/deploy, order/payment/refund, email, purchase, reset, logout, secret, DNS or merchant write.
## PPP — file d'actions cycle 19 — 14 décembre 2026, 06:27 HNE
- [x] GET public /api/mobile/v1/catalog apex/www: 174 items, Noël orderable=true $434.88, checkout.onlineOrdering=true; clean-water/cheesecake absents.
- [x] /healthz 2/2, same served SHA ae555f... != main 97c65d2.
- [x] Browser 12/48, 7up 12/12, 36 stale deep links expose old UI; mutation=0.
- [x] PR #96 exact f23251a CI 2/2, 355 tests pass/34 skipped, QA 72/72, mobile catalog/check/place tests pass.
- [x] PR #98 7cf4f7d CI 2/2; mobile catalogue LIVE test fails 0/2 as Noël remains orderable.
- [ ] Matt decision for controlled merge/deploy; P0/Coolify read-only gates; GitHub main protection.
- [ ] Production 0/6.
No merge/deploy, order/payment/refund, email, purchase, reset, logout, secret, DNS or merchant write.
## PPP — file d'actions cycle 18 — 14 décembre 2026, 06:26 HNE
- [x] PR #96 exact HEAD f23251a CI 2/2, 355 pass/34 skipped, browser QA 72/72, 108 labels/0 gaps; mobile catalogue and mobile check/place tests pass.
- [x] Runtime /healthz 2/2: apex/www ae555f102112fd0a69e0fa07660c889e158552e5 != main 97c65d2; public browser 12/48, stale links still expose controls.
- [x] PR #98 GET-only mobile catalogue endpoint check added; runs 49275361214 + 49275360928 queued.
- [ ] Read exact public mobile catalog results for apex/www and new 48-case browser run.
- [ ] Matt approval for controlled merge/deploy; Clover Checkout NDG config; operator Coolify read-only; GitHub main protection.
- [ ] Production 0/6.
No merge/deploy, order/payment/refund, email, purchase, reset, logout, secret, DNS or merchant write.
## PPP — file d'actions cycle 17 — 14 décembre 2026, 06:23 HNE
- [x] Runtime /healthz 2/2 : apex/www = ae555f102112fd0a69e0fa07660c889e158552e5; main = 97c65d2.
- [x] Public browser 49272684527 : 12/48; 7up 12/12; 36 stale links expose UI; Clean Water Add $0.42, Cheesecake options/Add $8.25, Noël Add $434.88; mutation=0.
- [x] PR #96 candidate 795a871 CI 2/2, 353 pass/34 skipped, browser 72/72; new HEAD f23251a adds mobile check/place + mobile catalogue tests, CI pending.
- [x] PR #98 CI 2/2; public live browser 12/48 with runtime SHA.
- [ ] Read exact-head CI/QA for PR #96 f23251a.
- [ ] Matt decision for controlled merge/deploy; Clover Checkout NDG config; operator Coolify read-only; GitHub branch protection.
- [ ] Production 0/6.
No merge/deploy, order/payment/refund, email, purchase, reset, logout, secret, DNS or merchant write.
## PPP — file d'actions cycle 16 — 14 décembre 2026, 06:16 HNE
- [x] Runtime /healthz exact : apex/www = ae555f102112fd0a69e0fa07660c889e158552e5; main = 97c65d2e821c1a2b92012da0aa7b48d7afa78c63.
- [x] Public browser 49272684527 : 12/48; 7up 12/12; 36 stale links expose UI; Clean Water 17 buttons/Add $0.42, Cheesecake 25 buttons/options/Add cross-sells $8.25, Noël 17 buttons/Add $434.88; mutation=0.
- [x] PR #96 795a871 CI 2/2, 353 pass/34 skipped; QA 72/72; actual data/cart/UI/server tests.
- [x] PR #98 d1cc93 CI 2/2; public live test 12/48 with health 2/2.
- [x] PR #97 docs CI 49273026770 SUCCESS 2/2.
- [ ] Matt decision on controlled merge/release; operator Coolify read-only proof; GitHub main protection.
- [ ] Production 0/6.
No merge/deploy, order/payment/refund, email, purchase, reset, logout, secret, DNS or merchant write.
## PPP — file d'actions cycle 15 — 14 décembre 2026, 06:12 HNE
- [x] Preuve LIVE navigateur 49264346536 : 12/48; 36 stale items présentent encore l'ancien ItemSheet; Clean Water/Add 0,42 $, Noël/Add 434,88 $, Cheesecake options/Add cross-sells 8,25 $; 7up 12/12; mutation=0.
- [x] Analyse data/cart/server : main snapshot Clean Water et Cheesecake false, Noël true; ItemSheet main sans garde; cart/server refusent les deux premiers, Noël passe le garde main.
- [x] PR #96 HEAD 795a871 CI 49272340673 SUCCESS 2/2, 353 pass / 34 skipped; tests actual getItem→cart→UI→server ajoutés; QA exact HEAD 49272340700 en cours, QA précédent 72/72.
- [x] PR #98 HEAD d1cc93 : ajout fast-fail et GET /healthz apex/www; CI 49272684474 et live browser 49272684527 queued.
- [ ] Lire les SHA /healthz et finir la recette publique sur HEAD courant.
- [ ] Décision Matt sur fusion/publication contrôlée; opérateur Coolify read-only; admin GitHub protection main.
- [ ] Production 0/6.
Aucun merge/deploy, commande/paiement/refund, email, achat, reset, logout, secret, DNS ou écriture marchande.
## PPP — actions après cycle 13 — 14 décembre 2026
- [ ] **Matt / owner — release :** autoriser explicitement le SHA exact de publication et le plan rollback, séparément.
- [ ] **Matt / owner — Noël :** masquer l'offre mobile jusqu'à mapping Clover vendable, ou approuver item/catégorie/prix/modificateurs exacts; catalogue live reste 173/174.
- [ ] **Matt / owner — faits commerciaux :** confirmer claims SEO franchise, adresses, prix, heures, canaux et IDs des succursales (NDG H3X/H4B Uber, Big Matt 10/12 $, DoorDash SL).
- [ ] **Coolify operator :** snapshot horodaté/expurgé/read-only de r13hz1mmbi4eeoc6ssxbvxnv (revision/image digest/container/readiness/events/rollback) et preuves historiques PostgreSQL/RLS/backup-restore/Clover/webhook/refund/print/SMTP.
- [ ] **GitHub admin :** protéger main et required checks (protected=false, rulesets []).
- [ ] **PR #96 :** conserver DRAFT/UNMERGED jusqu'à autorisation; CI 49271121612 SUCCESS 2/2, browser acceptance 49271121639 72/72 local-only. Ne pas présenter comme production.
- [ ] **PR #98 :** conserver le diagnostic live 36/48 FAILED comme preuve; ne pas modifier les attentes. Attendre le déploiement autorisé du garde ItemSheet puis refaire la QA publique.
- [ ] **PR #85 Loi 25 :** faire approuver FR/EN/ES et la promesse de suppression 30 jours; revue juridique; synchroniser la branche (8 ahead/41 behind) à main avant fusion, avec résolution contrôlée du chevauchement WORKLOG/AGENT_HANDOFF.
- [ ] **PR #97 :** cycle 13 ajouté sur la branche documentaire existante; garder DRAFT/UNMERGED.
- [ ] **Drive :** les journaux PPP et global sont accessibles après le 429 transitoire; append-only et read-back requis.
- [ ] **Production gates 0/6 :** PostgreSQL/RLS/backup-restore; Clover durable; webhook signé/idempotent; refund autorisé historique; print exactly-once/recovery; SMTP accepted→delivered.
## PPP — file d'actions cycle 12 — 14 décembre 2026, 05:25 HNE
- [x] PR #96 exact-head CI 49263711642 SUCCESS 2/2; 46 test files / 352 tests pass (4/34 skipped); browser QA 72/72, 108 labels / 0 gaps, local only.
- [x] PR #98 live browser initial run 49262138072 = 12/48; 7up passes 12/12; 36 stale item dialogs missing expected unavailable text; mutation=0; Add presence not yet counted.
- [x] PR #98 diagnostic update da15f4 logs actual dialog/buttons/Add/fields and blocks credentials; new live run 49264346536 + CI 49264346550 in progress.
- [x] P0 attempt46 10/10 GET200 but SHA != main; catalogue attempt6 173/174, Noël mobile-only.
- [x] PR #97 docs CI 49263951933 SUCCESS 2/2.
- [ ] Await diagnostic browser result and decide whether the live dialog still exposes Add.
- [ ] Owner/operator approvals and production proof gates remain 0/6.
No merge/deploy, order/payment/refund, email, purchase, reset, secret, DNS, logout or merchant write.
## PPP — file d'actions cycle 11 — 14 décembre 2026, 05:20 HNE
- [x] PR #96 : assertions snapshot non vendable pour Noël et trois deep links historiques; nouveau HEAD bb7269f; CI/QA exact-head en cours.
- [x] PR #98 : preuve navigateur LIVE hydratée 48 cas, GET/HEAD only, aucune commande; qualité et PostgreSQL CI success, browser run(s) en cours.
- [x] P0 attempt46 : 10/10 GET200, SHA runtime != main.
- [x] Catalogue attempt6 : 16/16 GET200, 173/174, Noël mobile-only.
- [ ] Résultat final exact des jobs live browser PR #98.
- [ ] Décisions propriétaire (Noël, SEO, faits succursales, SHA/rollback), dossier Coolify read-only, protection main.
- [ ] Production 0/6.
Aucun merge/deploy, commande/paiement/refund, email, achat, reset, secret, DNS, logout ou écriture marchande.
## PPP — file d'actions cycle 9 — résultat final — 14 décembre 2026, 04:59:40 HNE
- [x] PR #96 SEO metadata structure checks added; exact CI 49259533098 SUCCESS 2/2.
- [x] Browser QA exact-head 49259533019 SUCCESS 72/72; 108 hero labels / 0 gaps; desktop/mobile EN/FR/ES; loopback-only; mutation=0.
- [x] P0 attempt46 10/10 GET200; runtime SHA mismatch only (two hosts serve ae555f, expected main 97c65d2).
- [x] Catalogue attempt6 16/16 GET200; fixture tests 10/10; 173/174; Noël mobile-only.
- [x] Runtime→main compare 20 commits / 7 docs-only files; no application source delta.
- [ ] Matt / owner: Noël mapping decision, franchise SEO claims approval, store facts, exact release SHA + rollback authorization.
- [ ] Coolify operator: redacted read-only active release/rollback + existing DB/RLS/backup/restore/outbox/webhook/print/SMTP proof.
- [ ] GitHub admin: protect main and required checks.
- [ ] Production 0/6 remains open.
No merge, deploy, restart, order, payment, refund, email, purchase, reset, secret, DNS, logout or merchant write.
## PPP — file d'actions cycle 9 — 14 décembre 2026, 04:56–04:57 HNE
- [x] PR #96 : meta description / OG / canonical / og:url structure added to the six franchise browser cases; commit 40bfd5d; CI 49259533098 SUCCESS 2/2; browser QA 49259533019 pending at checkpoint.
- [x] P0 attempt46 : 10/10 GET200 apex/www; both serve ae555f, not main 97c65d2; two SHA-only errors; no deploy.
- [x] Catalogue attempt6 : 16/16 GET200; 10 offline fixture tests pass; 173/174; service-traiteur-noel absent Clover vendable but present mobile on both hosts.
- [x] Compare runtime→main : 20 commits, 7 doc-only files, no app/source diff; strict exact SHA gate still fails.
- [ ] Await exact-head browser QA #96 49259533019, record result.
- [ ] Matt: Noël mapping, franchise SEO claims, branch facts, release SHA + rollback authorization.
- [ ] Coolify operator: redacted read-only active release/rollback and existing DB/RLS/backup/restore/outbox/webhook/print/SMTP evidence.
- [ ] GitHub admin: protect main and required checks.
- [ ] Production evidence remains 0/6.
No merge, deploy, restart, email, purchase, order, payment, refund, print, reset, secret, DNS, logout or merchant write.
## PPP — actions après cycle 8 — 14 décembre 2026
- [ ] **Matt / owner — Noël catalogue:** décider de masquer service-traiteur-noel du mobile jusqu'à un mapping Clover vendable, ou approuver item/catégorie/prix/modificateurs exacts. Sonde attempt5 confirme live_offer=false et mobile_offer=true sur apex/www; parité 173/174.
- [ ] **Matt / owner — franchise SEO:** approuver/rejeter « loyal customer base » et « digital-first ordering ecosystem » avant toute modification ou assertion SSR/meta/OG.
- [ ] **Matt / owner — identité des succursales:** confirmer NDG H3X 2B6 vs Uber H4B 2V5, Big Matt 10 $ site vs 12 $ Uber, heures/canaux/store IDs et l'ID DoorDash 33598081 de Saint-Léonard. Aucun test de commande ou adresse client.
- [ ] **Matt / owner — release:** autoriser explicitement le SHA de publication et le plan de rollback séparément de la revue du code.
- [ ] **Coolify operator:** snapshot expurgé strictement read-only pour r13hz1mmbi4eeoc6ssxbvxnv (revision/image digest/container/readiness/events/rollback), plus preuves historiques DB migration/RLS/ppp_app, backup/restore, outbox/worker, webhook, printer ACK/recovery et SMTP.
- [ ] **Production 0/6:** PostgreSQL/RLS/backup-restore; Clover order/payment durable; webhook signé/idempotent/anti-rejeu; refund autorisé historique; print exactly-once/recovery; SMTP accepted→delivered.
- [ ] **GitHub admin:** protéger main et required checks; branch API protected=false, rulesets [], détails branch-protection 403.
- [ ] **Candidate #96:** revue formelle exacte du HEAD 9b93a2a; CI 2/2 + navigateur 72/72 local-only ne valent pas preuve production; P0 candidat SKIPPED.
- [ ] **Docs PR #97:** conserver DRAFT/UNMERGED; cycle 8 ajouté sur la branche existante seulement; vérifier la CI exacte du nouveau HEAD et garder le P0 docs SKIPPED comme attendu.
- [ ] **Drive:** append-only dans le journal PPP et le journal global; ne pas modifier la fiche maître historique ni Catalogue v3 historique.
## PPP — actions après cycle 7 — 14 décembre 2026
- [ ] **Matt / owner — Noël catalogue:** decide hide service-traiteur-noel from mobile until sellable Clover mapping exists, or approve exact item/category/price/modifiers. Public page still shows $434.88 Add; structured parity last measured 173/174.
- [ ] **Matt / owner — franchise SEO:** approve/reject “loyal customer base” and “digital-first ordering ecosystem”; only then add SSR/meta/OG assertions.
- [ ] **Matt / owner — store identity:** confirm NDG official postal code (site H3X 2B6 vs Uber H4B 2V5), hours, price/channel IDs; confirm whether SL DoorDash ID 33598081 is still valid and whether it should be listed. Current SL location page shows Uber link only and “Online ordering unavailable here”; linked Uber listing says delivery unavailable and shows Pickup selector. No address or order test.
- [ ] **Matt / owner — release:** approve exact main SHA and rollback plan separately from code review/merge.
- [ ] **Coolify operator:** redacted read-only snapshot for resource r13hz1mmbi4eeoc6ssxbvxnv: active revision/image digest/container, readiness, events/logs, rollback; DB migration ledger/RLS/ppp_app; backup and prior isolated restore proof; outbox/worker; webhook status/signature without secret; printer ACK/recovery; historical SMTP delivery logs.
- [ ] **Production 0/6:** PostgreSQL/RLS/backup-restore; durable Clover order/payment; signed/idempotent/anti-replay webhook; authorized historical refund; exactly-once kitchen print/recovery; SMTP accepted→delivered evidence.
- [ ] **GitHub admin:** protect main and require checks; branch API reports protected=false, rulesets [], detailed protection API 403.
- [ ] **Candidate #96:** review exact SHA 9b93a2a; CI 2/2 + local QA 72/72 are not production proof; candidate P0 skipped; owner review remains absent.
- [ ] **Docs PR #97:** keep DRAFT/UNMERGED; current head 94f7cca; CI 49247835041 SUCCESS 2/2; P0 docs skipped.
- [ ] **Drive:** append-only updates completed in PPP continuation journal and global live journal; leave stale master fiche and catalogue master unchanged until owner approves refresh.
Maintain **HOLD / NO-GO**. No merge, deployment, transaction, merchant write, email, purchase, reset, logout or disconnect.
## PPP — file d'actions / cycle 6 — 14 décembre 2026, 03:32–03:42 HNE
- [x] Sonde P0 anonyme tentative 43 [run 48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200/attempts/43), job 151499699185 : 10/10 GET200 sur apex/www; les deux servent `ae555f102112fd0a69e0fa07660c889e158552e5` au lieu de main `97c65d2...`; deux échecs SHA seulement, aucun déploiement.
- [x] Relecture publique [menu](https://pppmtl.com/menu) : 17 catégories / 174 produits; `service traiteur NOEL` 434,88 $ encore visible avec CTA Add.
- [x] Relecture publique [Saint-Léonard](https://pppmtl.com/locations/saint-leonard) : ouvert 11 h–23 h, Uber Eats lié, commande directe en ligne indisponible.
- [x] Vérifier PR #96 et PR #97 : les deux restent Draft / unmerged; PR #96 CI + QA locale 72/72, PR #97 docs CI 49244988605 SUCCESS 2/2 et P0 docs 49244988645 SKIPPED.
- [ ] **Matt / owner — catalogue :** décider de masquer `service-traiteur-noel` du mobile ou approuver mapping Clover vendable exact; aucun changement avant décision.
- [ ] **Matt / owner — SEO :** approuver/rejeter « loyal customer base » et « digital-first ordering ecosystem »; test SSR/meta/OG après décision.
- [ ] **Matt / owner — release :** confirmer prix/photos/heures/canaux/store IDs et autoriser explicitement SHA + rollback.
- [ ] **Opérateur Coolify :** snapshot read-only expurgé resource `r13hz1mmbi4eeoc6ssxbvxnv`, image/digest/container/readiness/events/rollback et preuves DB/RLS/backup/restore/outbox/webhook/print/SMTP préexistantes.
- [ ] **Production 0/6 :** DB/RLS/backup-restore; Clover durable; webhook HMAC/idempotence; refund historique autorisé; impression exactly-once/recovery; SMTP accepted→delivered existant.
- [ ] **GitHub admin :** protéger `main` et required checks; aucun changement effectué.
- [x] **Drive journal :** document PPP et fiche maître lus avec succès dans cette session; journal à compléter en append-only puis read-back.
Garder **HOLD / NON FINALISÉ**. Aucun merge, deploy, order, payment, refund, email, purchase, reset, secret, DNS ou merchant write.
## PPP — file d'actions, état cycle 2 — 14 décembre 2026, 03:25 HNE
- [x] Vérifier main exact `97c65d2e821c1a2b92012da0aa7b48d7afa78c63` + CI 49232512427: SUCCESS 2/2.
- [x] Lire les logs exact-head PR #96: CI 49233774173 SUCCESS 2/2; QA locale 49233774239 SUCCESS 72/72 / 108 labels / 0 gaps / mutation=0.
- [x] Lire le probe catalogue public 49210563517 attempt4: 195 Clover / 173 attendus / 174 mobile; Noël mobile-only; 173/174 sur les deux hôtes.
- [x] Publier et relire note/canonical handoff/queue pour cycle 2; PR documentaire #97 exact HEAD `82a815e`, CI 49243562734 SUCCESS 2/2; P0 docs SKIPPED.
- [ ] **Owner:** décider retrait temporaire de `service-traiteur-noel` mobile ou mapping Clover vendable exact (catégorie, prix, modificateurs). Ne pas changer sans approbation.
- [ ] **Owner:** valider/rejeter les promesses SEO franchise signalées au commentaire #96/7691295056; ajouter assertion SSR meta + OG après décision. Aucun texte marketing sans approbation.
- [ ] **Matt/owner:** fournir confirmation heures, prix, photos, canaux, store IDs et autoriser explicitement un SHA release/rollback avant toute fusion/publication.
- [ ] **Coolify operator:** fournir un snapshot read-only expurgé de la ressource `r13hz1mmbi4eeoc6ssxbvxnv` (revision/image/digest/container/readiness/events/rollback et preuves DB/RLS/backup/outbox/webhook/printer/SMTP). Aucun accès opérateur ou artefact livré dans cette passe.
- [ ] **Production readiness: 0/6:** PostgreSQL/RLS/backup-restore; Clover durable/Hosted Checkout; webhook signé HMAC/replay; refund autorisé historique; impression exactly-once/recovery; preuve SMTP accepted→delivered existante. Seulement des preuves préexistantes anonymisées/read-only sont recevables.
- [ ] **Workspace admin:** Google Drive actuel `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; activer le connecteur puis copier/relire les notes. Aucune sync effectuée.
- [ ] **GitHub admin:** GET branch protection renvoie 403 `Resource not accessible by integration`; les notes disent main non protégée mais état protection impossible à relire via intégration. Mettre main + required checks sous protection.
- [ ] **Release gate:** P0 main attempt42 10/10 GET200 mais runtime `ae555f...` != main `97c65d2...`; fallback 49234797226 SKIPPED; pas de snapshot Coolify. Aucun déploiement sans autorisation et SHA/rollback prouvés.
- [ ] **Guardrails:** aucun merge, deploy, production write, email, achat, commande, paiement, refund, print, reset, secret, DNS, merchant action ou PII.
## PPP — actions après fleet pass 14 décembre 2026
- [ ] **Owner — PR #96 review:** review exact SHA 9b93a2a91e051cff6f44335ff7c929648665abeb; reconcile PR REST 29-file diff vs current-main compare 23 paths (six doc-only paths); no merge until explicit authorization.
- [ ] **P0 candidate preview:** existing production P0 checks current main only. Owner/operator to supply approved non-production preview hostname for exact-SHA candidate GET-only proof; do not retarget production script to candidate SHA.
- [ ] **P0 production release:** latest attempt42 10/10 GET200 but serves ae555f vs expected 97c65d2; no deployment. Need exact runtime SHA and redacted Coolify active revision/image/container/rollback snapshot after separate approval.
- [ ] **Catalogue arbitration:** 173/174 public parity; service-traiteur-noel mobile-only. Owner chooses remove until Clover mapping exists or approve exact Clover sellable item/category/price/modifiers.
- [ ] **Franchise SEO:** owner approve/reject “loyal customer base” and “digital-first ordering ecosystem”; add SSR meta/OG assertions; no rewrite before approval.
- [ ] **Commercial confirmations:** per-location hours, online order modes, delivery store IDs, prices and approved menu/combos.
- [ ] **Production gates 0/6:** PostgreSQL/RLS/backup-restore; durable Clover order/payment; signed/idempotent webhook; historical authorized refund; kitchen exactly-once/recovery; SMTP delivered receipt. Evidence list in PPP continuation note.
- [ ] **GitHub admin:** verify/protect main and required checks (protected=false; rulesets []; detailed protection API 403).
- [ ] **Competitor actions:** NDG review-volume/late-night differentiation; Saint-Léonard direct-order gap; transparent bundles; no changes until owner approves.
- [ ] **Drive:** current document accessible in this session; stale disabled status corrected in this note.
- [ ] **Guardrail:** no merge, deploy, production write, email, external message, purchase, reset, disconnect, merchant operation, or inntime.ca touch.
## PPP Pizzeria — queue 14 décembre 2026, 02 h 24 HNE
- [x] PR #96 synchronisée sans rebase destructif à main `97c65d2`, exact HEAD `9b93a2a91e051cff6f44335ff7c929648665abeb`; compare 6 ahead / 0 behind, mergeable=true, Draft/unmerged.
- [x] CI exacte #96 [49233774173](https://github.com/takatakca/pppmtl/actions/runs/49233774173) SUCCESS 2/2 (46 test files PASS / 4 skip; 351 tests PASS / 34 skip; PostgreSQL CI éphémère 34 PASS).
- [x] QA navigateur exacte #96 [49233774239](https://github.com/takatakca/pppmtl/actions/runs/49233774239) SUCCESS 72/72, 108 hero labels / 0 gaps, locales EN/FR/ES desktop/mobile, 6 checkout mutation=0.
- [x] Revue candidate: commentaire #96/7691295056 demande validation propriétaire/SSR test sur méta-description SEO restante.
- [ ] Matt/owner : approuver formulation SEO franchise; confirmer Poutine 7,56/9,00 $, cheesecake entier 60/66,58 $, quatre photos, heures et IDs/canaux. Revue et autorisation explicite du SHA release avant toute fusion/publication.
- [ ] Obtenir une nouvelle preuve P0 LIVE après toute publication autorisée; actuelle attempt41 10/10 GET200, mais runtime ae555f ≠ main 97c65d2.
- [ ] Résoudre le désaccord catalogue public : Clover 195 / expected 173, mobile 174; `service-traiteur-noel` absent Clover vendable mais encore mobile sur les deux hôtes; parité 173/174. Correction testée en candidat, pas LIVE.
- [ ] Opérateur Coolify : pack read-only expurgé (revision/image/digest/conteneur/readiness/events/rollback, DB migrations/RLS/role, backup restore, outbox/worker, webhook, printer, SMTP) resource r13hz1mmbi4eeoc6ssxbvxnv.
- [ ] Production 0/6 : preuve préexistante PostgreSQL/RLS/backup-restore; Clover durable; HMAC/replay; refund autorisé; impression exactly-once/recovery; reçu SMTP delivered.
- [ ] Workspace admin: Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; réactiver, puis copier et relire les notes.
- [ ] GitHub admin: main protected=false; activer règles/checks requis.
Détail : [note de reprise](agent-notes/2026-12-14-ppp-continuation-0205.md). Aucun merge, deploy, restart, reset, email, achat, commande, paiement, refund ou action marchande.

<!-- notes PR #89 (union append-only, résolution conflit 2026-12-16) -->
## PPP — actions prioritaires après contrôle 21 h 05 HNE
- [x] Relire les notes GitHub/Drive et reprendre le checkpoint existant, sans reset.
- [x] Vérifier main `7cc84e276b8323e09517a9ecbb91cae1c931620d` et CI exacte [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) SUCCESS 2/2.
- [x] Relire PR #88, son diff, son CI [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) SUCCESS 2/2 et sa divergence main (7 ahead/1 behind; main-only = quatre documents).
- [x] Rejouer la sonde GET-only [48892512200 attempt36/job151342048174](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151342048174) : 10/10 GET 200, SHA ae555f10 sur les deux hôtes, SHA attendu main 7cc84e27; deux échecs SHA seulement.
- [x] Mettre à jour et relire le journal technique Drive; analyser Pizza Pizza.
- [ ] **Matt / propriétaire** : autoriser explicitement le périmètre PR #88, la fusion, la publication Coolify et les conditions de retour arrière. Aucun merge/deploy avant cet accord.
- [ ] **Opérateur Coolify** : snapshot strictement read-only/expurgé pour `r13hz1mmbi4eeoc6ssxbvxnv` : SHA/image/conteneur/readiness/events/logs, migrations/RLS, backup+restore, worker/outbox, webhook sans secret, imprimante, SMTP.
- [ ] **Après autorisation seulement** : intégrer #88 seule; vérifier l'arbre testé, CI 2/2 sur le nouveau main, déploiement natif terminé au SHA exact, deux domaines et 10/10 GET; revalider flux Clover/mobile et liens profonds FR/EN/ES.
- [ ] Refaire la lecture directe `/api/public/clover-menu` et `/api/mobile/v1/catalog` (les endpoints n'ont pas pu être lus dans cette passe).
- [ ] Fermer séparément les six preuves métier de production; aucun email ne peut être envoyé dans ce mandat, seulement consulter des traces existantes expurgées ou sink non délivrant.
## PPP — tâches P0 ouvertes au 2026-12-13 20:17 HNE
- [x] Relire notes GitHub (AGENTS/WORKLOG/AGENT_HANDOFF/PROJECT_STATUS/TASK_QUEUE/DEPLOYMENT/DECISIONS + issue #37) et notes Drive (fiche maître + journal technique).
- [x] Vérifier main 7cc84e27 et CI 49164287741 SUCCESS 2/2.
- [x] Rejouer la sonde anonyme GET-only : 10/10 HTTP 200; consigner que les deux seuls échecs sont le SHA servi ae555f10 différent du main 7cc84e27.
- [x] Revoir PR #88 : DRAFT, CI 2/2, fix des liens périmés et disponibilité Noël; non publiée.
- [x] Analyser Pizza Pizza et enregistrer les pistes de différenciation.
- [ ] Matt : revue/autorisation explicite de PR #88 et de la séquence de fusion/publication/retour arrière.
- [ ] Opérateur Coolify : snapshot read-only expurgé pour r13hz1mmbi4eeoc6ssxbvxnv : image/SHA/container/readiness/Deployment/Events/Logs, migrations/RLS, backup+restore, worker/outbox, statut webhook sans secret, imprimante, preuve SMTP.
- [ ] Après approbation + snapshot : intégrer PR #88 seule; vérifier CI exacte 2/2, arbre testé, déploiement natif terminé au SHA complet; ne pas activer un fallback concurrent.
- [ ] Après publication : deux domaines, 10/10 GET, SHA exact identique; vérifier /menu et /api/public/clover-menu et /api/mobile/v1/catalog, 173/173 conformes si le flux n'a pas changé; tester les deep links clean-water, cheesecake-chocolat-chips, service-traiteur-noel en FR/EN/ES sans ajout/commande; vérifier 7UP disponible sans commander.
- [ ] Fermer les 6 preuves métier : PostgreSQL/RLS/backup-restore; Clover durable; webhook HMAC/idempotence; refund autorisé/rapproché; worker/outbox/print-once/recovery; SMTP livré+reçu via preuve préexistante ou sink non délivrant.
- [ ] PR #85 privacy/Loi 25 : revue propriétaire et juridique; PR #79 voice : intégration et QA micro/mobile/accessibilité si confirmée dans le périmètre.
Interdits respectés : aucun courriel, achat, commande, paiement, remboursement, mutation Clover, reset, déconnexion, secret/DNS, restart ou déploiement effectué.

<!-- notes PR #45 (union append-only, résolution conflit 2026-12-16) -->
## Po Poulet — gate de validation après notes (14 Dec 2026)
- [ ] Obtenir CI exacte du HEAD final de la branche PR #45 après les commits de notes; ne pas réutiliser #49245577481/#49234678053, qui concernent d’anciens HEAD.
- [ ] Réconcilier la PR avec main : dernier compare lu 55 ahead / 28 behind, mergeable=false; aucun merge/rebase aveugle.
## Po Poulet — angle C next queue (14 Dec 2026; NON FINALISÉ)
- [ ] Matt: maintain or explicitly change the owner scope “Saint-Léonard only”; NDG / Somerled may not be added without explicit approval.
- [ ] Matt: confirm official daily hours (site/source 11:00–23:00; ON2GO indexed crawl 09:00–23:00; earlier 11 Dec snapshot 09:00–21:00).
- [ ] Matt: identify the approved Uber storefront at 5839 (currently titled BIN MOLLE & BIN DURE, affiliation not proved) and the exact DoorDash ID for Po Poulet / Jean-Talon. Keep 34494017 live:false; 27982486 is forbidden; 32501399 belongs to Poulet Poulet, not a substitute.
- [ ] Coolify operator: provide sanitized read-only host→resource/app, image digest, release, served SHA/container per popoulet.ca and www, readiness, deployment events/logs, timestamped GET /healthz and /api/release if exposed.
- [ ] Engineering, only after owner scope decision: diagnose the public NDG /order default vs Po Poulet SL-only config; prepare a branch/preview fix and CI, no production write/deploy.
- [ ] Merchant/ops: provide redacted evidence for production tenant/store mapping and use an authorized no-charge sandbox for any future order-flow acceptance. No live order/payment/refund.
- [ ] Workspace admin: restore Google Drive; then update existing Po Poulet note and verify read-back. Current state DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false.
- [ ] Before any merge: re-reconcile PR #45 against current main; current head is 44 ahead / 28 behind, base SHA stale, mergeable=false. No blind merge or rebase.
Evidence and detail: [Po Poulet angle C note](agent-notes/2026-12-14-po-poulet-angle-c-notes-ci-queue.md).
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
## Po Poulet — P0 exact outstanding queue, 14 December 2026
- [ ] Matt / owner: confirm Po Poulet is Saint-Léonard-only; decide whether the public 6280 Somerled / NDG page is an unauthorized cross-brand listing or an approved second kitchen.
- [ ] Matt / owner: confirm whether Uber storefront “BIN MOLLE & BIN DURE (Saint-Léonard)” is the approved Po Poulet storefront. If not, provide exact approved Uber store URL/ID. Keep marketplace claims unverified until then.
- [ ] Matt / owner: confirm daily hours (Po Poulet code/site says 11 h–23 h; ON2GO 11-Dec snapshot says 9 h–21 h).
- [ ] Matt / owner: confirm exact approved DoorDash ID. Current Po Poulet source holds 34494017 live:false; 27982486 is explicitly forbidden; 32501399 is separate Poulet Poulet.
- [ ] Coolify operator: redacted, strictly read-only domain-to-native-app/resource map for popoulet.ca + www, image/digest/served SHA per host, release, health/readiness, last relevant logs/events; timestamped GET /healthz if available. No secrets/customer data; no DNS/deploy/restart.
- [ ] Workspace admin: restore Google Drive; current state DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Only then update existing Po Poulet Drive note and verify read-back.
- [ ] CI: validate the synchronized Po Poulet documentation branch HEAD with its own exact PR CI before claiming green.
- [ ] Merchant E2E: separately authorize only a genuine sandbox/no-charge test; no live order/payment in this mandate.
P0 remains open; do not publish Po Poulet direct-order or marketplace claims until the public host/store mapping is reconciled.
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
## Po Poulet — file P0, cycle 3 accès externes (14 décembre 2026, 03 h 31 HNE)
- [x] Drive re-vérifié : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun outil Drive.
- [x] Aucun connecteur Coolify découvert; aucune lecture de panneau natif.
- [x] Tentatives GET navigateur : popoulet.ca/healthz, www.popoulet.ca, www.popoulet.ca/healthz, popoulet.ca/api/release non accessibles par le lecteur; aucun status origine ni SHA.
- [x] Branch protection API refusée 403 Resource not accessible by integration; rulesets [].
- [x] Coordination foodhubca#105 impossible : 403 Commenting is disabled on issues with more than 2500 comments.
- [ ] Workspace admin : rendre Google Drive disponible, puis mettre à jour le document existant Po Poulet et faire read-back.
- [ ] Opérateur Coolify : transmettre l'export redacted / read-only hôte→app/resource, image/digest, SHA conteneur par hostname, release, readiness, events/logs et GET /healthz horodaté.
- [ ] Matt : confirmer scope Saint-Léonard vs NDG, heures 09–21 ou 11–23, compte Uber et ID DoorDash Jean-Talon. Garder tout canal non prouvé inactif.
- [ ] PR #45 : attendre la CI terminale du nouveau HEAD et conserver OPEN/DRAFT/UNMERGED jusqu'aux décisions et preuves. Aucun deploy, reset, achat, commande, paiement, email, DNS ou secret.
Maintenir P0 NON FINALISÉ.
