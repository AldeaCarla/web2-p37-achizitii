# Requirements

All application requirements await implementation and verification.

- Provide a responsive Romanian-language web interface available publicly over HTTPS.
- Cover at least two years of real public procurement data from Sibiu County.
- Visitors explore public data. Authenticated users add annotations and follow firms or authorities.
- Curators confirm uncertain firm identities. Administrators manage users, imports and settings.
- Give CUI precedence in entity resolution. Keep firms with different CUIs separate when names resemble each other.
- Preserve curator confirmations across reimports.
- Present risk signals as indicators for further review. Avoid claims of illegality or corruption.

## Required risk signals

1. Procedure with one bidder.
2. Same winner in N consecutive procedures.
3. Repeated direct purchases below the threshold.
4. Awarded value significantly above the estimated value.
5. Recently established firm.
6. Firm with few employees and high-value contracts.

Thresholds, windows and treatment of missing data await approval.

## Verification

Write tests before implementation. Cover business rules, real PostgreSQL integration, end-to-end flows, authorization and security.
Cover all six signals, firm identification and differentiation, concurrency and idempotency where relevant.
Link each completed requirement to implementation, test results and live evidence where applicable.
