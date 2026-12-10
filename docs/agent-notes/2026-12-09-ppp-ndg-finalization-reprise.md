# PPP NDG — reprise de finalisation (2026-12-09 20:29 HNE)

**État : EN COURS — NON FINALISÉ. Aucune clôture A–E certifiée de bout en bout.** Audit documentaire et public en lecture seule. Ce document est une mise à jour de progression, pas une déclaration de mise en production.

## Sources officielles du dépôt relues

Avant toute action, lecture de `AGENTS.md`, du début de `WORKLOG.md`, de `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md` et `docs/DECISIONS.md`. Relecture complémentaire de `docs/agent-notes/2026-12-08-downstream-module-audit.md`, `docs/COMPETITIVE_ANALYSIS.md`, du détail de PR #36, de son diff et de l'issue #37.

## État GitHub au moment de l'audit

- Dépôt confirmé : https://github.com/takatakca/pppmtl ; branche de publication : `main`.
- HEAD `main` observé : `2784fba1d97b3f414d4cfaf4caff8c7e78ca9a98`. CI [48447438328](https://github.com/takatakca/pppmtl/actions/runs/48447438328) : SUCCESS, 2 tâches sur 2 (qualité/build/tests et PostgreSQL/tenant isolation).
- Déploiement Coolify associé : [48447660311](https://github.com/takatakca/pppmtl/actions/runs/48447660311), SKIPPED. Ce résultat ne prouve pas que le SHA soit en production.
- PR [#36](https://github.com/takatakca/pppmtl/pull/36), « PPP Express — favorites and repeat orders » : OPEN, DRAFT, UNMERGED, mergeable=false / dirty. Head `31862cfecce7826e3205d14517d93f5964e6f54b`, base observée `1d368f1499d6cfc79580dfa879ba2acb037a6e18`. Ses deux checks exacts sont SUCCESS, mais la comparaison au main courant indique une branche divergente (184 commits ahead, 20 behind). Ne pas fusionner sur la seule base de la CI.
- PR #36 contient du code et de la documentation (Express, Voice, UX, audit concurrentiel). Son état draft ne vaut pas acceptation navigateur ni déploiement.
- Google Drive : non disponible sur ce compte selon le propriétaire (forfait Free). Aucune lecture ni écriture Drive n'est revendiquée ; poursuivre GitHub seulement. Ne pas prétendre que le journal est synchronisé dans Drive.

## Checklist A–E — résultats et limites

### A — Identité, adresse, téléphone, heures, catalogue

**Vérifié en lecture publique :**
- https://pppmtl.com/ affiche PPP Pizzeria NDG, 6280 Av. Somerled, Montréal, QC H3X 2B6 et (450) 999-4999.
- https://pppmtl.com/menu affiche 17 catégories et 173 produits.
- https://pppmtl.com/order charge et affiche Pickup / Delivery, les 17 catégories et des produits/prix.

**Réserve horaire :** le fichier canonique `src/config/business.ts` a `hours.weekly: null`, `specialHours: null`, et seulement la note `Closed · Opens 4 p.m.`. Uber Eats affiche 4:00 p.m.–3:00 a.m. mais la capture consultable ne prouve pas les sept jours. L'affirmation 16 h–3 h, 7 jours, n'est donc pas certifiée par la source canonique à ce passage.

**Écart catalogue à rapprocher :** l'issue #37 et son commentaire de 20:23 HNE consignent un snapshot Clover de 178 articles / 176 disponibles / 18 catégories / 175 mappings / 168 IDs photo, alors que le menu public affiche 173 produits / 17 catégories. Ces chiffres proviennent du relevé antérieur consigné dans GitHub et n'ont pas été recalculés dans cette reprise. Faire un rapprochement par ID avant de certifier le catalogue et les photos.

### B — Parcours /order et checkout

La page publique se rend et montre les modes de service, catégories, produits et prix. Le lecteur web n'exécute pas les interactions. Non vérifiés ici : sélection de succursale interactive, fiche produit/options, ajout/modification/suppression panier, calcul final taxes/frais, zone/adresse de livraison, formulaire client, session de paiement, retour confirmé par webhook, persistance après redémarrage et transmission cuisine. Aucun vrai panier payé ni aucune commande réelle n'a été soumis.

La page publique /order affiche encore un bloc « Get our offers / Subscribe » dans la capture. PR #36 propose de remplacer le formulaire inerte par un avis d'indisponibilité, mais la PR n'est pas fusionnée ni déployée.

### C — Rewards

La page d'accueil publique indique que PPP Rewards est en préparation, que les points ne sont pas gagnés/suivis et que l'inscription n'est pas disponible. `src/lib/customer/repositories.ts` garde `backendEnabled = false` et les adaptateurs client/favoris indisponibles. L'audit du 8 décembre signale également que LOY4LTY n'a pas encore les preuves merchant/refund nécessaires. Aucun compte, point, récompense ou remboursement n'a été créé. Garder Rewards désactivé jusqu'aux décisions écrites du propriétaire et aux preuves techniques.

### D — Uber Eats, DoorDash, Skip

- [Uber Eats](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q) : fiche « PPP Pizzeria (NDG) », adresse 6280 Avenue Somerled, Montréal, heures affichées 16 h–3 h ; livraison indiquée indisponible sans adresse de livraison saisie, options Delivery et Pickup visibles.
- [Skip](https://www.skipthedishes.com/ppp-somerled) : fiche « PPP Pizzeria (NDG) », adresse 6280 Av. Somerled.
- [DoorDash](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/) : destination ouvre une fiche PPP Pizzeria, mais le rendu consultable n'expose pas l'adresse de succursale. Le registre source pointe vers l'ID 28040070 ; les anciennes notes PR #8/#11 du dépôt contiennent des attributions contradictoires autour de 28040070 et 41887344 / 6284 Somerled. L'attribution exacte NDG reste à confirmer avec le portail marchand ou une preuve propriétaire.
- Aucun panier, paiement ni commande n'a été passé sur une plateforme.

### E — Production et contrôles

- CI GitHub sur le HEAD main observé : SUCCESS 2/2 ; déploiement Coolify correspondant : SKIPPED.
- `/healthz` n'a pas pu être lu par le lecteur web dans cette reprise. Aucun accès Coolify authentifié n'a permis de mesurer le SHA runtime actuel.
- Le commentaire de l'issue #37 du 9 décembre rapporte comme dernier SHA LIVE mesuré `67914b0d` à 16:46:46 HNE ; cette reprise ne l'a pas re-mesuré. Le SHA runtime courant reste NON VÉRIFIÉ.
- Le dépôt contient des seams PostgreSQL et de commandes durables ; les issues PPP #5/#6/#7/#13 sont fermées. Leur fermeture et la CI ne remplacent pas la preuve d'environnement production, migrations réellement appliquées, sauvegarde/restauration, webhooks signés et rejoués, réconciliation paiement/remboursement, et impression exactement une fois.
- Pas de preuve fraîche ici pour DB production/restore, secrets Clover configurés, webhook réel, paiement/remboursement test, transmission cuisine ou logs d'exploitation.

## Analyse concurrentielle

L'analyse Pizza Pizza Canada est déjà consignée dans `docs/COMPETITIVE_ANALYSIS.md` (8 décembre 2026). Ne pas recommencer. Elle est un benchmark public, pas une preuve de parité ni une autorisation de copier les conditions du concurrent.

## Actions non effectuées / garde-fous

Aucun code modifié, commit applicatif, merge, déploiement, modification Clover/merchant, activation Rewards, abonnement, commande réelle, paiement, remboursement, coupon, ouverture de compte ou courriel de clôture. Aucun secret n'a été consulté ni publié.

## Prochaines étapes exactes

1. Obtenir une prévisualisation isolée de la branche PR #36 et un navigateur autorisé ; exécuter les tests UI/mobile A–D sans utiliser la production.
2. Confirmer les heures hebdomadaires par une source propriétaire/canonique.
3. Obtenir la preuve marchand DoorDash de la bonne succursale NDG et corriger uniquement après validation du propriétaire.
4. Réconcilier par identifiant le catalogue Clover, les 173 produits publics, les 175 mappings et les 168 IDs photo ; traiter les écarts et les 40 photos historiques signalées dans l'issue #37.
5. Avec accès Coolify autorisé, relever SHA runtime, readiness, DB, migrations, sauvegarde/restauration, webhooks, logs, outbox et impression. Ne faire aucun paiement réel ni remboursement sans autorisation explicite de Matt.
6. Garder Rewards, Schedule, Group, coupons et les droits automatisés désactivés/non annoncés jusqu'aux contrats, décisions et preuves requises.
7. Mettre à jour ce journal après chaque lot de tests avec horodatage, environnement, action, résultat attendu/observé, preuve et PASS/FAIL/BLOCKED.

**Décision de clôture :** 0/5 sections A–E certifiées intégralement de bout en bout. A est partiellement vérifiée ; B–E restent partielles ou bloquées. Statut EN COURS — NON FINALISÉ. Ne pas envoyer « TERMINÉ — PPP NDG ».
