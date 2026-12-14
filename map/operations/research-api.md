<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResearchApi — operations

Accessor: `client.researchApi` · Source: `src/resources/research-api.ts` · 3 operations · Request and error types: namespace `ResearchApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### researchGetPaper

- **Signature**: `researchGetPaper(request: ResearchApi.ResearchGetPaperRequest, options?: RequestOptions): ApiPromise<SearchResearchPapersResponse, ResearchApi.ResearchGetPaperError>`
- **Wire**: `GET /search/research/papers/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SearchResearchPapersResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `ResearchApi.ResearchGetPaperError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResearchApi.ResearchGetPaperRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `query` | `query` | `string` | no | — |
| `k` | `query` | `number` | no | `4` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchResearchPapersResponse` | `searchResearchPapersResponseSchema` | `src/models/unions/search-research-papers-response.ts` |

### researchRelatedPapers

- **Signature**: `researchRelatedPapers(request: ResearchApi.ResearchRelatedPapersRequest, options?: RequestOptions): ApiPromise<ResearchSimilarPapersResponse, ResearchApi.ResearchRelatedPapersError>`
- **Wire**: `GET /search/research/papers/{id}/similar`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResearchSimilarPapersResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `ResearchApi.ResearchRelatedPapersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResearchApi.ResearchRelatedPapersRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `intent` | `query` | `string` | yes | — |
| `mode` | `query` | `ModeResearchRelatedPapers` | no | `ModeResearchRelatedPapers.Similar` |
| `k` | `query` | `number` | no | `40` |
| `rerank` | `query` | `boolean` | no | — |
| `anchor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeResearchRelatedPapers` | `modeResearchRelatedPapersSchema` | `src/models/mode-research-related-papers.ts` |
| `ResearchSimilarPapersResponse` | `researchSimilarPapersResponseSchema` | `src/models/research-similar-papers-response.ts` |

### researchSearchPapers

- **Signature**: `researchSearchPapers(request: ResearchApi.ResearchSearchPapersRequest, options?: RequestOptions): ApiPromise<ResearchSearchPapersResponse, ResearchApi.ResearchSearchPapersError>`
- **Wire**: `GET /search/research/papers`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResearchSearchPapersResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `ResearchApi.ResearchSearchPapersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResearchApi.ResearchSearchPapersRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `query` | `query` | `string` | yes | — |
| `k` | `query` | `number` | no | `40` |
| `authors` | `query` | `string` | no | — |
| `categories` | `query` | `string` | no | — |
| `from` | `query` | `string` (date) | no | — |
| `to` | `query` | `string` (date) | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResearchSearchPapersResponse` | `researchSearchPapersResponseSchema` | `src/models/research-search-papers-response.ts` |

