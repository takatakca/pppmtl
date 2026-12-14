# PPP Pizzeria — passe indépendante de finalisation
14 décembre 2026 — passe indépendante

**Statut : NON FINALISÉ — pas de certification 100 % LIVE.** Passe indépendante en lecture seule, distincte du travail actif de la PR #95 et de l'audit catalogue #90. Aucun travail applicatif parallèle n'a été créé.

## Périmètre et règles respectées

Dépôt canonique : https://github.com/takatakca/pppmtl  
Issue de continuité : https://github.com/takatakca/pppmtl/issues/37  
Site public : https://pppmtl.com/  
Document Drive de continuité : https://docs.google.com/document/d/1GkquxRZQwhKP-7AavzJNxAxyC0Y7PVN8ZvmzDw3fRkk/edit

Aucun courriel, commentaire GitHub ou message externe; aucun achat, reset, déconnexion, commande, paiement, remboursement, écriture marchande, changement DNS/secret, redémarrage ou déploiement. Aucun bouton Add, checkout ou formulaire n'a été utilisé. Les vérifications publiques étaient des GET en lecture seule.

## GitHub, CI et convergence du runtime

- `main` observé : `825f71d220dd160d74e530db3515e0976e5a1be1`; CI exacte [49215634464](https://github.com/takatakca/pppmtl/actions/runs/49215634464) **SUCCESS 2/2**.
- L'API de branche retourne `protected=false`. Aucune règle de protection n'a été changée.
- GET directs de `https://pppmtl.com/healthz` et `https://www.pppmtl.com/healthz` : les deux réponses contiennent `status=ok`, service `pppmtl`, commit servi `ae555f102112fd0a69e0fa07660c889e158552e5`.
- Comparaison GitHub `ae555f102112fd0a69e0fa07660c889e158552e5 → main 825f71d220dd160d74e530db3515e0976e5a1be1` : **9 commits ahead / 0 behind**, sept fichiers modifiés, tous documentaires; aucun fichier applicatif différent. Donc le code applicatif servi correspond au code applicatif de main, mais le SHA Git complet de main n'est pas celui qui est servi. Ne pas présenter cela comme une publication du SHA exact de main.
- Workflow Coolify [49225890347](https://github.com/takatakca/pppmtl/actions/runs/49225890347) sur main : **SKIPPED**. Aucun snapshot natif Coolify, mapping image/conteneur, événement de release ou preuve de rollback obtenu.
- PR #95, branche `fix/ppp-checkout-location-guard-20261214-0109`, tête exacte `b76706bd78175cf2471300dc2b602951c571a2dc` : [CI 49225774287](https://github.com/takatakca/pppmtl/actions/runs/49225774287) **SUCCESS 2/2**; [P0 public 49225774299](https://github.com/takatakca/pppmtl/actions/runs/49225774299) **SKIPPED**. PR OPEN/DRAFT, QA interactive intégrée non prouvée. C'est le travail actif existant; ne pas le dupliquer.
- PR #92, tête `d236f298f691ce986f8f2bf4c040c4fe3758ec3f` : [CI 49219531555](https://github.com/takatakca/pppmtl/actions/runs/49219531555) SUCCESS 2/2, [P0 49219531570](https://github.com/takatakca/pppmtl/actions/runs/49219531570) SKIPPED. Elle reste OPEN/DRAFT et sa base est l'ancien `7cc84e276b8323e09517a9ecbb91cae1c931620d`; comparaison à main courant : **2 ahead / 6 behind**, 13 chemins applicatifs/tests plus trois fichiers de notes. Ne pas rebaser, synchroniser ou fusionner sans réconciliation et autorisation explicite.
- PR #94, tête `94112163a50a9ba8d7cfc2bb3482e79499904e90` : [CI 49223740597](https://github.com/takatakca/pppmtl/actions/runs/49223740597) SUCCESS 2/2; P0 [49223740633](https://github.com/takatakca/pppmtl/actions/runs/49223740633) SKIPPED. OPEN/DRAFT; QA trilingue/mobile encore distincte.
- PR #88, #90, #91 et #85 restent des travaux séparés non fusionnés. PR #90 porte déjà l'audit public GET/catalogue; PR #89 conserve le benchmark Pizza Pizza antérieur. Aucun nouveau PR ni commentaire n'a été créé dans cette passe.

## Vérifications publiques

- `/menu` : **17 catégories / 174 produits**.
- `service traiteur NOEL` est encore listé à **434,88 $** avec un contrôle **Add**. Cela contredit le résultat attendu de 173 articles vendables et le correctif d'indisponibilité PR #88. Ne pas modifier le prix, la catégorie ou la fiche Clover sur hypothèse.
- `/order` expose le catalogue NDG et un panier vide; aucun ajout n'a été fait.
- `/orders` affiche encore « Loading orders… » dans le crawl public; le parcours d'historique client n'est pas certifié.
- `/locations/saint-leonard` affiche la succursale en opération, 11 h–23 h, et un lien Uber Eats qui demande de saisir une adresse pour vérifier la livraison; aucun parcours direct de commande Saint-Léonard n'est annoncé.
- `/offers` indique **0 promotion active**.
- `/rewards` indique que les points ne sont ni gagnés ni suivis et que l'inscription n'est pas disponible.
- `/gift-cards` est une prévisualisation; achat et livraison en ligne inactifs.
- Les URL canoniques actuelles `/privacy.html` et `/data-deletion.html` répondent publiquement, mais le contenu est daté du **21 novembre 2026**; la page de suppression disponible est FR/EN, sans ES. `/terms.html` retourne **404**. `/privacy` retourne 404 mais n'est pas la route statique canonique; ne pas confondre ces deux chemins.
- Le site affiche 4,0/5 et 21 avis Google synchronisés le 9 août 2026; l'index d'entreprises consulté affiche 3,8/5 et 21 avis. Écart de source/fraîcheur à réconcilier, sans inventer de note.
- PR #85 propose des mises à jour FR/EN/ES de confidentialité et suppression, mais reste OPEN/DRAFT; sa tête `b4f80caabd89a5f0dac65d64f933367c8b6006ac` est **6 commits ahead / 30 behind** main courant et touche dix fichiers (dont package/lock, root, styles, footer et sitemap). Ne pas la fusionner aveuglément; elle ne fournit pas les conditions d'utilisation manquantes.

## Benchmark concurrentiel local

**Pizza Expresso**, 5651 Upper Lachine Road, NDG — https://pizzaexpressondg.com/en/specials/ et https://pizzaexpressondg.com/en/menu/ :

- Le site annonce un **2 pour 1 permanent** sur les pizzas, **5 $ de rabais dès 30 $** (code EXPRESSO5) et la livraison gratuite dans sa zone.
- Spéciaux familiaux : **27,99 $ à 44,99 $**; Méga Spécial : **35,99 $ à 50,99 $**; trios : **13,99 $ à 19,99 $**.
- Livraison annoncée en **30–45 minutes**; commande en ligne via DoorDash; ouvert sept jours à partir de 11 h (heures de fermeture variables).
- PPP affiche actuellement zéro promotion sur `/offers`. L'écart le plus clair est la visibilité d'une proposition de valeur et d'une promesse de livraison, pas nécessairement le prix. Ne pas copier les rabais sans calcul de marge et validation propriétaire.

Autres concurrents/alternatives visibles dans NDG : Pizzeria Melrose (pizza de style napolitain), Freakin' Poulet (poulet frit halal), DaWa Chicken (poulet frit coréen), La Belle Province Monkland (poutine/casse-croûte). Ce repérage est un positionnement qualitatif, pas un audit de leurs coûts.

## Portes opérationnelles — toujours 0/6

1. PostgreSQL production, migrations/RLS et preuve de sauvegarde/restauration.
2. Commande Clover durable et paiement réconcilié.
3. Webhook signé, vérifié et idempotent en production.
4. Remboursement autorisé et preuve d'exécution.
5. Impression cuisine exactly-once et récupération après panne.
6. SMTP remis/reçu avec trace réelle.

Aucun événement réel n'a été déclenché pour fabriquer ces preuves.

## Prochaines actions exactes

1. Finir la QA interactive isolée sur la tête exacte de PR #95 : panier NDG → sélection Saint-Léonard → continuation bloquée sans transfert; lien profond `/checkout` vers cuisine non éligible bloqué; panier préservé; aucune mutation `placeOrder` ni appel marchand. Ne pas refaire le travail de branche déjà actif.
2. Réconcilier #92 et #95 (y compris leurs notes/fichiers partagés) sur des SHA exacts, sans fusion ni synchronisation avant le feu vert de Matt.
3. Faire autoriser puis publier le correctif #88 par le chemin approuvé; vérifier ensuite les deux hôtes, les anciens liens d'articles indisponibles et la parité exacte 173/173. Aucune modification de prix/catégorie à l'aveugle.
4. Terminer la QA location-aware #91 et la QA FR/EN/ES/mobile #94 sur leurs têtes exactes.
5. Réconcilier/porter le travail juridique #85 sur main courant après revue propriétaire; ajouter et vérifier des conditions d'utilisation réelles, puis les liens, sitemap et trois langues.
6. Obtenir de l'opérateur un snapshot Coolify horodaté, expurgé et strictement read-only : release/image/conteneur actif, mapping des deux domaines, health et rollback. Pas de restart/deploy depuis cette passe.
7. Obtenir les six preuves opérationnelles depuis des traces existantes autorisées; ne pas simuler de paiement, remboursement, commande, impression ou email.
8. Faire examiner par un administrateur GitHub la protection de main et les required checks.

**Conclusion : PPP reste NON FINALISÉ.** La santé HTTP est OK et le code applicatif servi correspond à la source applicative de main, mais le SHA exact de main n'est pas servi, plusieurs correctifs sont en brouillon, le catalogue public a un écart réel, les parcours client/légal et les six preuves opérationnelles ne sont pas certifiés. Aucune publication ou action commerciale n'a été effectuée.
