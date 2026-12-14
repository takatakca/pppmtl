# PPP — live hydrated deep-link browser proof — 14 décembre 2026

## Périmètre distinct
- PR #90 vérifie la parité du catalogue et les réponses HTTP GET des deep links, mais son propre rapport précise que cela ne prouve pas les dialogues hydratés.
- PR #96 vérifie les dialogues hydratés, mais uniquement sur le build candidat local, dans un réseau loopback isolé.
- Cette PR teste le site public réel, sans authentification ni cookies, sur apex et www, desktop/mobile, EN/FR/ES, pour clean-water, cheesecake-chocolat-chips, service-traiteur-noel et le contrôle positif 7up.

## Sécurité de la recette
- Contextes Playwright neufs; aucune identité, adresse, session client ou cookie.
- Le navigateur autorise uniquement HTTPS GET/HEAD vers pppmtl.com et www.pppmtl.com. Toute méthode autre que GET/HEAD ou tout hôte externe est bloqué et compté.
- Les trois deep links attendus indisponibles doivent montrer le dialogue d'indisponibilité, un seul bouton de sortie, aucun champ, aucun lien et aucun CTA Add. Le test vérifie Escape, focus clavier et panier vide.
- 7up est le contrôle positif : son CTA Add est seulement inspecté et n'est jamais cliqué.
- Aucune navigation vers checkout, aucun clic commande, aucun paiement, aucun appel marketplace, aucune mutation, aucun courriel, aucun déploiement.

## Critère
- 48 cas (2 hôtes × 2 viewports × 3 langues × 4 articles).
- Le workflow doit rester rouge si un item indisponible est encore commandable, si une requête mutante est tentée, si un domaine externe est nécessaire, ou si un dialogue/hydratation n'est pas conforme.
- Les résultats sont des preuves publiques de navigation/présentation uniquement, pas de commande, de paiement ou de disponibilité de livraison.

## Limite connue
- Le résultat initial peut exposer le comportement actuel avant publication du correctif #96. Ne pas corriger la production dans cette PR et ne pas fusionner/déployer sans les portes de décision propriétaires et de release/rollback déjà consignées dans l'issue #37.


## Workflow trigger correction — 14 décembre 2026, 05:07 HNE

Le nouveau workflow ajouté dans cette PR n'est pas encore présent sur main et GitHub ne le planifie donc pas comme workflow de pull_request sur sa première introduction. Pour obtenir la preuve exacte sans fusionner, le job `live-hydrated-readonly` a aussi été ajouté au workflow P0 GET-only déjà présent sur main (`.github/workflows/ppp-p0-get-proof-20261211.yml`). Ce workflow existant est déclenché par le pull_request; son job P0 reste limité à sa branche dédiée et SKIPPED ici, tandis que le nouveau job live ne tourne que pour cette branche. Les deux jobs sont en permissions contents:read; le navigateur bloque toute méthode autre que GET/HEAD et tout hôte externe.


## Correction syntaxe workflow — 14 décembre 2026, 05:09 HNE

La première tentative de déclenchement a produit des runs sans jobs (workflow YAML invalide) parce que la commande `run:` utilisait une chaîne quoted suivie d'arguments non quoted. La commande est maintenant dans un bloc YAML `run: |` et le `if` du job utilise une expression GitHub explicite. Aucun job de navigateur n'a démarré pendant les runs invalides. Revalider le workflow existant sur PR #98 avant de conclure.


## Workflow trigger correction — 14 décembre 2026, 05:10 HNE

Le nouveau workflow dédié ne peut pas déclencher son premier événement pull_request tant qu'il n'existe pas sur main. Pour lancer la preuve sur cette PR sans fusion, le job strictement GET/HEAD est aussi ajouté au workflow CI déjà présent sur main, avec condition exacte sur la branche audit dédiée. Le job P0 strict existant est restauré à sa version main inchangée. Le workflow dédié garde un workflow_dispatch limité à main pour les reprises ultérieures après intégration. Les runs initiaux de fichiers workflow invalides n'ont exécuté aucun job; leur syntaxe run/if a été corrigée dans le commit précédent.


## Live browser result 1 — diagnostic continuation — 14 décembre 2026, 05:22 HNE

