# ALLIFY Project Checkpoint — 2026-12-12

## Run-start baseline and prior checkpoint
- Repository: https://github.com/shihabsami40-allify/allify
- Working branch: `fix/store-banner-full-visibility-2026-12-02`.
- Prior checkpoint: `49dfbde27fc2df56261143c2588409a7211cc76c`.
- PR #3 was previously verified CLOSED/MERGED (2026-11-24).
- PR #126 was last recorded OPEN/DRAFT and unmerged; no merge action was taken. Its live state was not independently re-fetched in this run.
- Default-branch HEAD last recorded in the prior checkpoint: `4dc4860b4dfbee79d90e2d039f0d83f20705acd8`; this run did not obtain a newer full main SHA.
- Prior Lovable snapshot/source discrepancy and Production Supabase access blocker remain unresolved.

## Verification completed in this run
- Exact commit `1e079bd2c0240de202c4363be662562f5dc1264e` CI run `48696061842` completed SUCCESS.
- All job steps passed: dependency installation, ESLint, application build, and automated tests.
- Exact commit `1e079bd2c0240de202c4363be662562f5dc1264e` Vercel Preview is READY:
  https://allify-chattogram-ntmifktn5-allify.vercel.app
- Deployment ID: `dpl_qBi8JU5hhwsfxY1z7e49cPuDKwHs`.
- The later commits from this run have no CI run visible yet at checkpoint creation.
- Exact latest code-head Preview for `35718dc4e09c2b5b947fe5f609f5a6e755d96649` is QUEUED:
  https://allify-chattogram-4wl4rb8u2-allify.vercel.app
- Deployment ID: `dpl_6mkbYLCtg9jwuch7KoMS2FHMmSDA`.

## Repository-only improvement
- Updated `src/lib/cart-validation.ts`: `canPurchaseProduct` now rejects malformed seller-store metadata (array relation values and non-boolean `is_demo`) consistently with `sanitizeStoredCart`.
- Added table-driven regression coverage in `src/test/cart-validation.test.ts` for malformed seller-store metadata.
- Code commit: `ff3e3c825aca8c6f3fd3186d94afe885fd8144b9`.
- Test commit: `35718dc4e09c2b5b947fe5f609f5a6e755d96649`.

## Remaining work and blockers
1. Verify CI for latest test commit `35718dc4e09c2b5b947fe5f609f5a6e755d96649` and its Vercel Preview reaches READY.
2. Review the purchase/cart guard in context of server-side checkout validation; client guards are not authorization or stock-reservation controls.
3. Continue Buyer checkout/order lifecycle, Seller inventory/media, and Admin authorization isolated tests.
4. Diagnose prior Cloudflare Worker build failures using authorized build logs; no speculative config changes.
5. Review PR #123 against current Main before source reconciliation.
6. Production Supabase ref `htsvvotamlxlkncksssq` remains inaccessible. Do not substitute another project.
7. No verified restorable Production database backup, Storage-object export, or restore rehearsal is available.
8. Lovable published snapshot previously recorded as `24740138edea698f794c036b3b126c274fed3d6c`, workspace `needs_attention / out_of_credits`; do not overwrite/publish either source without owner-authorized source-of-truth decision.

## Safety
- No Production database writes/migrations/security changes, backup/restore, Production deployment/alias changes, PR merge, billing changes, credential/secret operations, or external customer/vendor contact.
- No credentials or secrets recorded.
