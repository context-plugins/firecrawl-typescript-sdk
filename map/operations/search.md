<!-- Generated file — do not edit; regenerated with the SDK. -->

# Search — operations

Accessor: `client.search` · Source: `src/resources/search.ts` · 2 operations · Request and error types: namespace `Search`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### searchAndScrape

- **Signature**: `searchAndScrape(request: Search.SearchAndScrapeRequest, options?: RequestOptions): ApiPromise<SearchResponse, Search.SearchAndScrapeError>`
- **Wire**: `POST /search`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Search.SearchAndScrapeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"search408ErrorSearchAndScrape"` [408] `Search408ErrorSearchAndScrape` · `"search500ErrorSearchAndScrape"` [500] `Search500ErrorSearchAndScrape` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchAndScrapeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchRequest` | `searchRequestSchema` | `src/models/search-request.ts` |
| `SearchResponse` | `searchResponseSchema` | `src/models/search-response.ts` |
| `Search408ErrorSearchAndScrape` | `search408ErrorSearchAndScrapeSchema` | `src/models/search408-error-search-and-scrape.ts` |
| `Search500ErrorSearchAndScrape` | `search500ErrorSearchAndScrapeSchema` | `src/models/search500-error-search-and-scrape.ts` |

### submitSearchFeedback

- **Signature**: `submitSearchFeedback(request: Search.SubmitSearchFeedbackRequest, options?: RequestOptions): ApiPromise<FeedbackResponse, Search.SubmitSearchFeedbackError>`
- **Wire**: `POST /search/{jobId}/feedback`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FeedbackResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Search.SubmitSearchFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"feedbackErrorResponse"` [400] `FeedbackErrorResponse` · `"feedbackErrorResponse2"` [403] `FeedbackErrorResponse` · `"feedbackErrorResponse3"` [404] `FeedbackErrorResponse` · `"feedbackErrorResponse4"` [409] `FeedbackErrorResponse` · `"feedbackErrorResponse5"` [500] `FeedbackErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SubmitSearchFeedbackRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `body` | `body` | `SearchFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchFeedbackRequest` | `searchFeedbackRequestSchema` | `src/models/search-feedback-request.ts` |
| `FeedbackResponse` | `feedbackResponseSchema` | `src/models/feedback-response.ts` |
| `FeedbackErrorResponse` | `feedbackErrorResponseSchema` | `src/models/feedback-error-response.ts` |

