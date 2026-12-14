# PPP successor — slot 1/15 — angle A: notes, repository, PRs and CI

Date: 14 December 2026 (America/Toronto)
Repository: [`takatakca/pppmtl`](https://github.com/takatakca/pppmtl)
Claim branch: `docs/ppp-angle-a-slot-1-15-20261214`
Branch was based on current main `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`.
Status: **NON FINALISÉ — verification-only audit; documentation-only claim branch.**

## Claim and overlap check

This pass claims **successor slot 1/15, angle A — GitHub continuity notes, repository state, PR inventory, CI-by-SHA, workflows, dependency and release metadata**. The checked GitHub handoff/status/queue/worklog notes and all 263 comments returned for issue #37 (pages 1–3) showed no explicit prior “angle A / slot 1/15” claim.

A parallel successor recheck exists at [issue #37 comment 7700871637](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7700871637). It already records the current public LIVE, catalogue, hydrated browser and Coolify-gate state. This angle did **not** rerun or duplicate those checks. Existing work scopes also include PR #98 (hydrated browser), #90 (catalogue/deep-link GET), #92 (combined candidate acceptance), #94 (franchise copy), #95 (storefront/cart guard), and #96 (already merged). None of those branches or PRs were altered.

## Ten independent read-only verification cycles

1. **Identity / repository recovery:** connected GitHub identity `takatakca`; repository `takatakca/pppmtl` is public and accessible; default branch is `main`.
2. **Canonical note review:** read `AGENT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_QUEUE.md`, `DECISIONS.md` and `WORKLOG.md`. Main's handoff/status/queue surfaces contain GoogleAds/OOEUF-led entries; the newer PPP-specific P0 continuity material is on the divergent, unmerged PR #97 branch. Notes are mixed across scopes and need reconciliation.
3. **Drive availability reconciliation:** Library search returned no matching PPP note. Plugin discovery currently reports Google Drive `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`, and no Drive connector tool was exposed. A different issue #37 comment reports Drive updated/read back in that other session; that is not reproducible here. **No Drive read/write/sync is claimed by this pass.**
4. **Default branch / exact SHA / protection:** latest ref and branch lookup show `main` at `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`. Branch API reports `protected=false`; repository rulesets endpoint returned `[]`. The dedicated protection endpoint returned verbatim: `403 Resource not accessible by integration`. Required-check protection details therefore remain unverified.
5. **PR #97 documentation-branch compare:** #97 is OPEN / DRAFT / UNMERGED at head `4cfde15685c327f365f91ae3c73f652f74fadccc`, base `97c65d2e821c1a2b92012da0aa7b48d7afa78c63`. Direct comparison with current main `c7b0e57...`: **DIVERGED, 109 commits ahead / 28 behind**, merge base `97c65d2...`, exactly eight documentation paths. No exact-head workflow run was returned for #97 head in either push or pull_request queries. Do not merge this branch blindly; refresh and reconcile against current main first.
6. **Open PR and merge inventory:** #96 is CLOSED / MERGED at `e3681d5881a2e3fa691f45988eda38ff341c79b9`. Relevant open Draft PRs include #97 (docs), #98 (LIVE browser audit), #99 (OIDC/auth redirect guard), #95 (cart/storefront guard), #94 (trilingual franchise copy), #92 (combined acceptance), #90 (catalogue GET audit), #91 (location-aware entry), #89 (docs/competitor audit), #88 (Clover categories), #85 (privacy/Loi 25), #83 and #79. #45 is Po Poulet and #84 is Pi Pita; they are outside this project angle.
7. **Current-main exact CI:** [49299355648](https://github.com/takatakca/pppmtl/actions/runs/49299355648) is completed SUCCESS on exact `main` SHA `c7b0e57...`; both “Typecheck, lint, tests and server build” and “PostgreSQL schema and tenant isolation” jobs are SUCCESS. Safe configuration diagnostic [49299355553](https://github.com/takatakca/pppmtl/actions/runs/49299355553) is also SUCCESS on that exact SHA.
8. **PR CI-by-head:** #98 head `a53ee34dbd60b6b57e9636aac2fa9d5261b90624` has [CI 49294472933](https://github.com/takatakca/pppmtl/actions/runs/49294472933) SUCCESS 2/2, but its companion [transport + hydrated browser run 49294472877](https://github.com/takatakca/pppmtl/actions/runs/49294472877) FAILED in both jobs. Issue #37 comment 7700871637 records 12/48 browser cases. Older exact heads for open #95/#94/#92/#99 have successful CI runs [49225774287](https://github.com/takatakca/pppmtl/actions/runs/49225774287), [49223740597](https://github.com/takatakca/pppmtl/actions/runs/49223740597), [49219531555](https://github.com/takatakca/pppmtl/actions/runs/49219531555), [49274744070](https://github.com/takatakca/pppmtl/actions/runs/49274744070). These are exact-head results at those listed SHAs, not proof for later modifications or production.
9. **Issue / parallel work reconciliation:** issue #37 remains OPEN as the PPP Pizzeria continuation parent. All 263 comments across pages 1–3 were checked; latest comment [7700871637](https://github.com/takatakca/pppmtl/issues/37#issuecomment-7700871637), dated 14 December 2026 13:41 UTC, already performs the parallel LIVE successor recheck. Its work was left untouched. No exact A/1-of-15 claim was found in the notes or issue comments inspected.
10. **Workflow / dependency / release signals:** read `.github/workflows/ci.yml`, `deploy-coolify.yml`, `mobile.yml`, `ppp-integrated-browser-qa.yml`, and `ppp-coolify-config-diagnostic.yml`. CI performs frozen Bun install, Nitro build, TypeScript, lint, app/mobile logic tests, and PostgreSQL 16 migrations/isolation tests (0001–0004) in an ephemeral CI service; this does not certify production DB. Deploy fallback is opt-in only after successful main push CI when `PPPMTL_DEPLOY_VIA_ACTIONS == 'true'` and requires both webhook/API-token secrets. Latest safe diagnostic reports the fallback false/unset, both secrets missing, and native Coolify not exposed to Actions; no deployment request was made. Root `package.json` and `bun.lock` are present; mobile package is Expo SDK 57 / React Native 0.86.3. The native build workflow creates test/debug Android APK/AAB and iOS simulator artifacts, not a store release. GitHub Releases API returned an empty list; tag-list endpoint returned a connector HTTP 400 and could not be verified.

## Exact reconciled state

- **main:** `c7b0e57e6900cb9d60186d2e18b7bbec87a8164e`; exact CI [49299355648](https://github.com/takatakca/pppmtl/actions/runs/49299355648) SUCCESS 2/2.
- **Latest main delta from 3f86496:** one documentation-only commit `c7b0e57...`, changing `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, and adding a GoogleAds correction note; no PPP application files changed in this delta.
- **Application merge:** PR #96 merged normally at `e3681d5881a2e3fa691f45988eda38ff341c79b9`; merge is not equivalent to production deployment.
- **PR #97:** OPEN/DRAFT/UNMERGED; head `4cfde156...`, base `97c65d2...`; diverged 109 ahead / 28 behind, docs-only across eight paths; current exact-head CI not returned.
- **PR #98:** app CI SUCCESS; transport and hydrated browser audit FAILED. Existing latest parallel evidence is referenced above and was not rerun.
- **Protection:** main `protected=false`, rulesets empty, dedicated protection request denied (403).
- **Google Drive:** disabled by admin in this session; no Drive sync completed.
- **Production:** remains NON FINALISÉ. This angle did not independently revalidate runtime, catalogue, checkout, Coolify deployment, merchant settings or the six operational attestations.

## Successor queue

1. Reconcile the eight PR #97 documentation paths against current main `c7b0e57...`; preserve history and do not merge the stale branch blindly. Obtain an exact-head CI result for the refreshed docs candidate.
2. Keep the failed transport/browser evidence within PR #98's existing scope; no duplicate live run from this angle.
3. Obtain an authorized, redacted, strictly read-only operator snapshot of Coolify application/branch/mode, active revision/image digest, readiness, deployment events and rollback. Do not enable fallback while native auto-deploy status is unknown.
4. Matt must expressly approve the exact release SHA and rollback plan; no approval is assumed.
5. Keep the six production proofs open until supported by authorized existing evidence: PostgreSQL/RLS/backup-restore; durable Clover order/payment; signed webhook/replay; refund reconciliation; exactly-once kitchen print/recovery; pre-existing delivered SMTP trace.
6. Workspace admin must restore Google Drive access before any Drive read/write/read-back; do not claim the other session's sync as this pass.
7. GitHub admin should protect `main` and configure required checks.

## Non-actions

No application code edits; no main-branch push; no PR changes; no Coolify login, write, deployment or restart; no DNS/secret/database/merchant/provider changes; no order, purchase, payment, refund or email; no reset, disconnection or logout; no changes to `inntime.ca` or unrelated projects.

**Verdict: NON FINALISÉ.** This note records the angle claim and the repository evidence only; it is not release approval or production certification.
