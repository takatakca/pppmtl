# PPP — angle D : vérification indépendante après fusion, 14 décembre 2026

**CLAIM / PORTÉE.** Successeur de revalidation angle D; 26 cycles d'évidence distincts en lecture seule, sans rejouer les travaux de correction #92/#94/#95/#96. Projet strictement limité à PPP / `takatakca/pppmtl`. Un seul nouveau fichier de continuité; aucun PR/issue parallèle créé. **NO-GO LIVE — NON FINALISÉ.**

- HEAD `main` lu avant cette note : `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`.
- PR #96 est fusionnée normalement : `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Son code de correction de disponibilité est sur la source main, mais la preuve LIVE démontre que le runtime ne le sert pas.
- Toutes les requêtes publiques des sondes existantes sont anonymes GET/HEAD; pas de clic Add, panier, checkout, POST, commande, paiement, mutation, données client ou secrets.
- Aucune fusion, approbation, rebase, reset, modification de code applicatif, déploiement, redémarrage Coolify, suppression, modification DNS, email ou dépense.

## Résultat vérifiable

### Main, PRs et CI

- Main avant le commit de cette note : `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` (14 déc. 2026). Depuis la fusion #96 `e3681d5`, le compare main contient quatre commits dont les chemins modifiés sont uniquement documentation et workflow diagnostique; aucun delta source applicatif dans ce compare.
- CI exact sur `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` : [49299355648](https://github.com/takatakca/pppmtl/actions/runs/49299355648) SUCCESS; jobs Typecheck/lint/tests/server build et PostgreSQL schema/tenant-isolation terminés SUCCESS. PostgreSQL est l'instance éphémère du runner, pas une attestation de base de production.
- Diagnostic de configuration Coolify [49299355553](https://github.com/takatakca/pppmtl/actions/runs/49299355553) SUCCESS et lecture seule. Sortie confirmée : `COOLIFY_FALLBACK_SWITCH=false_or_unset`. Les états documentés des deux secrets de fallback sont `missing`; leurs valeurs ne sont pas accessibles ni recherchées. Le statut de l'intégration GitHub App native Coolify n'est pas exposé à Actions.
- Runs de déploiement récents sur la tête main : [49299535230](https://github.com/takatakca/pppmtl/actions/runs/49299535230), [49302493952](https://github.com/takatakca/pppmtl/actions/runs/49302493952) et [49302684368](https://github.com/takatakca/pppmtl/actions/runs/49302684368) sont SKIPPED. Le workflow source n'est pas déclenché sans son commutateur, et ce commutateur n'a pas été activé.
- Main est signalée `protected=false`; l'endpoint de règles de protection retourne exactement `403 Resource not accessible by integration`. Les statuts combinés classiques sont vides (`statuses=[]`); les check-runs Actions ci-dessus sont l'évidence CI, pas des status contexts.
- PR #96 merged; PR #97 (docs), #98 (preuve navigateur LIVE), #99 (durcissement OIDC) et #85 (vie privée/sitemap) restent OPEN/DRAFT/UNMERGED. PR #97 n'a pas été modifiée : head `4cfde15685c327f365f91ae3c73f652f74fadccc`, base `97c65d2e821c1a2b92012da0aa7b48d7afa78d3`; compare de sa tête à main `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` = diverged, 28 ahead / 109 behind. Ne pas fusionner ni rebaser sans revue humaine.
- PR #98 tête `a53ee34dbd60b6b57e9636aac2fa9d5261b90624`: CI source + PostgreSQL [49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) SUCCESS; vérifications publiques [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) FAILED. Les workflows P0 et acceptance supplémentaires sont SKIPPED sur cette tête.
- PR #99 tête `2ae1a79133bc0a40bd88c870d261c52d6717f437`: jobs de qualité/build et PostgreSQL SUCCESS; public-readonly SKIPPED. La PR propose validation d'issuer HTTPS strict, refus des redirections token/userinfo, JWKS manuel et no-store, mais demeure draft et non live.

### Production publique — preuve P0 / transport / catalogue / DOM

- P0 le plus récent noté dans l'issue canonique [#37](https://github.com/takatakca/pppmtl/issues/37), run [48892512200](https://github.com/takatakca/pppmtl/actions/runs/48892512200) attempt 49 : 10/10 GET sur apex et www HTTP 200 pour `/healthz`, `/orders`, `/support/order`, `/locations/saint-leonard` et `/marques/ooeuf`; l'égalité de santé ne passe pas le contrôle de release, car les deux hosts servent `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Compare GitHub frais du runtime `ae555f102112fd0a69e0fa07660c889e158552e5` vers main `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` : 48 commits ahead / 0 behind; plusieurs différences applicatives sont dans le compare. Il ne s'agit donc pas d'un simple écart documentaire.
- Transport PR #98 [49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877), 13:18 UTC : les deux hosts ont `/healthz` HTTP 200/`status=ok`, mais runtime SHA `ae555f102112fd0a69e0fa07660c889e158552e5` au lieu du main alors attendu `3f86496e5b45fa9e58a41ec31c0eed409b904ea8`; catalogue public 174 items sur les deux hôtes, Noël `orderable=true`, prix `434.88`; résumé release/catalog = 0/4. Le main actuel `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e` est plus récent, avec delta post-3f864 documentaire/diagnostic seulement.
- Même run, QA navigateur hydratée : `LIVE_HEALTH_PASS=2/2`, `LIVE_CATALOG_PASS=0/2`, `LIVE_BROWSER_QA_PASS=12/48`. 7UP positif 12/12 PASS; les 36 cas restants (Clean Water, Cheesecake Chocolat Chips, Service Traiteur Noël, apex/www × desktop/mobile × EN/FR/ES) échouent. Le DOM observé garde des options, champs ou CTA Add : Clean Water `$0.42`, Cheesecake variantes/extras/cross-sells `$8.25`, Noël Add `$434.88`. `mutation=0`, `credentials=0`; aucun Add n'a été cliqué.
- Catalogue de référence [49210563517](https://github.com/takatakca/pppmtl/actions/runs/49210563517), attempt 9, dans le suivi #37 : Clover 195 items / 18 catégories / 226 groupes, 173 vendables; API mobile 174 items / 17 catégories; parité 173/174, l'élément non attendu étant `service-traiteur-noel`.
- Un HTTP 200 de `/healthz` démontre la disponibilité du handler, pas la version cible ni la santé Clover; le code de `src/routes/healthz.ts` dit explicitement que 200 n'atteste pas Clover.

### Routes publiques et liens marchands

- Accueil [pppmtl.com](https://pppmtl.com/) et [www.pppmtl.com](https://www.pppmtl.com/) crawlé le 14 décembre : les deux présentent PPP NDG, 174 items et 17 catégories; accueil expose les liens PPP Direct, Uber Eats, DoorDash et Skip.
- [`/order`](https://pppmtl.com/order) ouvre NDG, 6280 Av. Somerled, pas Saint-Léonard.
- [Saint-Léonard](https://www.pppmtl.com/locations/saint-leonard) : 5839 Rue Jean-Talon E, H1S 1M4, téléphone (450) 999-4999, 11 h–23 h; texte exact du site : `Online ordering unavailable here`. La fiche renvoie vers Uber Eats et demande d'entrer l'adresse pour vérifier la livraison.
- [Uber Eats NDG](https://www.ubereats.com/ca/store/ppp-pizzeria-ndg/3Ek_uhIPUpylCMrvapJt6Q) : store NDG 6280 Avenue Somerled, heures affichées 16 h–3 h; bannière `Delivery unavailable` avant saisie d'adresse et FAQ générale disant que la livraison dépend de l'adresse. L'Uber affiche le code postal `H4B 2V5`, alors que le site PPP/source main affichent `H3X 2B6`; conflit à faire confirmer, pas à corriger en autonomie.
- [DoorDash NDG](https://www.doordash.com/en-CA/store/ppp-pizzeria-montr%C3%A9al-28040070/112031546/) est la destination de la homepage et porte l'identifiant de store `28040070`. [Skip NDG](https://www.skipthedishes.com/ppp-somerled) indique 6280 Av. Somerled. Aucune activation ou commande n'a été testée.
- [Uber Eats Saint-Léonard](https://www.ubereats.com/ca/store/ppp-pizzeria-saint-leonard/Yn0J8I-0V_KOwWpxmErSZw) identifiant `Yn0J8I-0V_KOwWpxmErSZw`, adresse 5839 Rue Jean-Talon E, 11 h–23 h; bannière actuelle `Delivery unavailable`, bouton Pickup présent, mais la FAQ est générique et l'accès dépend de l'adresse. Ne pas conclure que la livraison est activée dans chaque zone. DoorDash Saint-Léonard `33598081` reste à confirmer par Matt/opérateur; ne pas activer.

### SEO, accessibilité, sécurité, performance

- `/robots.txt` et `/sitemap.xml` sont HTTP 200 sur apex/www dans le transport runner; robots autorise le site et exclut `/dev/`, `/account`, `/admin`; sitemap XML 4,240 octets. Les routes racine, menu et location définissent titres, descriptions, Open Graph et canonicals; la home PPP a schema.org JSON-LD dans la source.
- Source `src/routes/sitemap[.]xml.ts` inclut `/track`; politique centrale `src/lib/security/http-response-headers.server.ts` catégorise `/track` comme privé et pose `X-Robots-Tag: noindex, nofollow`. PR #85 modifie déjà `src/routes/sitemap[.]xml.ts`; pas de changement concurrent dans cette passe.
- Source ItemSheet main blob `5387c13f37120109086c5929aaea20b3909058ca` contient désormais la garde `isItemAvailableAt` et le dialogue exit-only avec `role=dialog`, `aria-modal`, `aria-label`, `aria-describedby`; `useDialogKeyboard` gère Tab/Escape, focus initial et restauration. Cela établit un élément source d'accessibilité, pas une certification lecteur d'écran. Le LIVE observé ne sert pas cette version et affiche encore les anciens CTA.
- TLS public confirmé TLS 1.3 et certificats Let's Encrypt valides sur apex/www; HTTP redirige en 307 vers HTTPS; `X-Content-Type-Options: nosniff` observé. Aucun en-tête HSTS n'a été observé dans la preuve transport; aucune réponse CAA/DS/DNSKEY n'a été retournée dans ce relevé. Cela reste une revue de surface, pas un pentest.
- Performance : aucune mesure Lighthouse, CrUX/Core Web Vitals ou TTFB fiable dans cette passe. Le commentaire #37/7700871637 signale une taille JSON mobile déclarée d'environ 1,29 MB et ~10,8 s entre deux requêtes distinctes; ce n'est ni un TTFB ni un score de chargement et doit rester une piste de mesure, pas un verdict.

## Registre — 26 cycles indépendants, lecture seule

1. AGENT_HANDOFF canonique relu.
2. PROJECT_STATUS canonique relu.
3. TASK_QUEUE canonique relu.
4. DEPLOYMENT et DECISIONS canoniques relus.
5. Note antérieure de l'angle C relue; PR #96 fusionnée, pas de reprise de son travail.
6. Repo/branche main et SHA courant vérifiés.
7. Commit #96 et comparaison main depuis #96 relus; delta post-release qualifié comme documentation/diagnostic.
8. Métadonnées merge #96 et ancestry vérifiés.
9. Inventaire des PR ouvertes et états draft/merge relus.
10. Head/CI de PR #98 vérifiés exactement par SHA.
11. Run navigateur LIVE #98 relu (logs DOM, 48 cas).
12. Run transport LIVE #98 relu (SHA, health, catalogue, robots, sitemap, TLS).
13. CI main vérifiée sur la tête `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`.
14. Étapes du job PostgreSQL de CI relues; runner éphémère qualifié.
15. Diagnostic Coolify et derniers runs deploy SKIPPED relus.
16. Branch protection/status context vérifiés; erreur 403 enregistrée.
17. Issue canonique #37 et derniers commentaires relus; pas de nouvel issue/commentaire créé.
18. Accueil apex/www ouvert et comparé.
19. Route /order ouverte et sélection NDG confirmée.
20. Route /locations/saint-leonard ouverte; message commande indisponible confirmé.
21. Les destinations Uber Eats, DoorDash et Skip NDG ouvertes et identifiants/adresses relus.
22. Page Uber Eats Saint-Léonard ouverte; bannière et limite adresse notées.
23. robots.txt et sitemap relus dans la preuve runner et la source GitHub.
24. SEO source home/location/menu/root et canonicals/OG/JSON-LD relus.
25. Accessibilité du composant dialog/gestion clavier et PR sécurité #99 lues; aucune validation lecteur d'écran/OIDC LIVE revendiquée.
26. Plugin Google Drive recherché et Bibliothèque Files interrogée; statut courant retourné `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`.

## Ce qui reste / décisions à obtenir

1. **Opérateur Coolify** : fournir un relevé autorisé et expurgé en lecture seule de la ressource, intégration native active, branche/révision/image/digest effectifs, évènements/logs, readiness/health, sauvegarde et rollback. Le diagnostic Actions indique fallback non configuré et secrets manquants; ne pas activer le fallback ni alterner deux intégrations.
2. **Opérateur plateforme/DB** : fournir les attestations de production pour les six gates historiques : PostgreSQL (rôle/RLS/backup/restore), persistance Clover, webhook/idempotence/replay, remboursement, outbox/dispatch imprimante exactement une fois, SMTP/notifications. État : 0/6.
3. **Matt / propriétaire** : confirmer la carte officielle par emplacement, prix/menu, disponibilité, heures et canaux; résoudre le code postal NDG Uber H4B 2V5 vs site H3X 2B6 et la destination DoorDash Saint-Léonard 33598081. Aucun changement sans approbation explicite.
4. **GitHub admin** : rétablir la protection main/required checks; la tête est actuellement `protected=false`.
5. **Workspace admin** : rétablir Google Drive. Ce passage n'a pas pu relire/synchroniser le journal Drive; le catalogue de plugin retourne `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Une note #37 précédente signale une synchronisation réussie dans une autre session, non revalidée ici.
6. **Engineering / owner** : attendre une preuve que les deux hôtes servent le SHA approuvé; ensuite seulement exécuter de nouveau les probes P0/catalogue/48 cas par le runner read-only existant. Ne pas créer de nouveau workflow/rerun concurrent ni de commande.
7. **PR #85** : laisser son édition sitemap se résoudre afin d'aligner `/track` et noindex; éviter un patch concurrent. **PR #98** : continuer uniquement la preuve LIVE; **PR #99** : revue humaine et confirmation issuer/KIDs/clients avant toute activation.

## Coolify / Drive — limites exactes

- Aucun accès Coolify direct n'a été entrepris pendant cette passe; aucun HTTP 503 Coolify n'a été reçu. Ne pas rapporter de 503.
- Le diagnostic GitHub exact est `COOLIFY_FALLBACK_SWITCH=false_or_unset`; les deux secrets de fallback sont `missing`; le statut natif Coolify n'est pas exposé à Actions. Les runs restent SKIPPED. Parcourir et attendre les preuves opérateur sans action de déploiement.
- Google Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; lecture et synchronisation impossibles dans cette session. Rien n'est déclaré synchronisé.

**Verdict : NON FINALISÉ — NO-GO LIVE.** Le code correctif est fusionné et la CI source est verte, mais le runtime public est 48 commits derrière main, le catalogue diverge et 36/48 scénarios UI échouent. Aucun acte de production n'a été autorisé ni exécuté.
