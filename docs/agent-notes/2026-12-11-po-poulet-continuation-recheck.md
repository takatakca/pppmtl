# Po Poulet — continuation recheck, 11 December 2026, 13:14 HNE

Continues the existing Po Poulet PR #45 work; no reset. All public pages were opened read-only. This note lists the current owner/operator/admin blockers and exact next actions.


## Po Poulet — continuation audit, 11 December 2026, 13:14 HNE

- Current main at checkpoint: `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`. Its exact CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) was **IN PROGRESS** on the last check; previous main `9768779` CI [48843409990](https://github.com/takatakca/pppmtl/actions/runs/48843409990) completed SUCCESS 2/2. Latest delta `9768779` → `9f1d13e` is one commit with six changed paths, all documentation/WORKLOG; no application source/config/test files changed.
- Before latest-main sync, Po Poulet PR #45 branch was `ba49cb56d0d5c0fbf5d42eb6f0b75fcfaabbf55c`; exact-head CI [48841595919](https://github.com/takatakca/pppmtl/actions/runs/48841595919) SUCCESS 2/2. Its branch was 16 ahead / 4 behind `9768779` before the current main doc-only commit. The next merge keeps latest main first parent and previous PR head second parent, without rebase/amend/squash/force-push.
- PR #45 is OPEN / DRAFT / UNMERGED; stale API base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and changed-file count `130` are inconsistent with direct documentation-only compare. Keep draft; do not merge until the new-head CI and API presentation are reconciled.

### Public proof — read-only
- [popoulet.ca](https://popoulet.ca/) still says “Notre nouveau site arrive bientôt”; its menu/order CTA opens [ON2GO Po Poulet](https://on2go.ca/restaurants/po-poulet/).
- The directly opened ON2GO detail identifies Po Poulet as Saint-Léonard, 5839 Rue Jean-Talon E, Montréal QC H1S 1M4; says “Pas encore sur les applis de livraison : passez au comptoir”; and displays daily hours **09:00–21:00**. It marks prices as counter prices, taxes extra; delivery apps have their own prices.
- ON2GO page data date is **11 December 2026** and the detail explicitly says its published hours, menu and orders must be confirmed with the restaurant. This is current public directory display evidence, not real-time open status, accepted online checkout, delivery-app activation or native deployment proof.

### Owner / merchant / source blockers
- Current source/tests/docs scope Po Poulet to Saint-Léonard only; the test expects exactly `["st-leonard"]`; DoorDash `27982486` remains excluded.
- Source/test hours remain **11:00–23:00**, while ON2GO displays **09:00–21:00**. **Matt must confirm actual daily hours in writing** before any source/listing changes.
- DoorDash `34494017` remains `live:false`; its source note describes an inactive Hochelaga store intended to become Jean-Talon, not approval. **Matt must confirm whether `34494017` is the exact approved Po Poulet/Jean-Talon store ID or provide the exact correct ID.** `32501399` belongs to separate Poulet Poulet; `27982486` remains excluded. No listing edit/activation.

### Deployment / Drive
- Latest main fallback [48843547365](https://github.com/takatakca/pppmtl/actions/runs/48843547365) completed **SKIPPED**. This conditional GitHub Actions fallback does not confirm native Coolify success or failure. Native host/app mapping, served SHA, readiness and release logs remain unverified.
- **Coolify operator:** provide a sanitised strictly read-only dossier with `popoulet.ca` and `www.popoulet.ca` host/app mapping, current served commit SHA, GET-only `/healthz` or readiness and latest native release/log status. No credentials, secrets or customer data; no deploy/restart.
- Google Drive discovery confirms **`DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`**. No Drive action is available; no note read/written/synced. **Workspace administrator:** restore/install Drive, then update the existing Po Poulet Drive record and verify by read-back. No sync is claimed.

### Exact next actions
1. **Matt:** confirm actual daily hours at 5839 Rue Jean-Talon E and exact approved DoorDash merchant/store ID (`34494017` or a precise replacement); preserve source hours and marketplace flags until confirmation.
2. **Coolify operator:** provide the redacted host/app mapping, served SHA, GET-only health/readiness and native release/log state; no deploy/restart.
3. **Workspace administrator:** restore Drive availability, then sync the existing Po Poulet record and verify read-back.
4. **Merchant E2E:** no checkout or transaction attempted. Any E2E must be separately authorised and sandbox/no-charge; never create a paid/live order.
5. **PR #45:** recheck latest main, exact-head CI, direct compare and API base/diff metadata after sync; retain DRAFT until all external gates clear.

**Status: BLOCKED — NOT FINALIZED.** Previous current-main and PR-head CI are green, but the latest main CI was in progress at this checkpoint; owner hours/store ID, native runtime/deployment evidence, Drive restoration/sync and authorised no-charge merchant proof remain open. No purchase, order, payment, refund, listing/hour edit, DoorDash activation, deployment/restart, DNS/secret change, personal-data approval/sharing or email was performed.

## Final CI recheck — 11 December 2026, 13:16 HNE

- Current main remains `9f1d13ee0dd2c5eec858c9514f2efdb0bc117601`; exact main CI [48845083102](https://github.com/takatakca/pppmtl/actions/runs/48845083102) **SUCCESS 2/2**.
- Synced PR head remains `f412d3bbd98d9320c5796e15f360f24798bf8f8b`; exact CI [48845392825](https://github.com/takatakca/pppmtl/actions/runs/48845392825) has now completed **SUCCESS 2/2**. PostgreSQL schema/tenant isolation and typecheck/lint/tests/server build jobs both completed successfully.
- Direct compare remains **17 ahead / 0 behind**, merge base exactly current main; eight changed paths all documentation only.
- PR #45 remains OPEN / DRAFT / UNMERGED; GitHub API still reports stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and `changed_files=131`, unlike the eight-path direct compare. Keep draft; do not merge while API presentation and external gates remain open.
- Latest fallback [48845187268](https://github.com/takatakca/pppmtl/actions/runs/48845187268) **SKIPPED**; native Coolify state still not proved. Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no sync.
- Owner blockers unchanged: Matt confirms real hours (source/test 11:00–23:00 vs ON2GO 09:00–21:00) and exact approved DoorDash store ID (`34494017` remains inactive); operator supplies redacted native host/SHA/health/release read-only evidence; Workspace administrator restores Drive before sync/read-back.

**Result: exact main and PR CI green; documentation branch reconciled; Po Poulet not 100% LIVE certified pending external gates.** No merchant writes, paid/live order, purchase, payment, refund, deployment/restart, personal-data approval/sharing or email.

## Final verification after latest-main sync — 11 December 2026, 13:20 HNE

- `main` `b8641ade1fb31fc400a42c4bf929fc3604d2007b`: exact push CI [48845685129](https://github.com/takatakca/pppmtl/actions/runs/48845685129) **SUCCESS 2/2**.
- PR #45 head `979f26ff11cf345c0013d0de64497b8e380e6def`: exact-head CI [48845958242](https://github.com/takatakca/pppmtl/actions/runs/48845958242) **SUCCESS 2/2**. PostgreSQL schema/tenant isolation and typecheck/lint/tests/Nitro build jobs both passed.
- Current direct compare: **23 ahead / 0 behind**, merge-base exactly current main. The nine changed paths are WORKLOG, handoff/status/queue/deployment and four Po Poulet audit notes; no application source, config or test file changed.
- PR remains OPEN / DRAFT / UNMERGED. API reports `mergeable=true`, but stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and changed-file count `132` conflict with the nine-path direct compare. Do not merge until this API diff presentation is reconciled; retain draft.
- Latest Coolify fallback [48845946971](https://github.com/takatakca/pppmtl/actions/runs/48845946971) **SKIPPED**. Native Coolify deployment, served SHA, readiness and release logs remain unverified.
- Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive note was read, written or synced. Workspace administrator must restore/install connector, then update the existing Po Poulet record and verify read-back.
- Owner/operator gates remain: Matt confirms actual hours (source/tests 11:00–23:00 versus ON2GO 09:00–21:00) and exact DoorDash store ID (`34494017` stays inactive); operator supplies redacted read-only host/app mapping, served SHA, GET health/readiness and native release status; any E2E must be separately authorised and sandbox/no-charge.

**Result: GitHub documentation is synced and exact main + PR CI are green. Po Poulet is not 100% LIVE certified** because owner hours/store ID, native deployment/runtime proof, Drive restoration/sync and authorised no-charge merchant evidence remain outstanding. No purchase/order/payment/refund, listing/hour edit, marketplace activation, deploy/restart, DNS/secret change, personal-data approval/sharing or email.

## Final exact-head verification — 11 December 2026, 13:21 HNE

- Current main `b8641ade1fb31fc400a42c4bf929fc3604d2007b`: exact CI [48845685129](https://github.com/takatakca/pppmtl/actions/runs/48845685129) **SUCCESS 2/2**.
- Current PR #45 head `31923ec2b952045de6b902a12bf200bfc6bf9dc4`: exact CI [48846330267](https://github.com/takatakca/pppmtl/actions/runs/48846330267) **SUCCESS 2/2**. Both the PostgreSQL schema/tenant isolation job and the Nitro/TypeScript/lint/test build job passed.
- Direct compare: **29 ahead / 0 behind**, merge base exactly current main. Nine files differ, all documentation/WORKLOG; no source/config/test paths changed.
- PR #45 is OPEN / DRAFT / UNMERGED; GitHub API says `mergeable=true` but continues to report stale base SHA `321c910e3dc623aacbae6a8c1e952a6261553c52` and `changed_files=132`, inconsistent with the direct compare. Leave draft; do not merge until this presentation issue and the external gates are resolved.
- Latest Coolify fallback [48846402871](https://github.com/takatakca/pppmtl/actions/runs/48846402871) **SKIPPED**. Native Coolify deployment/served SHA/health/release remains unverified.
- Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive action is available, no note read/written/synced. Workspace admin must restore it, then update the existing Po Poulet record and verify by read-back.
- Matt must confirm actual hours (source/test 11:00–23:00 vs ON2GO public display 09:00–21:00) and exact authorised DoorDash store ID; `34494017` remains inactive; `32501399` is Poulet Poulet; `27982486` remains excluded.
- Coolify operator must provide sanitised read-only host/app mapping for popoulet.ca + www, served SHA, GET-only health/readiness and native release/log proof. Any E2E must be separately authorised and sandbox/no-charge.

**Result: GitHub docs branch aligned and exact current main + PR CI are green. Po Poulet is not 100% LIVE certified** until owner, native operator, Drive administrator and non-paid merchant-proof gates close. No purchase, order, payment, refund, source/listing/hour edit, DoorDash activation, deployment/restart, secrets/DNS change, personal-data approval/sharing or email.
