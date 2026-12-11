# PPP Pizzeria — état final de relève du 11 décembre 2026, 11 h 37 HNE

## Résumé

Le code applicatif en production reste celui de main par filiation au dernier SHA health observé. Main CI est verte. PR #79 est propre et en attente de CI de son nouveau merge SHA. Les six preuves de production ne sont pas démontrées; Google Drive est administrateur-bloqué. PPP n'est pas 100 % finalisé.

## Main / CI / déploiement

- Main: `9133d6591c769a71824b2adf73ad9bcef7c75fa3`.
- CI main [48826625296](https://github.com/takatakca/pppmtl/actions/runs/48826625296) SUCCESS 2/2.
- Coolify fallback main [48826766256](https://github.com/takatakca/pppmtl/actions/runs/48826766256) SKIPPED. Coolify natif inaccessible en lecture seule; aucun restart/deploy/modification.
- Le delta applicatif du dernier SHA runner `e286613cc65871e35b99a457d80560435e9ace7a` vers les commits docs ultérieurs est documentaire uniquement. Le code applicatif LIVE correspond à main par filiation; le SHA documentaire main n'est pas affirmé comme texte exact renvoyé par health.

## PR #79 — voice parser

- OPEN / DRAFT / UNMERGED / mergeable=true. Base `9133d65`, head `ce3c681a90c5387ef51126ef8c1a96396e6e7b7a`. Compare main→head ahead 12 / behind 0, deux fichiers uniquement : `src/lib/voice-order.ts`, `src/lib/voice-order.test.ts`.
- Le head est un commit de merge non destructif : main en premier parent, historique parser précédent en second parent. PR #57 et #78 fermées sans fusion; leurs branches/commits conservés.
- CI du head actuel `48826780041` encore EN COURS à 11:37 HNE. La tête précédente `677bd0b` a passé [48826520560](https://github.com/takatakca/pppmtl/actions/runs/48826520560) SUCCESS 2/2, mais la nouvelle tête exige son résultat propre.
- Le parser est standalone; pas de connexion à /order/ItemSheet/cart. Le hook de speech reste search-only et ES utilise `en-CA`. Il reste integration UI avec confirmation ligne par ligne, locale de reconnaissance ES, micro, mobile, clavier/focus, lecteur d'écran.

## Preuve publique

- Dernier runner GET-only [48720289924 attempt 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), 10:37:32–10:37:33 HNE : 8/8 HTTP 200 sur apex + www pour health/orders/support/order/Saint-Léonard; health status ok et SHA e286613. Pas de nouvelle sonde runner; le lecteur Web ne récupère pas health.
- Crawls publics ouvrent homepage (173 items) et `/order` (17 catégories, panier vide), aucun achat/commande. `/orders` HTML SSR marque Loading; ancien Chromium anonyme read-only `48806879435` termine après hydratation sur `No orders`, pas d'historique privé d'un client. Saint-Léonard indique `Online ordering unavailable here`.

## Production 0/6

1. PostgreSQL production / migrations / RLS / rôle limité / backup et restore non démontrés.
2. Commande Clover durable et paiement/réconciliation réels non démontrés.
3. Webhook signé/HMAC, rejeu, idempotence durable en production non démontrés.
4. Refund non démontré et non exécuté.
5. Worker/outbox, récupération et impression physique kitchen exactement une fois non démontrés.
6. SMTP et reçu transactionnel réellement livré non démontrés.

## Propriétaires / actions précises

- Opérateur : rapport expurgé read-only sur l'application Coolify PPP `r13hz1mmbi4eeoc6ssxbvxnv` : révision/conteneur/health/logs, DB migrations 0001–0003, rôle ppp_app et RLS, backup+restore, outbox/worker/scheduler, état webhook sans secret, print queue/print-once et SMTP delivery/reçu. Aucun secret ou PII; pas de restart/deploy.
- Matt : décider Poutine Steak (7,56 $ vs 9,00 $), cheesecake entier (60,00 $ vs 66,58 $), approuver les quatre photos manquantes Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise, confirmer horaires et canaux. Aucun changement avant approval.
- Client existant : utiliser uniquement son navigateur porteur du cookie reçu PPP signé existant pour historique, sans nouvelle commande.
- Administrateur : Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Rendre le connecteur disponible, puis copier le relevé dans le journal PPP et vérifier lecture retour. Aucune sync revendiquée ici.
- Équipe technique : terminer l'intégration sûre du parser vocal et les tests microphone/mobile/accessibilité après la CI courante.

## Limites

Aucun achat/commande/paiement/remboursement, modification marchand, déploiement/restart, DNS/secret, impression réelle, donnée personnelle partagée, email. GitHub seulement; Google Drive non disponible.

**CI main verte; LIVE code par filiation; PR #79 en CI; production 0/6; NON FINALISÉ À 100 %.**

# PPP NDG — 11 décembre 2026, 11 h 38 HNE — probe 11 réconciliée

## Main / CI / PR
- Main actuel : `7e919ef6d848710a50eb8cf2a485af3c6db7151e`; le commit est documentaire. Comparaison de `78202d4b8bbce17d3124b359603eeea0d3958dea` (SHA runtime identique sur les deux hôtes à la sonde) jusqu'au main : 3 commits / 0 behind, seulement WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE et notes d'audit. Aucun fichier de code applicatif PPP modifié.
- CI exacte main [48826997414](https://github.com/takatakca/pppmtl/actions/runs/48826997414) **SUCCESS 2/2**.
- PR #79 OPEN / DRAFT / UNMERGED, head `0ada14e95010c857ae326f4ba570671ba4f8fe50`, base `7e919ef`, 13 ahead / 0 behind, seulement `src/lib/voice-order.ts` + test. CI exacte [48827100657](https://github.com/takatakca/pppmtl/actions/runs/48827100657) **SUCCESS 2/2**. Le parseur n'est pas connecté à `/order`, ItemSheet ou cart; UI de revue humaine, locale ES, essais micro réels, mobile, clavier/focus et lecteur d'écran restent requis. Ne pas merger.
- #67 et #74 fusionnées. #57 et #78 fermées sans fusion. Aucun code voix non accepté n'a été fusionné.
- Fallback Coolify pour main [48827285192](https://github.com/takatakca/pppmtl/actions/runs/48827285192) **SKIPPED**; journaux natifs Coolify inaccessibles. Aucun deploy/restart/fallback activation.

## Preuve publique — GET-only, probe 11
- [Run 48720289924, tentative 11](https://github.com/takatakca/pppmtl/actions/runs/48720289924), job `150130884025`, SUCCESS, **2026-12-11 16:37:26–16:37:28 UTC (11:37 HNE)**.
- Hôtes `pppmtl.com` et `www.pppmtl.com` : 8/8 GET HTTP 200 pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`. Les deux `/healthz` : `status=ok`, `service=pppmtl`, SHA servi identique `78202d4b8bbce17d3124b359603eeea0d3958dea`.
- Ce SHA est ancêtre du main actuel; les trois commits entre `78202d4` et `7e919ef` sont docs-only. Le code applicatif live correspond donc au code applicatif courant de main. Le booléen historique `MAIN_RELEASE_MATCHES_BOTH=False` compare à la cible codée en dur `84cb2f46` et est obsolète; `PROBE_VALID=True failures=0`.
- `/orders` garde le marqueur attendu et l'ancien avis d'ouverture est absent; `/support/order` marqueur présent; SSR Saint-Léonard sans `33598081` ni `28040070`.
- Chromium anonyme [48806879435, tentative 2](https://github.com/takatakca/pppmtl/actions/runs/48806879435), job `150124629053`, SUCCESS : sur les deux hôtes, une requête `listMyOrders` read-only HTTP 200, état vide « No orders » après hydratation, loading absent, aucune erreur JS/alerte/requête inattendue. Ceci ne prouve pas l'historique d'un client avec cookie signé; aucun nouveau reçu créé.

## Production — 0/6 / propriétaires
1. PostgreSQL production : historique migrations, RLS/rôle limité, backup et restore réel non prouvés.
2. Commande/paiement Clover persistés et réconciliation non prouvés.
3. Webhook HMAC signé et replay/idempotence durable post-redémarrage non prouvés.
4. Remboursement non prouvé et non exécuté.
5. Worker/outbox/scheduler, impression physique exactly-once et récupération non prouvés.
6. Reçu SMTP effectivement livré non prouvé.
- **Opérateur** : fournir relevé strictement lecture seule et expurgé pour Coolify resource `r13hz1mmbi4eeoc6ssxbvxnv`: révision/image/conteneur/health/logs/events; DB ledger, ppp_app, RLS; dernier backup + restore test; worker/outbox/scheduler; webhook présence seulement; file et résultat imprimante; SMTP et log de livraison. Aucun secret, PII, redémarrage ni déploiement.
- **Matt** : décider par écrit Poutine Steak master 7,56 $ vs Clover 9,00 $, cheesecake entier 60,00 $ vs 66,58 $, approuver photos Pizza Tacos / Combo #5 / Combo #7 / Cheesecake Fraise, confirmer horaires, adresses/code postal et canaux/IDs par succursale. Aucun changement sans décision.
- **Client existant** : utiliser uniquement un navigateur autorisé déjà porteur du cookie PPP de reçu signé; aucun achat/commande pour créer ce contexte.
- **Administrateur Workspace** : Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture/synchronisation revendiquée. Activer le connecteur, puis recopier cette note dans le journal PPP et la relire.
- Le détail le plus récent a aussi été enregistré à [issue #37 commentaire 7627467628](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7627467628).

Aucun achat, commande, paiement, remboursement, email, écriture marchand, changement DNS, déploiement ou redémarrage effectué. **LIVE code confirmé par GET + filiation; main CI verte; PR #79 CI verte mais Draft; preuves opérationnelles 0/6; NON FINALISÉ à 100 %.**
