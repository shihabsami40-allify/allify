# ALLIFY checkout RPC security review — 2026-12-27

Status: repository-only static review; no database execution.
Reviewed commit: 8fd5f6aadbafd75155855e837a90d120927c03ac
Branch: fix/store-banner-full-visibility-2026-12-02

## Scope
Read-only review of:
- `drizzle/migrations/0021_idempotent_checkout_requests.sql`
- `drizzle/migrations/0033_product_only_checkout_pricing.sql`

No Supabase project was queried or modified. This review is not a Production security preflight and does not establish that either migration has been applied.

## Findings

### Idempotent checkout overload
Migration 0021 defines the eight-argument `place_order(jsonb,text,text,text,text,uuid,text,boolean)` overload. It:
- requires an authenticated user and non-null request UUID;
- serializes concurrent retries for the same user/request key with a transaction advisory lock;
- returns the prior order number when the same key already exists;
- rejects malformed/empty/oversized carts and duplicate product IDs;
- locks each eligible product row before checking stock and decrementing inventory;
- derives unit price from the locked database product row rather than a client-supplied price;
- revokes PUBLIC/anon execution and grants execution to authenticated.

### Legacy overload and pricing alignment
Migration 0021 revokes execution on the legacy seven-argument overload `place_order(jsonb,text,text,text,text,text,boolean)` from PUBLIC, anon and authenticated. Migration 0033 later uses `CREATE OR REPLACE FUNCTION` for both overloads to align stored order totals with product-only pricing (delivery_fee = 0).

PostgreSQL's CREATE OR REPLACE FUNCTION semantics preserve existing ownership and permissions when replacing an existing function, so the earlier legacy-overload revoke is not inherently undone by this replacement. This is a source-level inference only; verify actual ACLs in the exact target database before release.

## Release checks still required
- In the exact isolated test database, inspect both overloads with `has_function_privilege` for anon, authenticated and PUBLIC-equivalent checks; confirm the seven-argument overload remains non-executable by API roles and the eight-argument overload is executable only by authenticated.
- Verify the exact deployed migration history and function definitions match the reviewed files.
- Execute duplicate-request concurrency, stale-price, stock race, malformed UUID/quantity, and rollback-on-mid-cart-failure tests using disposable fixtures.
- Confirm cancellation restores inventory exactly once.
- Do not infer runtime behavior from static SQL review alone.

## Blockers and safety
- Configured Production Supabase ref remains `htsvvotamlxlkncksssq`; owner-authorized read-only access is unavailable.
- No verified restorable full Production database backup, separate Storage-object export, or restore rehearsal is established.
- Do not substitute another Supabase ref.
- No SQL was executed; no database/Storage writes, migrations, security changes, Production deployment/alias changes, PR merges, billing changes, credential/secret operations, or external contact occurred.
- No credentials, secrets, or customer data are included.
