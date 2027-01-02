# ALLIFY Project Checkpoint — 2026-12-23

## Repository source of truth (verified 2026-12-23)
- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`; exact head: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`; exact head: `09491e822b6c3adff6fce0657ca54bc55774c499`.
- PR #3: closed and merged; live GitHub API reports `merged=true`, merged 2026-11-24 at `ca62b4efc4bcd6552ea35c7c04494f9384db7e9c`. Its PR description contains stale historical text saying it remains open; do not treat that text as current state.
- PR #126: open, draft, unmerged; head exactly matches candidate branch `09491e822b6c3adff6fce0657ca54bc55774c499`; base is current main `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`; 45 commits ahead, 0 behind; GitHub currently reports mergeable=true / mergeable_state=unstable. Do not merge without owner authorization.
- PR #123: open, draft, unmerged; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`; base `3374d2504ab55c88f132481ca214ff71708c5f16`, which is not current main. Reconcile its 18-commit candidate against current main before integration; do not merge automatically.

## Exact-head verification
- GitHub Actions workflow `ALLIFY build check`, run [50953130462](https://github.com/shihabsami40-allify/allify/actions/runs/50953130462), event `pull_request`, head `09491e822b6c3adff6fce0657ca54bc55774c499`: completed SUCCESS.
- Vercel Preview deployment [dpl_7wrfzjurkZWr2K1ANPH2ry4oq6s4](https://vercel.com/allify/allify-chattogram/7wrfzjurkZWr2K1ANPH2ry4oq6s4) is READY for exact head `09491e822b6c3adff6fce0657ca54bc55774c499`: https://allify-chattogram-90shelrpa-allify.vercel.app
- Preview is not Production. No production alias or deployment was changed.
- A separate deployment for commit `cba94ac1add4bc7e2cb69f179fd4a749dbde0981` is also READY, but the verified branch/PR head remains `09491e82...`; do not conflate deployment history with current Git ref.

## Code/test source review
- Re-read `src/lib/order-transitions.ts` and `src/test/order-transitions.test.ts` at the exact candidate head.
- Own-property guard for the transition map is present.
- Regression tests reject inherited keys `constructor`, `toString`, and `__proto__`, alongside invalid, skipped, backward, no-op, and terminal-state transitions.
- No further application-code change was justified by this focused review; existing guard and test coverage already implement the identified fix.

## Remaining engineering priorities
1. Add/execute isolated Buyer E2E coverage for mixed-vendor checkout, duplicate/idempotent order creation, cancellation, and stock restoration.
2. Verify server-side order creation independently validates current product ownership, price, and stock; browser cart validation is not a security boundary.
3. Complete Seller product/profile/media flows and Admin authorization E2E.
4. Run mobile/desktop visual and accessibility QA, including keyboard/focus and live announcements.
5. Reconcile PR #123's catalog performance changes onto current main only after reviewing its full diff and preserving pagination/search/category behavior.
6. Diagnose Cloudflare Worker failures only with exact build logs. Historical Cloudflare failures were recorded in PR comments for older candidate commits; they are not evidence of a failure on this exact 2026-12-23 head.

## Production/source-of-truth blockers
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access is unavailable. Do not substitute `onqadpqdontbdvecnvby` or `ltwobqpgxmkeylmpkogq`; neither is configured Production.
- No verified restorable full Production database backup, separate Storage-object export, or successful restore rehearsal is established.
- Lovable-published source differs materially from the GitHub candidate; workspace was previously reported out of credits. Do not overwrite, publish, or reconcile by assumption.
- Cloudflare detailed dashboard build logs require owner-authorized log export or connector access before diagnosis.

## Safety
- This checkpoint is documentation-only.
- No Production database/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials or secrets recorded.
