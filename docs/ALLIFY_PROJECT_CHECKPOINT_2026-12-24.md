# ALLIFY project checkpoint — 2026-12-24

Updated: 2026-12-24 (Asia/Dhaka)

## Repository state — live verified
- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`, exact head: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Candidate branch: `fix/store-banner-full-visibility-2026-12-02`, exact head: `d9f2ce66bde35242adf9c2826137d2b49ad81de4`.
- PR #3: closed and merged; live GitHub API reports `merged=true`. Its body contains stale historical text claiming it remains open; live metadata is authoritative.
- PR #126: open, draft, unmerged; head matches candidate branch; 46 commits, 27 changed files; GitHub currently reports mergeable=true. Do not merge without owner authorization.
- PR #123: open, draft, unmerged; 18 commits. Its base is an older main SHA (3374d250...), not current main. Review and reconcile its catalog-performance diff against current main before any integration; do not merge automatically.

## Exact-head CI and Preview
- GitHub Actions workflow run [51230313847](https://github.com/shihabsami40-allify/allify/actions/runs/51230313847), event pull_request, exact head `d9f2ce66bde35242adf9c2826137d2b49ad81de4`: completed SUCCESS.
- Combined commit status for the exact head reports Vercel SUCCESS.
- Vercel deployment [dpl_9C6xgT5Zk3rmpVCYjVAT4GA8HLSQ](https://vercel.com/allify/allify-chattogram/9C6xgT5Zk3rmpVCYjVAT4GA8HLSQ) is READY for exact source SHA `d9f2ce66bde35242adf9c2826137d2b49ad81de4`.
- Preview URL: https://allify-chattogram-9p23ongic-allify.vercel.app
- Preview is not Production. No Production alias or deployment was changed.

## Focused code/test QA
- Re-read `src/lib/order-transitions.ts` and `src/test/order-transitions.test.ts` at exact candidate head.
- The transition map uses an own-property guard before lookup.
- Tests cover allowed transitions and reject unknown, backward, skipped, no-op, terminal, `constructor`, `toString`, and `__proto__` statuses.
- This focused review found no additional justified code change; do not duplicate the existing guard/tests merely to create churn.
- Historical Cloudflare Worker failures belong to older candidate heads. No Cloudflare failure is asserted for this exact 2026-12-24 head without exact-head evidence.

## Remaining engineering priorities
1. Isolated Buyer E2E: mixed-vendor checkout, duplicate/idempotent order creation, cancellation, and stock restoration.
2. Verify server-side order creation independently validates current product ownership, price, and stock; client cart validation is not a security boundary.
3. Seller product/profile/media flows and Admin authorization E2E.
4. Mobile/desktop visual and accessibility QA: keyboard/focus, accessible names, and live announcements.
5. Reconcile PR #123 catalog performance work against current main after full diff review; preserve pagination, search, category, and checkout behavior.
6. Diagnose Cloudflare only from exact build logs and exact-head checks.

## Source-of-truth and Production blockers
- Configured Production Supabase ref is exactly `htsvvotamlxlkncksssq`; owner-authorized read-only access is unavailable.
- Do not substitute `onqadpqdontbdvecnvby` or `ltwobqpgxmkeylmpkogq`; neither is configured Production.
- No verified restorable full Production database backup, separate Storage-object export, or successful restore rehearsal is established.
- Lovable-published source differs materially from the GitHub candidate. Do not overwrite, publish, or reconcile by assumption.
- Cloudflare detailed dashboard build logs require owner-authorized log export or connector access before diagnosis.

## Safety
- This checkpoint records read-only verification and repository documentation only.
- No Production database/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials or secrets recorded.