- Run [49262138072](https://github.com/takatakca/pppmtl/actions/runs/49262138072), job 151558522381, FAILED: `LIVE_BROWSER_QA_PASS=12/48`. Les 12 contrôles positifs 7up passent; les 36 cas clean-water / cheesecake / Noël échouent tous au texte d'indisponibilité attendu non trouvé dans le dialogue hydraté. La réponse dialog existe; le test ne prouve pas encore si Add est présent, car il échoue avant de compter les boutons. Mutation=0 sur tous les cas; hôtes externes bloqués.
- Un second run sur le même code a donné le même échec (run 49261927233). Les deux runs sont des GET/HEAD uniquement, sans authentification, achat, commande, paiement ou écriture.
- La recette est améliorée pour le prochain run : imprimer le texte exact du dialogue, les labels de boutons, le nombre de CTA Add et de champs; bloquer explicitement Cookie/Authorization/Proxy-Authorization et compter toute tentative credentialed. Le job duplicatif de ci.yml est retiré; le workflow dédié reste le seul runner live, tandis que CI standard continue séparément.
- La prochaine preuve devra déterminer si le texte diffère ou si un CTA Add est réellement exposé. Ne pas conclure à la présence d'un bouton Add sans ce relevé.


## Cycle 13 — résultat DOM public et assertion explicite de contrôle de commande — 14 décembre 2026, 06:02 HNE

- Le job [49264346536](https://github.com/takatakca/pppmtl/actions/runs/49264346536) a fini FAILED 12/48. Les 36 deep links historiques exposent encore l'ancien ItemSheet sur LIVE. Dans les logs DOM : Clean Water = 17 boutons visibles, un bouton principal Add to order, prix 0,42 $; Noël = 17 boutons visibles, un bouton principal Add to order, prix 434,88 $; Cheesecake = 26 boutons visibles, plusieurs choix et boutons Add sur les cross-sells, prix 8,25 $ et options. Les mêmes cas s'étendent aux deux domaines, desktop/mobile, EN/FR/ES. 7up = 12/12 positifs; mutation=0, credentials=0.
- Le script de PR #98 est renforcé : il mesure button_count et les prix; les deep links stale doivent présenter exactement un bouton (sortie), zéro champs/liens/groupes d'options, zéro prix, et le message indisponible localisé. La vérification du nombre de boutons est placée avant le message afin que l'échec donne immédiatement le nombre de commandes/choix exposés.
- Ce workflow reste GET/HEAD only, contexte anonyme, aucune action Add cliquée. Le run actuel est un échec LIVE, non un incident Coolify.


## Cycle 13b — correction de l'extraction prix et confirmation du garde panier — 14 décembre 2026, 06:04 HNE

- Le premier script de diagnostic utilisait une expression régulière trop échappée pour les prix. Le contrôle de boutons restait valide, mais l'extraction des prix n'était pas fiable; elle est remplacée par une collecte directe des lignes contenant le caractère dollar, sans regex ni échappement.
- Les tests candidate #96 ont maintenant terminé sur le HEAD f226c293 : CI SUCCESS 2/2, 46 fichiers / 352 tests pass, 4 fichiers / 34 tests skipped; QA navigateur 72/72, 108 labels / 0 gaps, local-only, mutation=0. Le nouveau test utilise les vrais menuRepository.getItem() pour les trois articles, vérifie isAvailable=false, canAddCartLine=false à la location globale et NDG, et rend un dialogue exit-only dans les trois langues.
- Code main relu : ppp-store.tsx appelle canAddCartLine avant de persister une ligne; canAddCartLine main exige item.isAvailable. Donc le bouton visible Clean Water/Cheesecake devrait être rejeté par le store main si actionné, mais le clic n'a pas été fait. Noël main est available:true, donc passe ce garde; le candidat corrige le snapshot à false. Aucun test ne clique Add.


## Cycle 14a — diagnostic live en échec rapide — 14 décembre 2026, 06:10 HNE

- Le run [49271937807](https://github.com/takatakca/pppmtl/actions/runs/49271937807) sur le HEAD 9972304 est en cours; le test précédent attendait jusqu'à 15 secondes pour une assertion de count déjà fausse, ce qui allonge inutilement les 36 cas stale.
- La recette passe à des assertions DOM directes `assert button_count == 1`, `button_texts[0] == back`, `field_count == 0`, zéro groupes/liens et zéro ligne de prix. Sur le site LIVE actuel, le nombre de boutons échoue immédiatement avec la liste réelle au lieu d'attendre le timeout. Aucun comportement du site ni aucune action mutante n'est exécuté.


## Cycle 14b — SHA runtime lu directement par /healthz — 14 décembre 2026, 06:11 HNE

- Le script navigateur live ajoute deux GET anonymes à /healthz (apex + www), sans cookies/Authorization, pour lire le SHA de build servi par chaque hôte. Il exige HTTP 200, service pppmtl, statut ok et SHA 40 hex; il imprime les deux SHA pour comparaison directe avec main.
- Les 48 deep links restent testés ensuite, dans les mêmes contextes GET/HEAD-only. Ce contrôle aide à distinguer un build ancien, un routage divergent et un défaut de garde ItemSheet; aucune écriture n'est tentée.


## Cycle 18 — endpoint public catalogue mobile GET-only — 14 décembre 2026, 06:26 HNE

- Nouveau sous-scope indépendant : le script public lit `GET /api/mobile/v1/catalog` sur apex et www, dans un contexte anonyme sans Cookie/Authorization, en plus de /healthz et des 48 deep links.
- Il vérifie que clean-water, cheesecake-chocolat-chips et service-traiteur-noel sont tous absents de `items`, et que le contrôle positif 7up reste présent; il journalise aussi noel_orderable, prix Noël et checkout.onlineOrdering. Ce test permet de prouver la divergence éventuelle entre catalogue mobile et deep-link web sans appeler les endpoints POST /check ou /place.
- La recette ne clique aucun bouton, n'écrit aucun panier et ne crée aucune commande.
