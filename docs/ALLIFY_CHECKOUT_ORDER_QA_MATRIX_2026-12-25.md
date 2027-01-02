# ALLIFY checkout and order-lifecycle QA matrix

Status: test plan only; scenarios are not claimed as executed.
Last reviewed: 2026-12-25

## Safety and test environment
- Run only against an isolated, non-Production test environment with disposable test accounts and products.
- Do not use the configured Production Supabase project for these checks.
- Do not create real customer orders, contact vendors, or modify Production data.
- Capture the application commit, test environment identifier, browser/device, and result for each executed case. Never capture credentials, access tokens, or personal customer data.

## Buyer checkout
| ID | Scenario | Expected result |
|---|---|---|
| BUY-01 | Add an in-stock product to cart and open checkout | Current product and quantity are shown; totals are consistent. |
| BUY-02 | Change product price after it was added to cart, then submit checkout | Server uses the current trusted price or rejects the stale checkout; client-supplied totals are not trusted. |
| BUY-03 | Reduce stock below requested quantity before checkout | Order is rejected with a clear availability message; stock never becomes negative. |
| BUY-04 | Submit the same checkout intent twice | At most one logical order is created for the same idempotency key; retry returns the original outcome. |
| BUY-05 | Checkout products from two sellers | Seller ownership and line items remain correctly separated; each seller sees only their own items. |
| BUY-06 | Submit an empty or malformed cart | Request is rejected without creating an order or changing inventory. |

## Order lifecycle
| ID | Scenario | Expected result |
|---|---|---|
| ORD-01 | Buyer views their order | Only the authenticated buyer's order is returned. |
| ORD-02 | Seller views an order containing multiple sellers | Seller sees only their own order lines and permitted fields. |
| ORD-03 | Seller attempts to change another seller's order | Server rejects the unauthorized transition. |
| ORD-04 | Buyer cancels an eligible order | Cancellation follows the allowed transition and inventory is restored exactly once where policy requires. |
| ORD-05 | Repeat cancellation request | No duplicate stock restoration or duplicate side effect occurs. |
| ORD-06 | Attempt transition from a terminal status | Server rejects it without side effects. |

## Seller and Admin authorization
| ID | Scenario | Expected result |
|---|---|---|
| AUTH-01 | Seller edits own product | Change is accepted only after server-side ownership validation. |
| AUTH-02 | Seller edits another seller's product by changing an ID | Request is rejected; no product data changes. |
| AUTH-03 | Buyer attempts seller/admin operation | Request is rejected server-side. |
| AUTH-04 | Non-admin attempts admin operation | Request is rejected server-side. |
| AUTH-05 | Admin deactivates a store in the isolated test environment | Store visibility follows the intended policy and the action is auditable. |

## Accessibility and responsive QA
- Complete buyer cart and checkout using keyboard only; focus remains visible and follows a logical order.
- All form controls have programmatic labels and actionable errors are announced.
- Loading, empty, success, and error states are perceivable without relying on color alone.
- Verify narrow mobile and desktop layouts without horizontal overflow or obscured checkout actions.

## Execution record template
For each case record: `ID`, commit SHA, isolated environment, date, browser/device, PASS/FAIL/BLOCKED, evidence link, and follow-up issue. Keep evidence free of secrets and personal customer data.

## Release gate
Do not mark checkout/order lifecycle release-ready until BUY-02 through BUY-06, ORD-03 through ORD-05, and AUTH-02 through AUTH-04 pass in an isolated environment. This document is a plan, not evidence that these tests have passed.
