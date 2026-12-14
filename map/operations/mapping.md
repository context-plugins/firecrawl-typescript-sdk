<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mapping — operations

Accessor: `client.mapping` · Source: `src/resources/mapping.ts` · 1 operation · Request and error types: namespace `Mapping`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### mapUrls

- **Signature**: `mapUrls(request: Mapping.MapUrlsRequest, options?: RequestOptions): ApiPromise<MapResponse, Mapping.MapUrlsError>`
- **Wire**: `POST /map`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MapResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Mapping.MapUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"map402ErrorMapUrls"` [402] `Map402ErrorMapUrls` · `"map429ErrorMapUrls"` [429] `Map429ErrorMapUrls` · `"map500ErrorMapUrls"` [500] `Map500ErrorMapUrls` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mapping.MapUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MapRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MapRequest` | `mapRequestSchema` | `src/models/map-request.ts` |
| `MapResponse` | `mapResponseSchema` | `src/models/map-response.ts` |
| `Map402ErrorMapUrls` | `map402ErrorMapUrlsSchema` | `src/models/map402-error-map-urls.ts` |
| `Map429ErrorMapUrls` | `map429ErrorMapUrlsSchema` | `src/models/map429-error-map-urls.ts` |
| `Map500ErrorMapUrls` | `map500ErrorMapUrlsSchema` | `src/models/map500-error-map-urls.ts` |

