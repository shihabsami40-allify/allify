# ALLIFY Project Checkpoint — 2026-12-22

## Repository state verified
- Repository: https://github.com/shihabsami40-allify/allify
- Default branch: `main`; latest main commit: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`.
- Working branch: `fix/store-banner-full-visibility-2026-12-02`; head before this checkpoint: `6925980afed209637c717b90c1996ccda09a5825`.
- PR #3: closed and merged; GitHub API reports `merged=true`, merged 2026-11-24. Its description contains historical text saying keep open; the live API state is authoritative.
- PR #126: open, draft, unmerged; head `6925980afed209637c717b90c1996ccda09a5825`, base `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`; mergeable=true. Do not merge without owner authorization.
- PR #123: open, draft, unmerged; head `972b29149f2cfc0b1d78e0b575df1ad851a390ab`, base `3374d2504ab55c88f132481ca214ff71708c5f16`; mergeable=true. Its base differs from current main; reconcile source before any integration.

## Exact-head verification for 2026-12-21 checkpoint
- GitHub Actions run [50713793944](https://github.com/shihabsami40-allify/allify/actions/runs/50713793944), head `6925980afed209637c717b90c1996ccda09a5825`, completed SUCCESS.
- Verified steps: dependency installation, ESLint, application build, and tests all passed.
- Vercel Preview deployment [dpl_6N5BinvJnUT6Jh26c9CFR3tgQB4X](https://vercel.com/allify/allify-chattogram/6N5BinvJnUT6Jh26c9CFR3tgQB4X) is READY for the exact head: https://allify-chattogram-blic9o7zg-allify.vercel.app
- This is a Preview deployment, not a Production alias change or interactive browser QA.
- Two Cloudflare Worker checks were recorded as failures on the 2026-12-21 checkpoint head: [allify](https://github.com/shihabsami40-allify/allify/runs/156048083888) and [allifychattogram](https://github.com/shihabsami40-allify/allify/runs/156047922659). Detailed logs remain unavailable through the authorized GitHub fetch route; no root cause is inferred.

## Source review and engineering status
- Existing Order Transition own-property guard and regression tests remain present at the verified PR #126 head.
- No new application-code change was justified by this run; this checkpoint records fresh source-of-truth metadata and successful CI/Preview evidence.
- Buyer checkout/order lifecycle E2E remains outstanding: mixed-vendor checkout, duplicate/idempotent order creation, cancellation and stock restoration.
- Server-side order creation must independently validate current product ownership, price and stock; browser cart validation is not a security boundary.
- Seller product/profile/media and Admin authorization E2E, mobile/desktop visual QA, and accessibility QA remain outstanding.

## Blockers and source-of-truth constraints
- Configured Production Supabase ref: `htsvvotamlxlkncksssq`; owner-authorized access remains unavailable. Do not substitute another project.
- No verified restorable full Production database backup, separate Storage-object export, or restore rehearsal is established.
- Lovable-published source differs from the GitHub candidate; workspace credit exhaustion was previously reported. Do not overwrite or publish either source without reconciliation and authorization.
- Cloudflare Worker detailed logs require authorized log export or connector access before diagnosis.
- PR #123 must be reconciled against current main before integration.

## Safety
- This checkpoint is repository documentation only.
- No Production database/Storage writes, migrations, security changes, backup/restore, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, or external customer/vendor contact.
- No credentials or secrets recorded.
