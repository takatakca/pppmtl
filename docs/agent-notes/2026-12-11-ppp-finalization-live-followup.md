# PPP Pizzeria — checkpoint de finalisation du 11 décembre 2026, 11 h 35 HNE

## Verdict

Code applicatif de production aligné sur main par filiation Git et CI verte; PR #79 propre et testée mais non intégrée; six contrôles opérationnels de production toujours 0/6; Google Drive désactivé par l'administrateur. Mission PPP non finalisée à 100 %.

## Main / CI / historique

- Main HEAD `cf2880100b03c502bc53d6a2dc852ab9ee004941`; CI push exacte [48825709412](https://github.com/takatakca/pppmtl/actions/runs/48825709412) SUCCESS 2/2.
- Delta depuis `c08378f63fd8b76f48650ed127d0b6c55e7a9c6d`: 6 commits, 0 behind, uniquement docs/worklog/notes; pas de fichier applicatif PPP changé.
- Le dernier SHA runtime observé par runner GET-only est `e286613cc65871e35b99a457d80560435e9ace7a`. La comparaison Git précédente e286613→main n'inclut que documentation; le code app de main reste identique. Ne pas affirmer que le SHA docs cf28801 est renvoyé textuellement par /healthz.

## PR #79 Voice parser

- [PR #79](https://github.com/takatakca/pppmtl/pull/79) OPEN / DRAFT / UNMERGED / mergeable=true; branch `port/ppp-voice-parser-release-ready-20261211`; base cf28801; head `66ad57cf2cab8b1d7de5551a082388e3994dcc96`.
- Compare base→head: 10 commits ahead / 0 behind; exactement deux fichiers source/test vocaux. Le commit de reconciliation garde main comme parent 1 et l'historique Express/Voice antérieur comme parent 2.
- Runs exact-head [48825872053](https://github.com/takatakca/pppmtl/actions/runs/48825872053) et [48825981723](https://github.com/takatakca/pppmtl/actions/runs/48825981723) SUCCESS 2/2. Les jobs quality et PostgreSQL sont tous verts.
- Les anciennes PR #57 et #78 sont CLOSED / UNMERGED car leurs base snapshots ont vieilli avec les commits docs concurrents. Leurs branches/historiques restent préservés. #79 est le seul successeur clean. Rien de ce port n'est fusionné dans main.
- Le parseur est standalone; pas branché sur `/order`, ItemSheet ni cart. Le hook de recherche vocale garde actuellement `en-CA` même pour la langue ES. Il reste intégration UI avec validation/confirmation humaine item par item, locale ES, micro physique, mobile, clavier/focus, lecteur d'écran. Le paiement vocal est interdit.

## LIVE public

- Dernier runner GET-only enregistré [48720289924 tentative 8](https://github.com/takatakca/pppmtl/actions/runs/48720289924), 11 décembre 10:37:32–10:37:33 HNE : 8/8 HTTP 200 sur pppmtl.com et www.pppmtl.com pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard`. Health des deux domaines: status=ok, service=pppmtl, SHA e286613.
- Pas de nouvelle sonde runner dans cette relève; le lecteur Web ne peut pas ouvrir `/healthz`, ce qui ne détermine pas le statut serveur. Crawl public courant : accueil et `/order` accessibles, 173 produits, 17 catégories, panier initial 0,00 $. Aucun panier soumis ou paiement.
- `/orders` SSR crawl montre `Loading orders…`; Chromium anonyme précédent [48806879435](https://github.com/takatakca/pppmtl/actions/runs/48806879435) a permis uniquement `listMyOrders` read-only, HTTP 200, puis état vide `No orders` après hydratation. Cela ne teste pas un reçu client existant.
- Saint-Léonard public: 5839 Rue Jean-Talon E, téléphone (450) 999-4999, heures publiées 11:00–23:00; Online ordering unavailable here, Uber Eats menu link avec disponibilité par adresse. Heures affichées à faire approuver par Matt.

## Coolify

- Main cf28801 workflow fallback [48825926680](https://github.com/takatakca/pppmtl/actions/runs/48825926680) SKIPPED (autres tentatives SKIPPED). Native Coolify logs/queue non accessibles. SKIPPED n'est pas preuve d'échec ni succès de Coolify natif; pas de deploy/restart/fallback activation.

## Six preuves production — 0/6

1. DB PostgreSQL prod: migrations 0001–0003, RLS/rôle limité, backup+restore réel non prouvés; CI PostgreSQL temporaire.
2. Commande durable + paiement Clover réel/reconciliation non prouvés; aucune transaction.
3. HMAC/webhook Clover signé, replay/dédoublonnage durable après restart non prouvés en prod.
4. Remboursement non prouvé/non exécuté.
5. Worker/outbox + récupération et impression physique exactly-once non prouvés.
6. SMTP/reçu réellement reçu non prouvé; aucun email envoyé.

## Blocages et prochaines actions exactes

**Opérateur** — accès lecture seule / export expurgé de PPP Coolify `r13hz1mmbi4eeoc6ssxbvxnv`: SHA/image/conteneur/health/logs, migrations DB, rôle ppp_app et RLS, dernier backup + test restore, outbox/worker/scheduler, statut webhook sans valeur secrète, file/printer/print-once, SMTP et log de livraison du reçu. Pas de credentials/PII, pas de restart ou deployment.

**Matt / propriétaire** — arbitrer prix Poutine Steak (7,56 vs 9,00), cheesecake entier (60,00 vs 66,58), approuver photos Pizza Tacos/Combo #5/Combo #7/Cheesecake Fraise, confirmer heures et canaux par établissement. Aucun changement avant décision écrite.

**Client existant** — seul le navigateur qui détient déjà son cookie PPP signé de reçu peut vérifier l'historique sans nouvelle commande; ne pas contourner par téléphone/email.

**Administrateur ChatGPT** — Google Drive `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`. Aucun accès/sync. Rendre le connecteur disponible, ensuite recopier et relire dans le journal PPP existant.

**Équipe technique** — poursuivre le parser #79: raccordement UX avec revue/confirmation, locale ES, microphone, tests mobile, clavier/focus et lecteur d'écran; garder la PR en Draft jusque-là.

## Limites

Aucun achat, commande, paiement, remboursement, merchant write, déploiement, restart, DNS, secret, partage/approbation de donnée personnelle, impression réelle ni courriel. GitHub seulement; aucune synchronisation Google Drive revendiquée.

**LIVE code by lineage; CI green; PR #79 DRAFT; production proof 0/6; PPP NOT FINALIZED 100%.**