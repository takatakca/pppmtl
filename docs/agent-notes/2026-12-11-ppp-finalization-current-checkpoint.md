# PPP Pizzeria — checkpoint de finalisation du 11 décembre 2026

Date : 11 décembre 2026, 10 h 52 HNE (America/Toronto)
Sites : https://pppmtl.com et https://www.pppmtl.com
Décision : code applicatif LIVE confirmé; opérations de production 0/6; projet NON FINALISÉ à 100 %. GitHub uniquement; Drive indisponible.

## Main et CI
- Main HEAD : e38540d6738fc7415a52988faab1dff716a485d0.
- CI exacte main : run 48815480127 SUCCESS 2/2. Job PostgreSQL et job Nitro/TypeScript/ESLint/Vitest réussis.
- Main parent : e286613cc65871e35b99a457d80560435e9ace7a. Le diff parent→main est uniquement documentaire; aucun fichier applicatif PPP modifié dans ce dernier delta.

## Preuve LIVE GET-only
- Run 48720289924, tentative 8, job 150090490388, 2026-12-11 15:37:32–15:37:33 UTC (10:37:32–10:37:33 HNE). Workflow anonyme, GET seulement, sans cookies, POST, API marchand, commande, paiement ou mutation.
- 8/8 HTTP 200 pour les deux hôtes sur /healthz, /orders, /support/order et /locations/saint-leonard.
- Les deux /healthz : status=ok, service=pppmtl, SHA exact servi e286613cc65871e35b99a457d80560435e9ace7a.
- Le SHA servi est le parent direct du main courant; le delta jusqu'à e38540d est documentaire. La version de code applicatif en production correspond donc au code applicatif de main. Ne pas dire que le SHA documentaire e38540d est textuellement servi.
- La sonde a repéré /orders valide, la route /support/order, et le HTML SSR Saint-Léonard sans les anciens IDs inactifs 33598081 ni NDG 28040070.

## /orders après hydratation
- Chromium anonyme, run 48806879435, job 150059525082 SUCCESS. Seul l'appel read-only listMyOrders était autorisé; HTTP 200, chargement retiré et état « No orders » affiché après hydratation, sans erreur JS ni appel mutatif supplémentaire.
- Cela prouve l'état vide anonyme, pas l'historique d'un client réel. Pour celui-ci, ouvrir le navigateur qui détient déjà le cookie PPP signé de reçu; ne pas créer une commande pour le test et ne pas contourner les règles par téléphone/email.

## PR #57 Express/Voice
- PR #57 ouverte, brouillon, non fusionnée. Branche port/ppp-express-voice-after-support-20261210; head fdf3ba5f65be7dca9fd70972855fb24297d3e696.
- CI exacte 48664829335 SUCCESS 2/2 : qualité/build/typecheck/lint/tests et PostgreSQL/migrations/rôle limité/isolation/paiement atomique/leases/commande durable de test.
- Compare main→head : diverged, 6 ahead / 92 behind, mergeable=false. Main a grandement avancé sur item-sheet, order route, catalogue, modifiers, commandes et checkout; main contient seulement voice-to-search simple, pas le parser voice-order.ts ni le module favoris.
- Conserver les changements uniques; ne pas fusionner cette tête obsolète et ne pas copier en bloc les routes/fichiers d'interface. Réaliser un port ciblé contre main courant, puis CI exacte + acceptation microphone physique, mobile, clavier/focus et lecteur d'écran.

## Déploiement
- Fallback GitHub→Coolify run 48815642598 : SKIPPED. Ceci n'est pas la preuve d'un échec de Coolify natif. Les logs/événements natifs Coolify ne sont pas accessibles dans cette session.
- Ne pas activer le fallback et ne pas déployer/redémarrer. La preuve GET indique déjà le code applicatif correspondant à main.

## Six preuves de production : 0/6
1. PostgreSQL production : migrations 0001–0003, RLS forcé/rôle limité et backup/restore réel non prouvés; CI utilise PostgreSQL éphémère.
2. Commande Clover durable + Hosted Checkout + paiement réel/réconciliation non prouvés; aucune commande ni transaction faite.
3. Webhook signé/HMAC + replay/idempotence durables après redémarrage non prouvés en production; la source/tests ne prouvent pas la config runtime.
4. Remboursement non prouvé; aucun remboursement lancé.
5. Worker/outbox et impression physique exactement une fois/récupération non prouvés; aucun ticket client imprimé.
6. SMTP/reçu réellement livré non prouvé; aucune infrastructure d'envoi PPP démontrée et aucun email envoyé.

## Blocages exacts / action propriétaire
- Opérateur Coolify/DB : fournir un export expurgé strictement read-only pour PPP (ressource r13hz1mmbi4eeoc6ssxbvxnv) démontrant revision/conteneur actif, readiness, logs/events, historique DB, rôle/RLS, dernier backup et test restore, outbox/worker/scheduler, webhook présence/statut, file/imprimante et SMTP. Ne jamais transmettre tokens/secrets. Aucun restart/deploy/config change demandé.
- Matt : arbitrer Poutine Steak (master 7,56 $ vs Clover 9,00 $); cheesecake entier (60,00 $ vs 66,58 $); approuver les quatre assets officiels dédiés (Pizza Tacos, Combo #5, Combo #7, Cheesecake Fraise); confirmer horaires/canaux des succursales. Ne pas modifier avant décision écrite.
- Historique client : utiliser seulement le navigateur existant qui détient déjà le cookie PPP de reçu signé.
- Admin : réactiver/rendre installable Google Drive, DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; ensuite copier dans le journal PPP et relire le contenu. Aucune synchronisation Drive n'est revendiquée.

## Sécurité / résultat
Aucun code applicatif, déploiement, redémarrage, DNS, secret, configuration marchand, commande, paiement, remboursement, impression réelle, donnée client ou email modifié/exécuté. Aucun email TERMINÉ envoyé.
Verdict : PRODUCTION CODE LIVE confirmé par filiation et preuve GET; CI verte; opérations de production 0/6; PPP NON FINALISÉ à 100 %.