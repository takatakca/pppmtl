# PPP Express/Voice — audit de continuation et préparation des preuves

Date: 10 décembre 2026. Dépôt: `takatakca/pppmtl`.

## Réconciliation de branche et CI

- Merge commit de réconciliation: `9a0cafeea3ba9872885500e94cfc4f7daba8890c`.
- Parent 1: main `eebae5d2fb6224ccebdf56e599eb1be75d49d199`. Parent 2: ancien head PR #57 `8d232a2be193f79f06bb626bb1e68e2f75b016d3`. Référence mise à jour sans force push; le compare est 4 commits ahead / 0 behind.
- CI de l'ancien head PR #57: run `48662362150`, deux tâches SUCCESS: qualité/build/typecheck/lint/tests (job `149567145801`) et PostgreSQL schema/tenant-isolation/worker/durable-orders (job `149567145318`). Main `eebae5d`: run `48662725585`, jobs `149568660773` et `149568660996`, SUCCESS.
- Le merge commit créé via Git Database API n'a pas de run exact observable. Le prochain commit créé via Contents API doit déclencher le CI du nouveau head; résultat à enregistrer dans le handoff et PR #57.
- PR #57 reste ouverte, en brouillon et mergeable. Aucun merge dans main avant revue E2E et preuves release.

## État public et runtime

- Crawl actuel de `https://pppmtl.com/`: page publique accessible; 173 articles et 17 catégories; Rewards affiche explicitement l'absence d'accumulation/traçage des points; la carte-cadeau indique que l'achat en ligne n'est pas disponible.
- `/healthz` n'a pas été récupéré par le vérificateur web sur l'apex ni `www`. Dernier GET runner documenté: run `48661033411`, job `149561689486`, 17:19:35 HNE; les deux domaines retournaient `status=ok`, `service=pppmtl`, SHA `240d64b1613a6e1d2d87203f60e2c3089c61c797`. La relève main rapporte le même SHA à 17:25 HNE et quatre WebP en 404. Cette preuve précède les merges récents; pas de SHA runtime exact pour `eebae5d`, `9a0cafee` ou le head candidat.
- Diagnostic Coolify #58: les credentials de lecture seule n'étaient pas présents dans l'environnement Actions; aucun endpoint n'a été appelé. Impossible d'en déduire l'état de Coolify. Ne pas activer le fallback ni modifier les secrets.

## Plan de staging / commandes et RLS

Cible: preview isolé, non public, construit depuis le SHA candidat; DB éphémère jetable, aucun secret Clover de production, aucun acheminement de commande vers le restaurant.

| Contrôle | Procédure à préparer/exécuter | Preuve CI disponible | Preuve production |
|---|---|---|---|
| Migrations DB | Appliquer les migrations dans l'ordre, vérifier schéma, rollback et relance idempotente | Job `149567145318` SUCCESS sur l'ancien head: migrations, rôle limité, isolation, atomic payments, worker leases, durable orders | NON VÉRIFIÉE |
| RLS / séparation | Se connecter avec rôle app non propriétaire; tester lecture/écriture intra-tenant et refus de tout ID d'un autre tenant; vérifier absence de bypass | Même job CI SUCCESS; job limité PostgreSQL | NON VÉRIFIÉE |
| Sauvegarde / restauration | Dump cohérent de la DB isolée, restaurer vers cible vierge, comparer compteurs et contraintes | Non couvert par la preuve CI précédente | NON VÉRIFIÉE |
| Clover Hosted Checkout | Utiliser uniquement sandbox; vérifier création session liée à commande persistée et retour navigateur non autoritaire | Tests unitaires/intégration CI; pas de transaction de production | NON VÉRIFIÉE |
| Webhook HMAC | Signatures valides/invalides, mauvais merchant/type/session, replay exact, clé de dédup et 503/retry | Tests source + CI; job DB SUCCESS | NON VÉRIFIÉE |
| Worker / ticket | Crash avant/après claim, bail expiré, retry, statut d'impression ambigu, pas de double impression; manuel review | Tests de lease et durable orders CI; job DB SUCCESS | Impression physique NON VÉRIFIÉE |
| SMTP / reçu | SMTP sink isolé: handshake TLS, validation du certificat, From/Return-Path et domaine, rendu FR/EN/ES, retry/idempotence, bounce et preuve de livraison | Aucun test runtime SMTP prouvé; pas de preuve d'un adaptateur SMTP opérationnel dans le dépôt | NON VÉRIFIÉE |

