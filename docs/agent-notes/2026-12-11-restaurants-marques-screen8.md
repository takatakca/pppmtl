# Restaurants / marques — écran 8 — reprise 2026-12-11 06:46 EST

## Ordre
Reprise après le quota GitHub 403 du 2026-12-10. Chat mode uniquement. Aucun Work/Codex, aucun reset de quota, aucun achat/paiement, aucune reconnexion Google Drive, aucun courriel.

## Sources relues
- QUADROHOLDING issue #10 — checkpoint restaurants/marques.
- Source commune `pppmtl/src/config/brands.ts`.
- `src/components/franchise/brand-footer.tsx`.
- Notes GitHub et audits des marques (OOEUF, Pi Pita, Café Bolon et plateforme commune).
- Google Drive a demandé une autorisation/reconnexion le 2026-12-11; refusée conformément à l'ordre de Matt. Aucun contenu Drive lu ou écrit dans cette rotation.

## Correctifs déterministes appliqués sur main
1. Commit `07fe6665a400f48c0877397f157d1ff4b4f9236d` — `src/config/brands.ts`
   - retire Hochelaga des vitrines actives générées par le helper `both()` et de la liste des cuisines actives;
   - garde le registre central Hochelaga dans `KITCHENS` pour que le statut temporairement fermé puisse continuer d'exister hors des vitrines actives;
   - retire aussi Hochelaga de PPP et Po Poulet comme cuisine de marque active;
   - corrige les descriptions de marque pour ne plus annoncer Hochelaga comme cuisine active;
   - masque les liens livraison prouvés indisponibles lors de l'audit LIVE du 2026-12-10: OOEUF Uber + DoorDash, Pi Pita Uber, Café Bolon Uber, Mythos & Go Uber, Nutrition Shake Uber, Poulet Poulet/Express DoorDash;
   - conserve les liens non prouvés inactifs (p. ex. Nutrition Shake DoorDash actif).

2. Commit `c066aeb645d649c5bb84248e8fc4af03edb6681c` — `src/components/franchise/brand-footer.tsx`
   - ajoute Aide / Help / Ayuda;
   - ajoute Confidentialité / Privacy / Privacidad;
   - ajoute Suppression des données / Data deletion / Eliminación de datos;
   - les routes légales existantes `/privacy.html`, `/data-deletion.html` et `/help` sont réutilisées;
   - le sélecteur de langue FR/EN/ES existant reste le contrôle unique du footer.

## CI / déploiement
- CI du commit final: GitHub Actions run 48776785537 (PPPMTL CI), déclenché sur push; statut au dernier contrôle: pending.
- Le workflow `.github/workflows/deploy-coolify.yml` est conditionné à une CI verte et à `PPPMTL_DEPLOY_VIA_ACTIONS=true`; sinon Coolify peut déployer via son GitHub App natif. Aucun déclenchement manuel, achat, secret ou reset effectué.
- Contrôle LIVE final à refaire après CI/déploiement: pages de marque, absence Hochelaga actif, absence liens inactifs, FR/EN/ES, aide/confidentialité, /healthz et SHA servi si exposé.

## Décisions propriétaire — laissées intactes
- `inntime.ca`: ne pas réaffecter la boutique de gâteaux sans décision Matt.
- Délices d'Aden: ne pas écraser les coordonnées publiques spécifiques sans confirmation d'identité par Matt.
- Domaines à acheter/renouveler: aucun achat; autorisation propriétaire requise séparément.

## État
SOURCE CORRIGÉE SUR MAIN. CI / déploiement / validation LIVE finale encore à certifier. Drive bloqué par reconnexion requise et non contourné par une connexion.
