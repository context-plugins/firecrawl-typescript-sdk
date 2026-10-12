<!-- Generated file — do not edit; regenerated with the SDK. -->

# Billing — operations

Accessor: `client.billing` · Source: `src/resources/billing.ts` · 4 operations · Request and error types: namespace `Billing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCreditUsage

- **Signature**: `getCreditUsage(options?: RequestOptions): ApiPromise<TeamCreditUsageResponse, Billing.GetCreditUsageError>`
- **Wire**: `GET /team/credit-usage`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamCreditUsageResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Billing.GetCreditUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"teamCreditUsage404Error1"` [404] `TeamCreditUsage404Error1` · `"teamCreditUsage500Error1"` [500] `TeamCreditUsage500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamCreditUsageResponse` | `teamCreditUsageResponseSchema` | `src/models/team-credit-usage-response.ts` |
| `TeamCreditUsage404Error1` | `teamCreditUsage404Error1Schema` | `src/models/team-credit-usage404-error1.ts` |
| `TeamCreditUsage500Error1` | `teamCreditUsage500Error1Schema` | `src/models/team-credit-usage500-error1.ts` |

### getHistoricalCreditUsage

- **Signature**: `getHistoricalCreditUsage(request: Billing.GetHistoricalCreditUsageRequest, options?: RequestOptions): ApiPromise<TeamCreditUsageHistoricalResponse, Billing.GetHistoricalCreditUsageError>`
- **Wire**: `GET /team/credit-usage/historical`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamCreditUsageHistoricalResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Billing.GetHistoricalCreditUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"teamCreditUsageHistorical500Error1"` [500] `TeamCreditUsageHistorical500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Billing.GetHistoricalCreditUsageRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `byApiKey` | `query` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamCreditUsageHistoricalResponse` | `teamCreditUsageHistoricalResponseSchema` | `src/models/team-credit-usage-historical-response.ts` |
| `TeamCreditUsageHistorical500Error1` | `teamCreditUsageHistorical500Error1Schema` | `src/models/team-credit-usage-historical500-error1.ts` |

### getHistoricalTokenUsage

- **Signature**: `getHistoricalTokenUsage(request: Billing.GetHistoricalTokenUsageRequest, options?: RequestOptions): ApiPromise<TeamTokenUsageHistoricalResponse, Billing.GetHistoricalTokenUsageError>`
- **Wire**: `GET /team/token-usage/historical`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamTokenUsageHistoricalResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Billing.GetHistoricalTokenUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"teamTokenUsageHistorical500Error1"` [500] `TeamTokenUsageHistorical500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Billing.GetHistoricalTokenUsageRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `byApiKey` | `query` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamTokenUsageHistoricalResponse` | `teamTokenUsageHistoricalResponseSchema` | `src/models/team-token-usage-historical-response.ts` |
| `TeamTokenUsageHistorical500Error1` | `teamTokenUsageHistorical500Error1Schema` | `src/models/team-token-usage-historical500-error1.ts` |

### getTokenUsage

- **Signature**: `getTokenUsage(options?: RequestOptions): ApiPromise<TeamTokenUsageResponse, Billing.GetTokenUsageError>`
- **Wire**: `GET /team/token-usage`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamTokenUsageResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Billing.GetTokenUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"teamTokenUsage404Error1"` [404] `TeamTokenUsage404Error1` · `"teamTokenUsage500Error1"` [500] `TeamTokenUsage500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamTokenUsageResponse` | `teamTokenUsageResponseSchema` | `src/models/team-token-usage-response.ts` |
| `TeamTokenUsage404Error1` | `teamTokenUsage404Error1Schema` | `src/models/team-token-usage404-error1.ts` |
| `TeamTokenUsage500Error1` | `teamTokenUsage500Error1Schema` | `src/models/team-token-usage500-error1.ts` |

