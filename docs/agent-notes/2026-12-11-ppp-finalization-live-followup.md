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