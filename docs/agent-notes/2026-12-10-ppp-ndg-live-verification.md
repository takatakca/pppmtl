# PPP NDG — audit de finalisation LIVE (10 décembre 2026, 16:35 HNE)

**Décision : EN COURS — NON FINALISÉ. 0/5 sections A–E certifiées de bout en bout.** Cela ne signifie pas que rien n'a été fait : l'identité publique, le menu, des destinations de commande et des contrôles de code/CI sont vérifiés partiellement. Les paiements, l'exécution des commandes, la cuisine, les notifications et les opérations de production restent non certifiés.

## 1. Notes officielles relues avant action

Lecture sur `main` : `AGENTS.md`, début de `WORKLOG.md` (règle « newest first »), `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`. Relecture complémentaire du journal PPP du 10 décembre, du PR #36, du PR #38, de l'issue #37, du code source canonique des heures/lieux/liens de commande, des repositories clients/commandes et des migrations PostgreSQL.

Règle de dépôt appliquée : branche documentaire séparée, aucun historique réécrit, aucun code produit touché. Google Drive reste indisponible sur le compte Free selon l'instruction du propriétaire ; aucune lecture ni écriture Drive n'est revendiquée. GitHub est la destination de notes accessible.

## 2. État GitHub

- Dépôt : https://github.com/takatakca/pppmtl ; branche de release `main`.
- HEAD main observé : `2784fba1d97b3f414d4cfaf4caff8c7e78ca9a98`.
- CI main [48447438328](https://github.com/takatakca/pppmtl/actions/runs/48447438328) : SUCCESS, 2 tâches sur 2 (typecheck/lint/tests/Nitro build + PostgreSQL schema/tenant isolation).
- Déploiement Coolify lié au HEAD main [48447660311](https://github.com/takatakca/pppmtl/actions/runs/48447660311) : SKIPPED. Une CI verte ne signifie pas que le commit est en production.
- Le dernier SHA runtime directement rapporté dans le journal GitHub est `67914b0db2dca657aa38a17a419cb24396b231be`, mesuré le 9 décembre à 16:46:46 HNE. Le journal du 10 décembre 01:51 rapporte que les quatre commits entre ce SHA et main `2784fba` étaient uniquement documentaires ; le code applicatif est donc identique à la dernière version LIVE mesurée, mais le SHA exact du processus en cours n'a pas été re-mesuré. `/healthz` est inaccessible au lecteur web dans cette reprise.
- PR [#36](https://github.com/takatakca/pppmtl/pull/36), « PPP Express — favorites and repeat orders » : OPEN, DRAFT, UNMERGED, mergeable=false / dirty. Head `31862cfecce7826e3205d14517d93f5964e6f54b`; la comparaison précédente le donne divergent du main (184 ahead, 20 behind). Ne pas fusionner automatiquement.
- PR [#38](https://github.com/takatakca/pppmtl/pull/38), audit de domaine/ON2GO : OPEN, DRAFT, UNMERGED, documentation seulement. Son commit de journal `3969c4490d45b84eaed8be104084ab12a2e07fb9` a une CI exacte [48493336498](https://github.com/takatakca/pppmtl/actions/runs/48493336498) SUCCESS 2/2 ; déploiement [48493441395](https://github.com/takatakca/pppmtl/actions/runs/48493441395) SKIPPED.
- Ce journal PPP NDG est ajouté sur `docs/ppp-ndg-finalization-20261210`, avec mises à jour du handoff, status, queue et worklog ; PR documentaire proposée séparément. Aucun merge demandé.

## 3. Checklist A–E — vérifications et limites

### A — Identité, coordonnées, heures et catalogue

**Confirmé par les pages publiques consultées :**
- Site : https://pppmtl.com/ ; route commande : https://pppmtl.com/order
- Nom affiché : PPP Pizzeria NDG / Notre-Dame-de-Grâce.
- Adresse canonique du site et du dépôt : 6280 Av. Somerled, Montréal, QC H3X 2B6.
- Téléphone : (450) 999-4999.
- La page d'accueil et `/order` affichent 17 catégories et 173 articles ; `/order` montre notamment Pickup / Delivery et des articles avec prix.
- Analyse concurrentielle Pizza Pizza déjà documentée dans `docs/COMPETITIVE_ANALYSIS.md`; ne pas la refaire.

**Réserves non résolues :**
- `src/config/business.ts` et `src/config/locations.ts` ont `hours.weekly/openingHours = null`. La fiche Google intégrée indique seulement « Closed · Opens 4 p.m. ». Uber Eats affiche 4:00 p.m.–3:00 a.m., mais la capture n'indique pas les jours concernés. Le fait « 16 h–3 h, 7 jours » n'est donc pas certifié par la source canonique dans cette passe.
- Uber Eats affiche le même 6280 Avenue Somerled, mais son adresse publique porte le code postal **H4B 2V5**, alors que le site et la fiche canonique portent **H3X 2B6**. Ne pas corriger un profil externe sans validation propriétaire ; faire confirmer l'adresse postale exacte.
- L'écart catalogue déjà relevé dans le journal 01:51 reste ouvert : catalogue maître 198 titres / 19 catégories (les totaux de catégorie s'additionnent à 199 car Desserts annonce 17 mais en contient 16) ; source web 175 IDs uniques et 17 catégories ; mapping Clover 175 IDs ; snapshot Clover 178 éléments dont 176 disponibles, deux indisponibles, donnant 173 articles commandables. 168 noms du maître correspondent exactement au snapshot ; 167 prix concordent et Poutine Steak reste discordant (7,56 $ maître vs 9,00 $ Clover). 16 variantes de sous-marins sont représentées via 8 produits et modificateurs ; trois bols Choix du chef et 14 autres lignes du maître ne sont pas représentés sur le site. Les sept IDs sans photo dans le snapshot incluent six produits actifs ; les quatre candidats Canva et deux anciennes images à branding 6241/ON2GO sont détaillés dans WORKLOG/issue #37. Aucun prix, article, photo ou catégorie n'a été modifié.

**Statut A : PARTIELLEMENT VÉRIFIÉ — pas de PASS intégral.**

### B — Parcours de commande / checkout / cuisine

- Le rendu public de `/order` affiche le point de vente NDG, Pickup / Delivery, 17 catégories, produits et prix, le téléphone et un panier affiché à 0 $.
- Le lecteur web ne peut pas interagir avec les contrôles. Aucun test authentifié navigateur de sélection de produit/options, ajout/modification/suppression panier, total taxes/frais, adresse/zone de livraison, formulaire client, session Clover, webhook, confirmation, persistance après redémarrage, notification ou impression cuisine n'a été réalisé.
- La page affiche encore « Get our offers / Subscribe » ; aucune soumission n'a été faite.
- Le code `submitOrder` refuse de simuler une réussite : il exige un emplacement/provider configuré et, pour Clover, persiste l'ordre avant de demander une page de paiement lorsque le stockage durable est configuré. C'est une protection de code, pas une preuve que les secrets, DB et intégrations sont configurés en production.
- Le bloc de la page d'accueil indique « Web app preview · demo content » ; ce contenu de démonstration ne constitue pas une preuve d'application mobile ou de commande réelle.

**Statut B : PARTIELLEMENT VÉRIFIÉ — aucun checkout ni transfert cuisine certifié.**

### C — PPP Rewards

- La page d'accueil publique dit explicitement que Rewards est en préparation, que les points ne sont pas gagnés/suivis et que l'inscription n'est pas disponible.
- `src/lib/customer/repositories.ts` maintient `backendEnabled = false`. Les fonctions de fidélité, compte client, solde/historique et échange ne sont donc pas certifiées opérationnelles.
- Aucun compte, point, coupon, échange ou remboursement n'a été créé.

**Statut C : ÉTAT D'INDISPONIBILITÉ VÉRIFIÉ ; programme non opérationnel, critères de service non passés.**

### D — Uber Eats, DoorDash et Skip

- [Uber Eats — PPP Pizzeria (NDG)](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q) : nom et numéro 6280 Avenue Somerled visibles ; horaire affiché 16 h–3 h ; choix Delivery/Pickup présent. Le rendu affiche « Delivery unavailable » tant qu'aucune adresse de livraison n'est saisie. Code postal H4B 2V5 en conflit avec H3X 2B6 du site.
- [Skip — PPP Pizzeria (NDG)](https://www.skipthedishes.com/ppp-somerled) : nom et 6280 Av. Somerled visibles ; le rendu ne montre pas la ville ni le code postal dans l'extrait consultable.
- [DoorDash — PPP Pizzeria, Montréal](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/) : la fiche affiche PPP Pizzeria et Montréal, mais aucun numéro civique ou adresse NDG dans le rendu accessible. L'ID marchand/source reste à faire confirmer dans le portail marchand ; l'attribution NDG n'est pas certifiée.
- Le code source NDG contient les trois liens de marketplace ; cela ne prouve pas le bon magasin côté marchand ni la disponibilité par zone. Aucun panier ni achat n'a été soumis sur ces plateformes.

**Statut D : PARTIELLEMENT VÉRIFIÉ — Uber Eats et Skip identifiables, code postal Uber à réconcilier, DoorDash NDG à confirmer.**

### E — Production, intégrité et opérations

- CI main 48447438328 : SUCCESS 2/2 ; Coolify deploy 48447660311 : SKIPPED.
- Dernier SHA runtime rapporté : `67914b0d...` (9 déc. 16:46:46 HNE), pas de mesure plus récente ; le endpoint `/healthz` ne s'ouvre pas via le lecteur web.
- Le code source contient les adapters PostgreSQL et les tables de commandes durables/outbox, mais les en-têtes SQL de `0001_ppp_orders.sql`, `0002_ppp_atomic_payments.sql` et `0003_ppp_fulfillment_leases.sql` portent encore la mention **NOT YET APPLIED / NOT APPLIED**. Un ancien worklog rapporte une application des migrations 0001–0003 le 29 octobre ; sans accès à l'historique de migration de la base de production, cette contradiction documentaire ne peut pas être tranchée. Migration 0004 reste également à vérifier.
- Les tests CI utilisent une base PostgreSQL éphémère et ne prouvent pas la base de production, les secrets Clover, le webhook marchand signé, les sauvegardes/restauration, les workers, l'impression physique, l'envoi SMTP, les remboursements ou le SHA réellement servi.
- Le journal précédent indique que le paiement générique reste désactivé et que le remboursement réel est manuel dans Clover ; aucune opération de paiement/remboursement/print test n'a été autorisée ni exécutée.

**Statut E : BLOQUÉ — CI verte, mais production et opérations non certifiées.**

## 4. Ce qui n'a pas été fait

Aucun code applicatif modifié ; aucun commit sur `main` ; aucun merge ; aucun déploiement ; aucune migration ; aucune modification DNS, Clover, tarifs, menus ou marketplace ; aucune activation Rewards ; aucune commande réelle, paiement, remboursement ou impression ; aucun email client. Aucun secret consulté ou publié. Aucun courriel « TERMINÉ » envoyé.

## 5. Prochaines actions bloquantes

1. Session navigateur autorisée sur une preview isolée de la branche/PR à tester ; exécuter les scénarios UI desktop/mobile et FR/EN/ES, sans commande réelle.
2. Session opérateur Coolify/PostgreSQL en lecture seule : relever le SHA runtime, health, état non secret des variables requises, historique migrations 0001–0004, sauvegarde/restauration et état du worker/outbox.
3. Matt confirme le code postal exact du 6280 Somerled et l'adresse/ID marchand DoorDash NDG ; corriger seulement après cette preuve.
4. Matt arbitre Poutine Steak 7,56 $ vs 9,00 $, les trois bols Choix du chef, les 14 lignes non mappées et les images officielles manquantes ; ne pas deviner.
5. Accès Clover marchand autorisé pour lire la configuration webhook et faire des tests sandbox ; paiement/remboursement réel et impression nécessitent une autorisation explicite distincte.
6. Admin Google Workspace réactive Drive si une synchronisation miroir est requise. En attendant, GitHub est le journal de reprise.
7. Mettre à jour les résultats A–E avec horodatage, environnement, action, résultat attendu/observé, preuve, responsable et PASS/FAIL/BLOCKED.

**Clôture : NON.** Le courriel `TERMINÉ — PPP NDG` ne doit être envoyé qu'après la preuve de production, checkout, webhook, transfert cuisine, notification et critères Rewards convenus. Le présent audit ne satisfait pas ces critères.
