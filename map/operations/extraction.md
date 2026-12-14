<!-- Generated file — do not edit; regenerated with the SDK. -->

# Extraction — operations

Accessor: `client.extraction` · Source: `src/resources/extraction.ts` · 2 operations · Request and error types: namespace `Extraction`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### extractData

- **Signature**: `extractData(request: Extraction.ExtractDataRequest, options?: RequestOptions): ApiPromise<ExtractResponse, Extraction.ExtractDataError>`
- **Wire**: `POST /extract`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExtractResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Extraction.ExtractDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"extract400ErrorExtractData"` [400] `Extract400ErrorExtractData` · `"extract500ErrorExtractData"` [500] `Extract500ErrorExtractData` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Extraction.ExtractDataRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ExtractRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExtractRequest` | `extractRequestSchema` | `src/models/extract-request.ts` |
| `ExtractResponse` | `extractResponseSchema` | `src/models/extract-response.ts` |
| `Extract400ErrorExtractData` | `extract400ErrorExtractDataSchema` | `src/models/extract400-error-extract-data.ts` |
| `Extract500ErrorExtractData` | `extract500ErrorExtractDataSchema` | `src/models/extract500-error-extract-data.ts` |

### getExtractStatus

- **Signature**: `getExtractStatus(request: Extraction.GetExtractStatusRequest, options?: RequestOptions): ApiPromise<ExtractStatusResponse, ApiError>`
- **Wire**: `GET /extract/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ExtractStatusResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Extraction.GetExtractStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExtractStatusResponse` | `extractStatusResponseSchema` | `src/models/extract-status-response.ts` |

