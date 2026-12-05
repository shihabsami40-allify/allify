# ALLIFY Project Checkpoint — 2026-12-03

Updated: 2026-12-03 (Bangladesh time)

## Live repository baseline (verified this run)

- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`.
- Exact main head: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Main commit status: SUCCESS; Vercel status target points to the Production deployment for that exact commit.
- PR #3: CLOSED and MERGED according to live GitHub metadata (merged 2026-11-24). Its historical body contains stale contradictory status prose; live metadata is authoritative.
- Repository visibility: public; default branch: main.
- No branch-protection configuration was changed.

## Current workstream — seller banner display

- Active candidate: PR #126, https://github.com/shihabsami40-allify/allify/pull/126.
- Branch: `fix/store-banner-full-visibility-2026-12-02`.
- Head before this checkpoint: `ddaa04d58ca602a529e2379a83369f0af694c225`.
- PR status at verification: OPEN, DRAFT, unmerged, mergeable; 4 commits, 5 files changed.
- Shared component: `src/components/StoreBannerDisplay.tsx`; used by directory cards, public storefront and seller dashboard preview.
- Component tests: `src/test/store-banner-display.test.tsx`, four cases.
- Exact checkpoint-head GitHub Actions before this documentation update: run [46793497436](https://github.com/shihabsami40-allify/allify/actions/runs/46793497436), SUCCESS; 9 test files / 110 tests.
- Exact checkpoint-head Vercel Preview before this documentation update: [dpl_DmQZuTMqbkLtGUzDJGG5CvC66Wqp](https://vercel.com/allify/allify-chattogram/DmQZuTMqbkLtGUzDJGG5CvC66Wqp), READY at https://allify-chattogram-9h8egb40m-allify.vercel.app.
- Vercel Preview Comments status was SUCCESS.

## Additional QA finding from source inspection

- The component's image `onError` handler hides the failed image element.
- When a non-empty but unreachable `src` was supplied, the fallback text branch was not rendered because fallback text is currently conditional on the absence of a source URL, not on image load failure.
- The gradient frame remains, but the intended fallback label can be absent for a broken image URL.
- Follow-up: render a resilient fallback on image load failure and add a regression test. Keep the component accessible and avoid retry loops. This is a repository-only improvement and does not require Production access.
- Interactive visual QA with actual portrait, square and wide uploads on mobile and desktop remains outstanding. A READY deployment and component unit tests do not establish visual correctness.

## Other open candidates and reconciliation

- PR #126 remains the active banner candidate; do not merge automatically.
- PR #123 (public catalog performance), #124 (earlier banner implementation), #122 (seller category accessibility), and #109 (checkout idempotency) remain open candidates requiring fresh diff review/reconciliation against main before any merge.
- PR #123 has prior recorded divergence (18 ahead / 9 behind at the 2026-12-02 checkpoint); re-check before acting.
- PR #124 and #122 also have recorded divergence; do not revive stale branches without reviewing their full diffs.
- PR #109's checkout idempotency work remains separate from older stale PR #48. No PR merge is authorized in this workflow.

## Production and source-of-truth blockers

- Configured Production Supabase ref: `htsvvotamlxlkncksssq`; read-only project lookup remains denied to the connected identity.
- Accessible refs `onqadpqdontbdvecnvby` and `ltwobqpgxmkeylmpkogq` are not substitutes for the configured Production ref.
- No verified restorable full Production database backup, separate Storage-object export, or restore rehearsal is available.
- Lovable published snapshot: `24740138edea698f794c036b3b126c274fed3d6c`, last edited 2026-11-20; project state previously reported `needs_attention / out_of_credits`.
- Lovable's published checkout remains demo-only while GitHub's checkout uses the authenticated `place_order` RPC. Do not overwrite either source without an explicit source-of-truth decision and authorized editing access.

## Next safe priorities

1. Fix the broken-image fallback behavior in `StoreBannerDisplay` and add a regression test; rerun CI and exact-head Preview.
2. Perform interactive mobile/desktop visual QA using portrait, square and wide banners; verify store name/logo visibility and no horizontal overflow.
3. Reconcile catalog performance and checkout candidates onto current main only after full diff review and fresh branch comparisons.
4. Continue isolated Buyer checkout/order lifecycle tests, Seller product/image/store tests, and Admin authorization tests.
5. Review RLS/Storage policies only on an explicitly identified, authorized isolated test project.
6. Keep Production release blocked until owner-authorized read-only access to the exact configured Production project and verified restorable database + Storage backups are available.

## Safety record

- No Production database or Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret operations, or external customer/vendor contact.
- No secrets or credentials are recorded.
- Repository-only documentation and QA work is safe to continue without owner action.


## Follow-up run — 2026-12-04: broken banner fallback

- Implemented an explicit image-load failure state in `src/components/StoreBannerDisplay.tsx`.
- A non-empty but unreachable banner URL now switches to the supplied fallback text after the image `onError` event; it no longer leaves only an empty gradient frame.
- Added a regression test in `src/test/store-banner-display.test.tsx` that fires an image error and verifies the fallback appears and the broken image is removed.
- Component commit: `74af64d77f959c9452a0b4d6daac984de4b3cb35`.
- Test commit / current branch head: `8af6ac9c760a6dc01e52a9782a088881e1105cae`.
- Verification is pending for this exact head: GitHub Actions and Vercel Preview have not yet reported final results at checkpoint creation.
- The previous run's CI and Preview records apply to the prior checkpoint head only; they are not evidence for this follow-up commit.
- Browser-based visual QA for portrait, square, and wide real uploads remains outstanding.
- No Production resources, database, Storage, deployment aliases, secrets, billing, or customer/vendor communications were changed.
