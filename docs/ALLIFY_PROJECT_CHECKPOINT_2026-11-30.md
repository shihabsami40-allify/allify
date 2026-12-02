# ALLIFY project checkpoint — 2026-11-30

Updated: 2026-11-30 (Bangladesh time)

## Verified repository baseline

- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`.
- Verified main head: `3374d2504ab55c88f132481ca214ff71708c5f16` — `Fix seller product spacing and keep save actions visible (#121)`.
- PR #3 is **MERGED** according to live GitHub metadata (merge commit `ca62b4efc4bcd6552ea35c7c04494f9384db7e9c`). Its historical body contains stale status text; live metadata is authoritative.
- PR #121 is **MERGED** (merge commit equals current main head).
- Main branch metadata still reports `protected: false`; no branch-protection or ruleset settings were changed.
- PR #109 remains open, but its branch is now **3 commits ahead and 12 behind** current main (diverged). Do not merge it or assume its old checkpoint head is current. The live PR head is `3ecf2c4b35a9fbd1fbdf4a19b35828eae7e1c839`; its checkpoint on the branch records a different historical head. Reconcile only after reviewing the current PR diff against main.
- Other older open PRs include #48, #56, #76, #77 and #6. Do not merge stale or duplicate branches automatically.
- New PR #122 is **OPEN, mergeable, not merged**, based directly on current main.

## Current run improvement — seller category picker accessibility and QA

Branch: `qa/seller-category-picker-a11y-2026-11-30`

Changes:
- Updated `src/components/SellerCategoryPicker.tsx`:
  - Search control now uses native `type="search"` and `autoComplete="off"`.
  - Both browse-list and search-result category buttons expose the selected state with `aria-pressed`.
  - Replaced the previous `aria-current` use on a selectable category button with the appropriate pressed state.
- Added `src/test/seller-category-picker.test.tsx`:
  - Nested category drill-down and selected leaf state.
  - English-name search and selected result state.
  - Accessible back-navigation control.
  - Hidden form field receives the selected category ID.
- Added the new test file to the focused `bun run lint` command in `package.json`.

## Exact commit and verification evidence

- Component accessibility commit: `9fcb593b540aecd340dc878ea819f5521474ab10`.
- Component test commit: `1c3ae734065884f2a37f63003f8265ea80856238`.
- Latest branch head: `a95c7c60223acfa73f9c8fbbd42cc010206d933f`.
- PR #122: https://github.com/shihabsami40-allify/allify/pull/122
- Final GitHub Actions run [46342321590](https://github.com/shihabsami40-allify/allify/actions/runs/46342321590) completed **SUCCESS**:
  - Dependency installation: passed.
  - ESLint: passed.
  - Application build: passed.
  - Vitest: **9 test files, 109 tests passed**.
- Exact-head Vercel Preview deployment [dpl_7WdDWm9U3TnXZDyPZJL3wt6zqSnW](https://vercel.com/allify/allify-chattogram/7WdDWm9U3TnXZDyPZJL3wt6zqSnW) is **READY**:
  - Preview URL: https://allify-chattogram-6g3j9cd1x-allify.vercel.app
  - Source commit: `a95c7c60223acfa73f9c8fbbd42cc010206d933f`.
- Vercel Preview Comments check is SUCCESS with zero unresolved feedback.
- Branch comparison: current `main` is the exact merge base; PR branch is 3 commits ahead and 0 behind.
- PR #122 remains unmerged.

## Main CI and deployment status observed

- Main head `3374d2504ab55c88f132481ca214ff71708c5f16` has successful GitHub Actions:
  - [Build check 46225348662](https://github.com/shihabsami40-allify/allify/actions/runs/46225348662) — SUCCESS.
  - [Cloudflare deploy workflow 46225348626](https://github.com/shihabsami40-allify/allify/actions/runs/46225348626) — SUCCESS.
- Current Vercel Production deployment was observed READY on main:
  - Deployment `dpl_9jfGAhSUsfmMcV2ngSqBELdFyHXP`.
  - Domain: https://allify-chattogram.vercel.app
  - Source commit: `3374d2504ab55c88f132481ca214ff71708c5f16`.
- The exact PR #122 Vercel Preview is separate from Production. This run did not promote a deployment, change a Production alias, or perform a Production deployment.

## Source-of-truth and Production blockers

### Lovable published source

- Project ID: `123f5b35-4f29-4afa-8018-2e20465d2648`.
- Last known published snapshot: `24740138edea698f794c036b3b126c274fed3d6c`, last edited 2026-11-20.
- Last known project state: `needs_attention / out_of_credits`.
- The published checkout is demo-only and uses local demo-order behavior; GitHub main uses authenticated Supabase `place_order` RPC. Do not overwrite either source automatically.

### Configured Production Supabase

- Exact configured Production reference: `htsvvotamlxlkncksssq`.
- Owner-authorized read-only project access remains unavailable/permission denied.
- Accessible refs `onqadpqdontbdvecnvby` and `ltwobqpgxmkeylmpkogq` are different projects and must not be substituted.
- No verified restorable full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Production schema/RLS/grant preflight, live email/redirect verification, and signed-in Buyer/Seller/Admin E2E against the exact Production project remain blocked.

## Remaining release gates and next safe priorities

1. Continue signed-in/isolated Buyer, Seller and Admin E2E coverage, including mixed-vendor checkout, duplicate retries, cancellation and stock restoration.
2. Expand Seller product creation, category assignment, image upload and store-management QA.
3. Expand Admin seller approval, suspension/removal and order-management authorization tests.
4. Complete mobile keyboard, screen-reader and focus QA for category, product, cart and checkout flows.
5. Review RLS, Storage policies and role-based access on an authorized isolated test environment; do not infer Production state from test projects.
6. Review and reconcile the stale PR #109 branch against current main; do not merge automatically.
7. Obtain owner-authorized read-only access to the exact configured Production Supabase project, then verify a full restorable database backup and separate Storage-object export with restore evidence before any Production action.
8. Reconcile Lovable and GitHub only after a deliberate owner-approved source-of-truth decision and restored Lovable editing access.
9. Consider enabling main branch protection with required CI checks and review; current main is unprotected. No settings were changed in this run.

## Safety

- No Production database write, migration, Storage mutation, Production deployment/alias change, PR merge, billing/paid-plan change, credential/secret creation or publication, or external customer/vendor contact was performed.
- No secrets or credentials are recorded in this checkpoint.
- Repository-only work can continue without owner action.
- Before Production-specific verification or release, the owner must authorize read-only access to the exact configured Production Supabase project and verify restorable database and Storage backups. Never send credentials in chat.


## Additional external check observed after the initial checkpoint commit

- On code head `a95c7c60223acfa73f9c8fbbd42cc010206d933f`, the Cloudflare external check `Workers Builds: allifychattogram` completed **FAILURE**:
  - Check run: https://github.com/shihabsami40-allify/allify/runs/141597308980
  - Build ID: `d9f62602-9b44-436a-9abe-a5dd712784a7`.
  - Cloudflare dashboard build URL: https://dash.cloudflare.com/4b96d88f2075ae1bbe15c5261698d84e/workers/services/view/allifychattogram/production/builds/d9f62602-9b44-436a-9abe-a5dd712784a7
- The dashboard log URL was attempted through the available browser/web access but was not accessible; no Cloudflare connector is available. The failure reason is therefore **unverified / blocked**, not guessed.
- This external Cloudflare check is distinct from the passing GitHub Actions build and the READY Vercel Preview. Main's own Cloudflare deploy workflow on main head `3374d2504ab55c88f132481ca214ff71708c5f16` completed SUCCESS; do not infer that this clears the separate PR Preview check.
- Checkpoint revision `962d7cf8e23c22c6aa3de14532364751c2146c34` also completed GitHub Actions [46342452091](https://github.com/shihabsami40-allify/allify/actions/runs/46342452091) with 9 test files and 109 tests passed, and its exact-head Vercel Preview was READY.
- Next safe action: keep PR #122 unmerged; diagnose the Cloudflare failure only when authorized build logs are available, while continuing repository-only QA.
