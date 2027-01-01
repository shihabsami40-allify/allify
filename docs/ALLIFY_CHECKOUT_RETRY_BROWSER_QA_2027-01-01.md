# ALLIFY checkout retry browser QA — 2027-01-01

## Scope
Preview-only manual QA for checkout idempotency behavior. Do not use Production customer data, Production Supabase, or submit real orders. Use an isolated test environment and disposable test accounts/orders.

## Verified implementation under test
- `src/lib/checkout-request.ts` creates a request ID, hashes the checkout fingerprint when Web Crypto is available, and stores only the hash plus request ID in session storage.
- If hashing or storage is unavailable, persistence is skipped and the caller must retain the generated ID in memory.
- `clearCheckoutRequestId` removes only the entry matching the completed request ID.
- Existing unit coverage includes same-payload reuse, changed-payload rotation, stale completion protection, cleanup, malformed storage, storage failure, and absent Web Crypto.

## Browser test cases

| ID | Setup / action | Expected result | Evidence to capture |
|---|---|---|---|
| BR-01 | Submit a valid test checkout; simulate a lost response after the server accepts it; reload and retry the identical payload in the same tab/session. | The client reuses the same idempotency key; server returns the original order rather than creating a second order. | Sanitized request IDs (same value), server order IDs (one unique order), network trace with personal fields redacted. |
| BR-02 | Change one checkout field that contributes to the fingerprint, then retry. | A new idempotency key is generated. | Sanitized old/new request IDs and test payload field name only. |
| BR-03 | Complete an older request after a newer checkout has started. | Clearing the older request does not remove the newer stored request. | Test log showing newer request remains. |
| BR-04 | Deny or throw from sessionStorage access. | Checkout remains usable in the current page; the request ID is retained in memory for in-page retry. Reload persistence is not expected. | Browser console result and same-page retry request IDs. |
| BR-05 | Run with Web Crypto unavailable. | No fingerprint is persisted; checkout remains usable with the in-memory fallback. | Sanitized storage inspection confirming no checkout entry was written. |
| BR-06 | Retry after the server has already created an order. | Server-side idempotency returns the original order. Client-side key reuse alone is not sufficient evidence. | Database/test-fixture assertion that only one order exists for the idempotency scope. |

## Release gate
- Mark each case PASS only after execution in a non-production environment.
- Record browser name/version, preview deployment URL, commit SHA, test fixture identifier, and sanitized evidence.
- Never record buyer names, phone numbers, addresses, access tokens, cookies, authorization headers, or secret values.
- If server-side idempotency cannot be verified, keep checkout retry QA BLOCKED even if the client reuses a key.
- Do not change Production database, deployment aliases, or PR merge state as part of this QA.

## Current status
- This document defines the execution protocol; it does not claim that browser E2E tests have run.
- Browser-level lost-response/reload/retry execution and server-side duplicate-order verification remain pending.
