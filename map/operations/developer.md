<!-- Generated file — do not edit; regenerated with the SDK. -->

# Developer — operations

Accessor: `client.developer` · Source: `src/resources/developer.ts` · 2 operations · Request and error types: namespace `Developer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### developerSearch

- **Signature**: `developerSearch(request: Developer.DeveloperSearchRequest, options?: RequestOptions): ApiPromise<DeveloperSearchResponse, Developer.DeveloperSearchError>`
- **Wire**: `GET /search/developer`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DeveloperSearchResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Developer.DeveloperSearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Developer.DeveloperSearchRequest` (14):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes | — |
| `k` | `query` | — | `number` | no | `10` |
| `types` | `query` | — | `TypesDoc[]` | no | — |
| `repos` | `query` | — | `string[]` | no | — |
| `sources` | `query` | — | `string[]` | no | — |
| `skills` | `query` | — | `Skills` | no | — |
| `passages` | `query` | — | `number` | no | `1` |
| `language` | `query` | — | `string` | no | — |
| `topic` | `query` | — | `string` | no | — |
| `license` | `query` | — | `string` | no | — |
| `minStars` | `query` | `min_stars` | `number` | no | — |
| `maxStars` | `query` | `max_stars` | `number` | no | — |
| `archived` | `query` | — | `boolean` | no | — |
| `fork` | `query` | — | `boolean` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypesDoc` | `typesDocSchema` | `src/models/types-doc.ts` |
| `Skills` | `skillsSchema` | `src/models/skills.ts` |
| `DeveloperSearchResponse` | `developerSearchResponseSchema` | `src/models/developer-search-response.ts` |

### developerSearchPost

- **Signature**: `developerSearchPost(request: Developer.DeveloperSearchPostRequest, options?: RequestOptions): ApiPromise<DeveloperSearchResponse, Developer.DeveloperSearchPostError>`
- **Wire**: `POST /search/developer`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeveloperSearchResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Developer.DeveloperSearchPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Developer.DeveloperSearchPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchDeveloperRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchDeveloperRequest` | `searchDeveloperRequestSchema` | `src/models/search-developer-request.ts` |
| `DeveloperSearchResponse` | `developerSearchResponseSchema` | `src/models/developer-search-response.ts` |

