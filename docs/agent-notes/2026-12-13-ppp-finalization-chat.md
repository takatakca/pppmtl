# PPP Pizzeria — audit de reprise et finalisation

**Contrôle : 2026-12-13 20:17 HNE.** Dépôt canonique : [takatakca/pppmtl](https://github.com/takatakca/pppmtl), site [pppmtl.com](https://pppmtl.com/). Reprise exacte du dernier relevé du 13 décembre à 18 h 39 HNE dans le journal Drive et le ticket GitHub #37; aucun chantier dupliqué, aucun redémarrage à zéro.

## 1. Notes relues et point de départ

- GitHub : AGENTS.md, WORKLOG.md (40 premières lignes), docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/DECISIONS.md, issue [#37](https://github.com/takatakca/pppmtl/issues/37) et PR ouvertes.
- Google Drive : fiche maître **00 — FICHE MAÎTRE — PPP Pizzeria** (modifiée le 9 décembre 2026) et journal technique **2026-10-28 — PPPMTL — Relève technique menu, Clover, CI et déploiement**. Le journal technique était à la révision AIABs5-O0Bgc2atAtNQV0ctjYUOYPPfaj_86IPx1jW-e3t5HfwyEzfZ63g-zQpS1oxop6AFlnJ63Qy9m3JeFqL7rcVbrLnxdlWjbVEkkudk, dernière entrée 18 h 39 HNE.
- Dernier checkpoint : paquet de publication PR #88 préparé, sans fusion ni déploiement; les huit champs opérateur du dossier de contrôle restaient vierges; exploitation PPP 0/6.

## 2. GitHub, CI et PR

- Main : 7cc84e276b8323e09517a9ecbb91cae1c931620d. CI exacte [49164287741](https://github.com/takatakca/pppmtl/actions/runs/49164287741) : **SUCCESS 2/2**.
- Protection : l'API GitHub retourne protected=false, contrôles obligatoires désactivés; aucun changement de règles effectué.
- PR [#88](https://github.com/takatakca/pppmtl/pull/88) : **OPEN / DRAFT / UNMERGED**, head 7c7ddeb67a328b00a54711225452eec24025d3c8, mergeable=true. Comparaison main 7cc84e27 → head : 7 commits en avance, 1 en retard; l'écart de base est documentaire. L'intégration temporaire testée utilisait les parents 7cc84e27 et 7c7ddeb6, arbre 2c49a60cee7ebfca413f1a16ee044a203d4d6e39.
- CI exacte de PR #88 [49172501027](https://github.com/takatakca/pppmtl/actions/runs/49172501027) : **SUCCESS 2/2** (build/typecheck/lint/tests et PostgreSQL schema/tenant isolation). Résultats documentés : 345 tests Vitest généraux, 34 tests PostgreSQL isolés et 12 tests Node réussis; 21 avertissements ESLint inchangés.
- Le correctif PR #88 vérifie la disponibilité de l’article et, lorsque pertinent, celle de la succursale via isItemAvailableAt avant d’afficher le formulaire; les liens profonds/favoris vers un article indisponible affichent un avis et un retour/une alternative au lieu des contrôles Add/Choose Size. Le snapshot marque service-traiteur-noel available=false tout en conservant sa fiche, son prix 434,88 $, ses traductions et son identifiant. Les tests couvrent le composant ItemSheet, la disponibilité par succursale et le panier sauvegardé. **Ce code n'est pas en production.**
- Le workflow de déploiement associé à PR #88 [49172594068](https://github.com/takatakca/pppmtl/actions/runs/49172594068) est **SKIPPED**. Aucun événement/log natif Coolify ni image/conteneur actif n'est certifié.
- PR #85 (politique Loi 25 FR/EN/ES) reste DRAFT, revue propriétaire/juridique requise. PR #79 (parseur vocal) reste DRAFT et n'est pas raccordée au parcours de commande; ne pas la considérer comme livrée.

## 3. Vérification publique LIVE fraîche

- Rejeu ciblé de la sonde anonyme GET-only existante : [run 48892512200 / job 151324645200](https://github.com/takatakca/pppmtl/actions/runs/48892512200/job/151324645200), collecte **20 h 16 min 46 s à 20 h 16 min 48 s HNE**.
- Sur pppmtl.com et www.pppmtl.com, /healthz, /orders, /support/order, /locations/saint-leonard et /marques/ooeuf : **10/10 HTTP 200**. Les deux /healthz disent status_ok=True; les deux domaines servent le même SHA ae555f102112fd0a69e0fa07660c889e158552e5.
- SHA attendu main : 7cc84e276b8323e09517a9ecbb91cae1c931620d. APEX_WWW_SHA_MATCH=True, mais MAIN_RELEASE_MATCHES_BOTH=False, PROBE_VALID=False, failures=2. **Les deux échecs sont exclusivement la non-concordance SHA sur apex et www; aucun des dix GET n'a échoué.**
- Compare Git du SHA servi vers main : 3 commits, 0 behind, uniquement des fichiers de documentation/journal (WORKLOG, AGENT_HANDOFF, DEPLOYMENT, PROJECT_STATUS, TASK_QUEUE, notes d'audit); aucun fichier applicatif n'a changé. Le code applicatif public correspond donc au code applicatif de main, mais le SHA Git complet de main n'est pas servi.
- Le lecteur Web a pu ouvrir /menu, mais sa capture est indexée/crawlée **il y a deux jours** : elle affichait 17 catégories, 173 produits et la succursale NDG. Les API /api/public/clover-menu et /api/mobile/v1/catalog ne sont pas accessibles par ce lecteur. Ne pas présenter ce crawl ancien comme une preuve catalogue LIVE actuelle.

## 4. Dernier état catalogue connu — 18 h 38 HNE, pas revalidé dans cette sonde

- Les lectures directes consignées à 18 h 33 et 18 h 38 indiquaient 195 articles, 18 catégories et 226 groupes d'options dans le flux Clover sur les deux domaines.
- Le catalogue mobile contenait 174 offres; 173/174 concordaient en prix, disponibilité et options. L'offre service-traiteur-noel à 434,88 $ était absente du flux Clover, mais encore commandable dans le menu/mobile. Les anciens liens clean-water et cheesecake-chocolat-chips exposaient encore des contrôles d'ajout/choix sur la version servie.
- PR #88 corrige le comportement côté code source seulement. Il faut une approbation, une intégration contrôlée, une publication au SHA exact, puis un nouveau rapprochement de flux et des liens profonds avant de déclarer ce défaut fermé.

## 5. Analyse d'un concurrent direct — Pizza Pizza

Sources officielles consultées : [commande en ligne](https://www.pizzapizza.ca/store/1/pickup), [application Google Play](https://play.google.com/store/apps/details?id=com.pizzapizza.production), [promotions](https://www.pizzapizza.ca/catalog/products/specials-11035/), [transition fidélité](https://www.pizzapizza.ca/club-11-11-program-update/).

- Parcours commande : choix livraison/ramassage et menu/prix contextualisés par adresse et succursale.
- Application : suivi de commande, répétition de la dernière commande, favoris, adresses enregistrées, commandes futures, carte/heures des restaurants et offres par notifications.
- Merchandising : offres groupées clairement mises en avant (ex. Mix & Match 19,99 $, grande pizza 3 garnitures + 3 boissons 16,25 $ dans la page consultée).
- Fidélité : Pizza Pizza annonce la fin de Club 11-11 et la transition vers un nouveau programme gratuit; les anciens soldes ne seront pas transférés. Ne pas copier les anciennes règles sans vérifier le nouveau programme.
- Opportunités PPP : renforcer la clarté succursale/adresse avant d'afficher un canal, proposer des offres groupées vérifiées par boutique, rendre le suivi et la répétition de commande visibles, et documenter clairement le statut des récompenses. Priorité absolue : exactitude du catalogue et cohérence des articles indisponibles avant toute promotion ou fidélité.

## 6. Gates restant ouverts — NON FINALISÉ

**Preuves métier en production : 0/6.**

1. PostgreSQL PPP réel : migrations 0001–0003, rôle limité ppp_app, RLS/tenant, backup et restauration réussie attestés.
2. Commande + paiement Clover réellement persistés et rapprochés après reprise.
3. Webhook de production signé HMAC, rejeu et idempotence durables attestés.
4. Remboursement rapproché dans un environnement expressément autorisé; aucune opération de remboursement effectuée ici.
5. Worker/outbox/scheduler et impression physique cuisine exactement une fois, y compris récupération après incident.
6. Preuve SMTP de remise **et réception**. Aucun courriel n'est autorisé dans ce mandat; seules des traces existantes expurgées ou un sink non délivrant peuvent être examinés.

Autres blocages :
- Coolify PPP historique : ressource r13hz1mmbi4eeoc6ssxbvxnv sur VPS2; il manque un snapshot opérateur strictement read-only et expurgé (révision/image/conteneur, readiness, Deployment/Events/Logs, migrations/RLS, backup/restore, worker/outbox, statut webhook sans secret, file imprimante, SMTP). Aucun restart, déploiement ou changement de configuration entrepris.
- Navigateur Chrome connecté : erreur exacte "Browser access requires the originating browser context. Open ChatGPT in the browser with the connected extension and try again." Une tentative list_tabs de cette passe a reproduit ce blocage. Ne pas contourner par un autre compte ou une session non autorisée.
- Autorisation : la PR #88 reste DRAFT. Les notes antérieures exigent revue/autorisation explicite de Matt pour la fusion et la mise en ligne; la présente passe n'a pas effectué de fusion, déploiement, redémarrage, mutation marchande ni activation du fallback.

## 7. Actions effectuées / non effectuées

Effectué : relecture des notes, contrôle exact main/CI/PR, revue du diff #88, sonde publique GET-only fraîche, benchmark Pizza Pizza, préparation de la relève documentaire.

Non effectué : fusion/rebase/force-push, déploiement/restart, changement Coolify/DNS/secrets, commande/panier/paiement/remboursement, modification Clover, courriel/envoi externe, achat, reset, déconnexion, accès à des données clients ou approbation de site.

**Verdict : site public répond sur les dix routes testées; SHA exact main non servi; PR #88 prête côté CI mais encore Draft/non publiée; catalogue Noël et anciens liens à corriger en production; preuves métier 0/6. PPP NON FINALISÉE à 100 %.**

— ChatGPT pour Taktak; note technique, aucune signature au nom de Matt.
