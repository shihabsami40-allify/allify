# ALLIFY release evidence matrix — 2027-01-02

## Purpose
Track release claims against evidence. A documented test case is not a passed test. A client idempotency key is not proof of server-side exactly-once order creation.

## Release gates

| Area | Required evidence | Current status | Release decision |
|---|---|---|---|
| Checkout retry | BR-01 lost-response/reload/retry against isolated test backend; one persisted order for one idempotency scope | NOT RUN — isolated test backend not verified | BLOCK |
| Checkout fingerprint | BR-02 changed checkout input rotates the key; unchanged input reuses it | Unit tests exist; browser case not run | PENDING |
| Stale completion | BR-03 old request completion cannot clear newer request | Unit test exists; browser case not run | PENDING |
| Storage failure | BR-04 same-page retry retains key in memory when storage throws | Unit test exists; browser case not run | PENDING |
| Crypto unavailable | BR-05 fallback works without Web Crypto and does not persist fingerprint | Unit test exists; browser case not run | PENDING |
| Server idempotency | BR-06 duplicate retry resolves to the original order; database fixture contains one order | NOT RUN — isolated disposable database/test account not verified | BLOCK |
| Inventory | Concurrent purchase and cancellation restoration tests prove no oversell and exactly-once restoration | NOT RUN | BLOCK |
| Seller access | Seller cannot read or mutate another seller's store/products/orders | NOT RUN | BLOCK |
| Admin access | Admin-only actions reject buyer/seller sessions; unauthorized server calls are denied | NOT RUN | BLOCK |
| Source reconciliation | Lovable published source and GitHub candidate compared by immutable commit/source snapshots | NOT COMPLETE | BLOCK |
| Production identity | Configured Supabase ref verified as htsvvotamlxlkncksssq with owner-authorized read access | ACCESS UNAVAILABLE | BLOCK |
| Backup readiness | Database backup plus Storage object export and a successful restore rehearsal | NOT VERIFIED | BLOCK |
| Accessibility | Keyboard, focus, labels, contrast, mobile layout and screen-reader checks recorded against a Preview SHA | NOT RUN | PENDING |

## Evidence handling
- Record the tested commit SHA, exact Preview URL, browser/version, test fixture identifier, outcome, and sanitized logs.
- Never store buyer names, phone numbers, addresses, access tokens, cookies, authorization headers, or secret values.
- Use only isolated non-production test accounts and disposable data.
- Do not infer server-side idempotency from a reused client request ID.
- A check is PASS only when its stated evidence exists and is attached to the test record.

## Safety boundaries
No Production database writes or migrations, Production deployment/alias changes, PR merges, billing changes, credential/secret creation or publication, external customer/vendor contact, or irreversible operations are authorized by this checklist.
Production backup/restore or security changes require verified project identity, owner-authorized access, and a verified restorable backup first.

## Next execution order
1. Verify an isolated non-production browser test environment and disposable test account/database.
2. Execute BR-01 through BR-06 and capture sanitized evidence.
3. Execute inventory, Seller ownership, and Admin authorization tests.
4. Reconcile source snapshots and review PR base/head/status.
5. Complete accessibility and release readiness review.
