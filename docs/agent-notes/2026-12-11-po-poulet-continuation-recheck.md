# Po Poulet — continuation recheck, 11 December 2026, 12:47 HNE

Continuation of PR #45 / previous Po Poulet checkpoints; no reset. Current public checks are read-only. This note records the latest main, branch, CI, deployment, public-directory evidence and exact owner/operator/admin tasks.


## Po Poulet — continuation audit 11 December 2026, 12:47 HNE

### Current GitHub state
- Latest `main`: `19db9634640fc46c8e32ca1d9c67794403c487ea`; exact push CI [48839963330](https://github.com/takatakca/pppmtl/actions/runs/48839963330) **SUCCESS, 2/2 jobs** (PostgreSQL tenant isolation/schema and typecheck/lint/tests/server build).
- The six commits added to main since `07a81de` are **documentation-only**, affecting eight docs/WORKLOG/audit paths. No application source, config or test file changed in this main delta.
- Before this reconciliation, Po Poulet PR #45 branch head was `6b234cd0bacb8f9091e751b1858af8d0bd4ab178`, exact-head CI [48834641461](https://github.com/takatakca/pppmtl/actions/runs/48834641461) **SUCCESS, 2/2**, and the direct compare latest main → branch was 14 ahead / 6 behind (merge base `07a81de`).
- This update synchronizes current main first-parent and the old PR head second-parent via a non-rewriting two-parent merge. Preserve both histories; no rebase, amend, squash or force-push.
- PR #45 remains OPEN / DRAFT / UNMERGED. GitHub currently reports `mergeable=false`, while its base SHA is still stale (`321c910e3dc623aacbae6a8c1e952a6261553c52`) and `changed_files=130`, inconsistent with the known direct documentation compare. Keep draft; do not merge on inconsistent API metadata.

### Public Po Poulet proof — read-only, 11 December
- [popoulet.ca](https://popoulet.ca/) still says “Notre nouveau site arrive bientôt”; the menu/order CTA links to [ON2GO Po Poulet](https://on2go.ca/restaurants/po-poulet/).
- The ON2GO detail directly opened today identifies Saint-Léonard at 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; says “Pas encore sur les applis de livraison : passez au comptoir”; and displays **09:00–21:00 every day**. It labels prices as counter prices, taxes extra, and says delivery apps have their own prices.
- The ON2GO homepage data date is **11 December 2026**; its Saint-Léonard section also displays **09:00–21:00** and lists Po Poulet as **Au comptoir seulement / À emporter**. ON2GO explicitly says its hours, menus and orders are published snapshot data to confirm with the restaurant. This proves the current public display, not verified real-time opening status, an accepted online order, or delivery app activation.

### Source / owner gates
- Current source, tests and brand docs keep Po Poulet at Saint-Léonard only; tests expect exactly `["st-leonard"]`, and DoorDash `27982486` is excluded.
- Source/test schedule remains **11:00–23:00**, while latest opened ON2GO displays **09:00–21:00**. **Matt must confirm the actual daily hours at 5839 Rue Jean-Talon E in writing** before any source or listing change.
- DoorDash `34494017` remains `live:false`; its source note describes an inactive Hochelaga Po Poulet store intended to become the Jean-Talon store. This note is not approval. **Matt must confirm whether `34494017` is the exact authorised Po Poulet merchant/store ID or provide the exact correct ID.** `32501399` belongs to separate Poulet Poulet; `27982486` remains prohibited. Do not edit or activate any listing.

### Deployment / Drive
- Latest Coolify GitHub Actions fallback [48840091867](https://github.com/takatakca/pppmtl/actions/runs/48840091867) completed with deploy job **SKIPPED**. This workflow is a conditional fallback, not proof of native Coolify success or failure. Native deployment/release, served revision and readiness remain unverified.
- **Operator next action:** provide a sanitised, strictly read-only dossier mapping `popoulet.ca` and `www.popoulet.ca` to the native app/resource, current served commit SHA, GET-only health/readiness response, and latest native Coolify release/log state. No credentials, secrets or customer data; no restart/deploy.
- Google Drive plugin discovery still returns `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive action tools are available. No Drive note was read, written or synced. **Workspace admin next action:** restore/install the connector; only then copy this audit into the existing Po Poulet Drive record and verify by read-back. Do not claim a sync.

### Exact remaining actions
1. **Matt / owner:** confirm in writing actual daily hours and exact approved DoorDash merchant/store ID (whether `34494017` or another exact ID). Until then, keep current hours and marketplace flags unchanged.
2. **Coolify operator:** supply the redacted GET-only host/app mapping, served SHA, readiness/health and latest native release state. No deploy/restart.
3. **Workspace admin:** restore Google Drive availability, then update the existing Po Poulet Drive record and verify read-back.
4. **Merchant E2E:** no order, checkout, payment or refund was attempted. Any later E2E must be separately authorised and sandbox/no-charge; never create a paid/live order.
5. **PR #45:** verify current API base/diff presentation and exact-head CI after this synchronization; keep it DRAFT until the above gates and PR metadata inconsistency are resolved.

**Status: BLOCKED — NOT FINALIZED.** Main CI is green and public directory display is freshly checked, but actual owner hours/store identity, native runtime/deployment evidence, Drive restoration/sync and authorised non-paid merchant proof remain open. No purchase, order, payment, refund, listing/hour edit, DoorDash activation, deployment/restart, DNS/secret change, personal-data approval/sharing or email was performed.
