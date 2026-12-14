# PPP #88 — candidate browser acceptance (isolated)

Next action from #37 and #90. Test the exact #88 head 7c7ddeb67a328b00a54711225452eec24025d3c8, not an audit branch build or the public release. Existing #88 and main untouched. Browser harness on audit PR #90. Run via its isolated workflow: public standard runner, pinned Playwright, Chromium, Nitro node-server, local HTTP on 127.0.0.1, network namespace with loopback only (fail closed if unavailable), stripped runtime environment, browser routing rejects non-local and non-read requests. No real merchant I/O, purchase, credentials, email, checkout or order. Dependencies installed before network isolation, no paid plan.

24 scenarios: three stale item links and 7up × EN/FR/ES × desktop/mobile. Fresh anonymous guest context per case, saved locale fixture and unrelated welcome popup suppressed. Check actual hydrated dialog, localized message, aria-describedby, one exit button, absence of input/options/order CTA, focus and Tab/Shift+Tab, click close and Escape, URL query removed, empty cart; for 7up inspect enabled CTA and quantity control but never add. Check bounding box and page errors. This tests saved-language rendering, not the language switch control or first-visit acquisition. Not production, no claim of LIVE release, transaction or complete accessibility certification.

Catalogue proof already 173/174 each host on #90; Noël is the known mismatch. Once #88 has explicit approval and verified native publication, rerun catalogue proof against both hosts and browser QA in production under approved read-only constraints. Do not count candidate-only results as a production certification gate.


## Résultat exécuté — 13 décembre 2026, 22:13 HNE

- Run [49203632071](https://github.com/takatakca/pppmtl/actions/runs/49203632071), job [151366684692](https://github.com/takatakca/pppmtl/actions/runs/49203632071/job/151366684692), tête audit `33066825b43d5419df0d9b7f73059ea5fb15529d`; candidat exact `7c7ddeb67a328b00a54711225452eec24025d3c8`.
- Chromium/Playwright installé sur runner public gratuit Ubuntu 24.04. Le candidat Nitro exact #88 compile; le serveur écoute seulement sur loopback. Namespace réseau isolé en loopback-only; les requêtes externes sont bloquées.
- **24/24 PASS** : 4 produits × 3 langues × 2 tailles d'écran. Les 24 lignes PASS sont présentes dans le journal. Vérifiés : dialogue hydraté, message localisé, `aria-describedby`, un seul bouton de sortie, absence de formulaire/options/CTA commande pour les trois articles indisponibles, focus/Tab/Shift+Tab, fermeture, Escape, suppression du paramètre de lien profond, panier vide. Pour 7up : CTA actif et quantité inspectés sans clic/ajout.
- La locale est injectée via fixture/session synthétique : ce résultat ne teste pas le sélecteur de langue ni l'acquisition de la locale au premier chargement. Aucun test public/production, commande, paiement, email ou mutation marchand. Ce n'est pas une certification complète d'accessibilité ni une preuve LIVE.
- CI standard de la tête #90 [49203632114](https://github.com/takatakca/pppmtl/actions/runs/49203632114) **SUCCESS 2/2**, incluant PostgreSQL 16, rôle limité, isolation tenant, paiements/leases, tests, lint, TypeScript et build.

**Conclusion :** le candidat local passe la matrice prévue. Il reste l'approbation explicite de Matt et le snapshot Coolify/rollback avant publication #88. Après publication autorisée seulement, répéter le test navigateur et l'audit catalogue sur le SHA réellement servi, puis prouver les six portes métier.


## Rerun de stabilité — tête audit finale 562a919, 22:18 HNE
- [Run 49204300714](https://github.com/takatakca/pppmtl/actions/runs/49204300714), job 151368843075, **SUCCESS**; le candidat reste le SHA exact #88 `7c7ddeb67a328b00a54711225452eec24025d3c8`.
- Les 24 scénarios ont été rejoués et ont tous affiché PASS; `BROWSER_QA_PASS=24/24`, `isolated_network=loopback_only`. Aucune différence observée avec la première exécution. La limite sur le sélecteur de langue et l'absence de preuve LIVE demeurent.
- CI standard #90 sur la tête `562a919374f0cba741f0971e951fa0c9b1d9c40c` : [49204300740](https://github.com/takatakca/pppmtl/actions/runs/49204300740) SUCCESS 2/2.


## Rerun sur le head d'audit 771ecb10 — 22:21 HNE
- [Run 49204604671](https://github.com/takatakca/pppmtl/actions/runs/49204604671) SUCCESS; job 151369838227 affiche `BROWSER_QA_PASS=24/24`, candidat exact `7c7ddeb67a328b00a54711225452eec24025d3c8`, loopback-only.
- Les 24 scénarios ont tous repassé; limites inchangées : locale injectée, sélecteur non testé, aucune preuve production.