Aucune transaction, commande, charge, remboursement ni impression réelle n'a été effectuée.

## Plan d'acceptation navigateur et voix

1. Preview au SHA exact; ouvrir EN/FR/ES à 390 px et desktop.
2. Favourites: ajout/suppression, ID vide/dupliqué, disponibilité selon emplacement actif, persistance après rechargement, absence de promesse de synchronisation interappareils.
3. Voix: permission microphone accordée/refusée, silence, annulation, transcription corrigée, articles simples/multiples, nombres, modificateurs, négation, ambiguïté, aucun match; le panneau de révision reste visible.
4. Article: sélection vocale → ItemSheet → revue visuelle et prix → confirmation explicite; vérifier qu'aucune action vocale ne lance checkout/paiement.
5. Clavier: ordre de focus, fermeture Escape, focus restauré, annonce screen-reader/aria EN-FR-ES, aucun message d'ambiguïté masqué.
6. Cart/order: prix du catalogue source, emplacement valide, panier revalidé; ne pas soumettre à un compte merchant réel.

Résultat: source CI a passé sur `8d232a2`; E2E de navigateur réel, microphone physique et lecteur d'écran: NON EXÉCUTÉS dans cette session.

## Brouillon de consentement — à valider juridiquement, ne pas publier comme avis final

**FR — essentiels:** « Les témoins essentiels sont utilisés pour maintenir votre session, votre panier et la sécurité du service. Ils restent actifs lorsque vous utilisez le site. »

**FR — facultatifs:** « Les témoins facultatifs de mesure d’audience restent désactivés tant que vous ne les acceptez pas. Vous pouvez retirer ou modifier votre choix à tout moment. »

**FR — marketing séparé:** « Je souhaite recevoir par courriel des nouvelles et offres de PPP. Ce choix est facultatif et peut être retiré à tout moment. »

**EN — essentials:** “Essential cookies support your session, cart and service security. They remain active while you use the site.”

**EN — optional:** “Optional analytics cookies stay off unless you accept them. You can change or withdraw your choice at any time.”

**EN — separate marketing:** “I agree to receive PPP news and offers by email. This is optional and I can withdraw consent at any time.”

**ES — esenciales:** « Las cookies esenciales mantienen su sesión, su carrito y la seguridad del servicio. Permanecen activas mientras utiliza el sitio. »

**ES — opcionales:** « Las cookies opcionales de análisis permanecen desactivadas hasta que las acepte. Puede cambiar o retirar su elección en cualquier momento. »

**ES — marketing separado:** « Acepto recibir noticias y ofertas de PPP por correo electrónico. Es opcional y puedo retirar mi consentimiento en cualquier momento. »

Implementation gates before publication: no preselected optional boxes; separate analytics and marketing from essentials; log policy version, timestamp, choice and locale; provide withdrawal as easily as acceptance; prove persistence and enforce suppression after withdrawal; explain processors/retention/contact/rights; owner/legal approval of the final notices. Prior audit says marketing consent persistence is not confirmed, so these are drafts only, not evidence of compliance.

## Blocages owner / fournisseur restants

- SHA production actuel et accès Coolify lecture seule; migration/backup/restore réelle.
- Clover production merchant/webhook/session/paid reconciliation/refund semantics and idempotency; no live transaction without separate authorization.
- Impression physique, récupération worker, SMTP/TLS and actual transactional delivery.
- Décisions légales/confidentialité, adresse de contact corporatif vérifiée et approbations produit/commerce générales.
- Rewards, Schedule, Group, coupons and account/rights workflows still gated by provider and owner decisions.
- The NDG and Saint-Léonard chats own their location-specific merchant, hours, prices and marketplace checks; no work duplicated here.
- Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive action attempted.

## Actions de sécurité effectuées / non effectuées

Aucun achat, paiement, remboursement, commande, mutation Clover/merchant, déploiement, DNS, variable, secret, upload Android, compte externe ou communication client. Courriel `TERMINÉ — PPP` non envoyé: critères de finalisation 100 % non atteints.
