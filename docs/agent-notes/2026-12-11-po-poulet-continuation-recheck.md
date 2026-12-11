# Po Poulet — continuation recheck (2026-12-11, 12:14 HNE)

This audit continues the existing Po Poulet work; it is not a reset. All public checks below were read-only. The documentation sync is a non-rewriting two-parent merge: current `main` is parent one and the previous Po Poulet PR head is parent two.


## Po Poulet — continuation checkpoint, 11 December 2026, 12:14 HNE

- Latest `main`: `07a81de39dd5f0c28af99d144a74cd3ee569e131`; exact push CI [48832971705](https://github.com/takatakca/pppmtl/actions/runs/48832971705) completed **SUCCESS, 2/2 jobs**.
- Latest main contains two commits beyond the previous Po Poulet merge base `e19357be5aa6b7ab688fc6dce7558862b6f5b95a`, and that delta is documentation-only: `WORKLOG.md` plus `docs/agent-notes/2026-12-11-ppp-finalization-live-followup.md`.
- Pre-sync PR #45 head: `e8d9a08130fc1337774e4e994bc24e0f3cd63a68`; exact-head CI [48832342851](https://github.com/takatakca/pppmtl/actions/runs/48832342851) **SUCCESS, 2/2**. Direct compare latest main → prior PR head: **13 ahead / 2 behind**, merge base `e19357b`, seven changed paths and all seven are documentation. The branch was reconciled without rewriting history: this checkpoint is contained in a two-parent merge commit whose first parent is the latest `main` and whose second parent is the previous PR head. No rebase, amend, squash or force-push.
- PR #45 remains **OPEN / DRAFT / UNMERGED**. The API responses disagree on `mergeable` (one reports false, another true); the REST snapshot still shows stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and `changed_files=129`, which do not match the direct seven-document compare. Refresh PR metadata after the branch sync; do not merge this PR as part of this checkpoint.

### Fresh public proof — read-only
- [popoulet.ca](https://popoulet.ca/) still says the new website is coming soon; its “Voir le menu et commander” CTA opens [ON2GO Po Poulet](https://on2go.ca/restaurants/po-poulet/).
- The ON2GO detail identifies Po Poulet as Saint-Léonard at 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; it says “Pas encore sur les applis de livraison : passez au comptoir” and displays daily hours **09:00–21:00**. It labels prices as counter prices, taxes extra, and says app prices can differ. The detail page's data date is 10 December 2026 and it explicitly tells readers to confirm hours, menu and orders with the restaurant.
- ON2GO homepage data date is 11 December 2026 and its Saint-Léonard list also shows **09:00–21:00** and Po Poulet as **counter-only / takeout**. This proves current public display only; it does not prove guest checkout, an accepted online order, delivery-app activation, or native deployment.

### Source and merchant gates
- Current source/test/docs scope Po Poulet to Saint-Léonard only; the test expects exactly `["st-leonard"]`, and brand docs exclude DoorDash `27982486`.
- Source/test schedule remains **11:00–23:00**, conflicting with ON2GO's latest displayed **09:00–21:00**. Do not change hours until Matt confirms the actual daily schedule for 5839 Rue Jean-Talon E in writing.
- DoorDash `34494017` remains `live:false`; its source note describes an inactive Po Poulet Hochelaga store intended to become the Jean-Talon Po Poulet. That note is not merchant approval. Matt must confirm whether `34494017` is the exact authorised Po Poulet store ID or provide the correct ID. `32501399` belongs to separate Poulet Poulet; `27982486` remains excluded. Do not activate or edit a listing.

### Deployment and Drive
- The Coolify GitHub Actions fallback [48833249935](https://github.com/takatakca/pppmtl/actions/runs/48833249935) and [48833094931](https://github.com/takatakca/pppmtl/actions/runs/48833094931) both completed **SKIPPED**. The workflow is a conditional fallback; SKIPPED is not proof of native Coolify success or failure. Native deployment logs, served revision and current readiness remain unverified.
- Operator next action: provide a sanitised, strictly read-only dossier identifying the `popoulet.ca` / `www.popoulet.ca` host-to-app mapping, current served commit SHA, GET-only `/healthz` or readiness response, and latest native Coolify release status. No credentials, customer data, or writes.
- Main `docs/PROJECT_STATUS.md` still records Google Drive as `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. No Drive connector was available in this session; no canonical Drive note was read, written or synced. Do not retry while disabled. Workspace admin must restore/install the connector, after which the existing Po Poulet project note can be updated and read back.

### Exact blockers and next actions
1. **Matt / owner:** reply in writing with actual daily operating hours for 5839 Rue Jean-Talon E and confirm the exact authorised DoorDash merchant/store ID (whether `34494017` or another exact ID). Until then, retain source hours and all listing flags unchanged.
2. **Coolify operator:** provide the redacted read-only host/app mapping, served SHA, readiness/health and native release status described above. No deploy/restart.
3. **Workspace administrator:** restore Drive availability; then copy this audit to the existing Po Poulet Drive record and verify read-back. No sync before restoration.
4. **Merchant E2E:** no transaction or checkout was attempted. Any further end-to-end proof must be separately authorised and sandbox/no-charge; it must not create a paid/live order.
5. **PR:** refresh PR #45 API presentation after the branch sync, retain DRAFT, and do not merge until owner/operator gates and the exact-head CI are rechecked.

**Status: BLOCKED — NOT FINALIZED.** CI is green, but production runtime/deployment, owner-confirmed hours and merchant identity, Drive sync, and an authorised non-paid merchant proof are not complete. No purchase, order, payment, refund, listing/hour edit, DoorDash activation, deploy/restart, DNS/secret change, customer-data approval/sharing or email was performed.

