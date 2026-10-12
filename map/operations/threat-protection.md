<!-- Generated file — do not edit; regenerated with the SDK. -->

# ThreatProtection — operations

Accessor: `client.threatProtection` · Source: `src/resources/threat-protection.ts` · 2 operations · Request and error types: namespace `ThreatProtection`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getThreatProtection

- **Signature**: `getThreatProtection(options?: RequestOptions): ApiPromise<TeamThreatProtectionResponse, ThreatProtection.GetThreatProtectionError>`
- **Wire**: `GET /team/threat-protection`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamThreatProtectionResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `ThreatProtection.GetThreatProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamThreatProtectionResponse` | `teamThreatProtectionResponseSchema` | `src/models/team-threat-protection-response.ts` |

### updateThreatProtection

- **Signature**: `updateThreatProtection(request: ThreatProtection.UpdateThreatProtectionRequest, options?: RequestOptions): ApiPromise<TeamThreatProtectionResponse, ThreatProtection.UpdateThreatProtectionError>`
- **Wire**: `PUT /team/threat-protection`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TeamThreatProtectionResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `ThreatProtection.UpdateThreatProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThreatProtection.UpdateThreatProtectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TeamThreatProtectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamThreatProtectionRequest` | `teamThreatProtectionRequestSchema` | `src/models/team-threat-protection-request.ts` |
| `TeamThreatProtectionResponse` | `teamThreatProtectionResponseSchema` | `src/models/team-threat-protection-response.ts` |

