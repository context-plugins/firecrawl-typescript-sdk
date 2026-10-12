<!-- Generated file — do not edit; regenerated with the SDK. -->

# Scraping — operations

Accessor: `client.scraping` · Source: `src/resources/scraping.ts` · 9 operations · Request and error types: namespace `Scraping`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelBatchScrape

- **Signature**: `cancelBatchScrape(request: Scraping.CancelBatchScrapeRequest, options?: RequestOptions): ApiPromise<BatchScrapeResponse, Scraping.CancelBatchScrapeError>`
- **Wire**: `DELETE /batch/scrape/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.CancelBatchScrapeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrape404Error1"` [404] `BatchScrape404Error1` · `"batchScrape500Error1"` [500] `BatchScrape500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.CancelBatchScrapeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchScrapeResponse` | `batchScrapeResponseSchema` | `src/models/batch-scrape-response.ts` |
| `BatchScrape404Error1` | `batchScrape404Error1Schema` | `src/models/batch-scrape404-error1.ts` |
| `BatchScrape500Error1` | `batchScrape500Error1Schema` | `src/models/batch-scrape500-error1.ts` |

### getBatchScrapeErrors

- **Signature**: `getBatchScrapeErrors(request: Scraping.GetBatchScrapeErrorsRequest, options?: RequestOptions): ApiPromise<CrawlErrorsResponseObj, Scraping.GetBatchScrapeErrorsError>`
- **Wire**: `GET /batch/scrape/{id}/errors`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlErrorsResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.GetBatchScrapeErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrapeErrors402Error1"` [402] `BatchScrapeErrors402Error1` · `"batchScrapeErrors429Error1"` [429] `BatchScrapeErrors429Error1` · `"batchScrapeErrors500Error1"` [500] `BatchScrapeErrors500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.GetBatchScrapeErrorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlErrorsResponseObj` | `crawlErrorsResponseObjSchema` | `src/models/crawl-errors-response-obj.ts` |
| `BatchScrapeErrors402Error1` | `batchScrapeErrors402Error1Schema` | `src/models/batch-scrape-errors402-error1.ts` |
| `BatchScrapeErrors429Error1` | `batchScrapeErrors429Error1Schema` | `src/models/batch-scrape-errors429-error1.ts` |
| `BatchScrapeErrors500Error1` | `batchScrapeErrors500Error1Schema` | `src/models/batch-scrape-errors500-error1.ts` |

### getBatchScrapeStatus

- **Signature**: `getBatchScrapeStatus(request: Scraping.GetBatchScrapeStatusRequest, options?: RequestOptions): ApiPromise<BatchScrapeStatusResponseObj, Scraping.GetBatchScrapeStatusError>`
- **Wire**: `GET /batch/scrape/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchScrapeStatusResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.GetBatchScrapeStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrape402Error1"` [402] `BatchScrape402Error1` · `"batchScrape429Error1"` [429] `BatchScrape429Error1` · `"batchScrape500Error1"` [500] `BatchScrape500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.GetBatchScrapeStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchScrapeStatusResponseObj` | `batchScrapeStatusResponseObjSchema` | `src/models/batch-scrape-status-response-obj.ts` |
| `BatchScrape402Error1` | `batchScrape402Error1Schema` | `src/models/batch-scrape402-error1.ts` |
| `BatchScrape429Error1` | `batchScrape429Error1Schema` | `src/models/batch-scrape429-error1.ts` |
| `BatchScrape500Error1` | `batchScrape500Error1Schema` | `src/models/batch-scrape500-error1.ts` |

### getScrapeStatus

- **Signature**: `getScrapeStatus(request: Scraping.GetScrapeStatusRequest, options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.GetScrapeStatusError>`
- **Wire**: `GET /scrape/{jobId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.GetScrapeStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrape402Error21"` [402] `Scrape402Error21` · `"scrape429Error21"` [429] `Scrape429Error21` · `"scrape500Error21"` [500] `Scrape500Error21` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.GetScrapeStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScrapeResponse` | `scrapeResponseSchema` | `src/models/scrape-response.ts` |
| `Scrape402Error21` | `scrape402Error21Schema` | `src/models/scrape402-error21.ts` |
| `Scrape429Error21` | `scrape429Error21Schema` | `src/models/scrape429-error21.ts` |
| `Scrape500Error21` | `scrape500Error21Schema` | `src/models/scrape500-error21.ts` |

### interactWithScrapeBrowserSession

- **Signature**: `interactWithScrapeBrowserSession(request: Scraping.InteractWithScrapeBrowserSessionRequest, options?: RequestOptions): ApiPromise<ScrapeInteractResponse, Scraping.InteractWithScrapeBrowserSessionError>`
- **Wire**: `POST /scrape/{jobId}/interact`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScrapeInteractResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.InteractWithScrapeBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrapeInteract400Error1"` [400] `ScrapeInteract400Error1` · `"scrapeInteract402Error1"` [402] `ScrapeInteract402Error1` · `"scrapeInteract403Error1"` [403] `ScrapeInteract403Error1` · `"scrapeInteract404Error1"` [404] `ScrapeInteract404Error1` · `"scrapeInteract409Error1"` [409] `ScrapeInteract409Error1` · `"scrapeInteract410Error1"` [410] `ScrapeInteract410Error1` · `"scrapeInteract429Error1"` [429] `ScrapeInteract429Error1` · `"scrapeInteract502Error1"` [502] `ScrapeInteract502Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.InteractWithScrapeBrowserSessionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `body` | `body` | `ScrapeInteractRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScrapeInteractRequest` | `scrapeInteractRequestSchema` | `src/models/scrape-interact-request.ts` |
| `ScrapeInteractResponse` | `scrapeInteractResponseSchema` | `src/models/scrape-interact-response.ts` |
| `ScrapeInteract400Error1` | `scrapeInteract400Error1Schema` | `src/models/scrape-interact400-error1.ts` |
| `ScrapeInteract402Error1` | `scrapeInteract402Error1Schema` | `src/models/scrape-interact402-error1.ts` |
| `ScrapeInteract403Error1` | `scrapeInteract403Error1Schema` | `src/models/scrape-interact403-error1.ts` |
| `ScrapeInteract404Error1` | `scrapeInteract404Error1Schema` | `src/models/scrape-interact404-error1.ts` |
| `ScrapeInteract409Error1` | `scrapeInteract409Error1Schema` | `src/models/scrape-interact409-error1.ts` |
| `ScrapeInteract410Error1` | `scrapeInteract410Error1Schema` | `src/models/scrape-interact410-error1.ts` |
| `ScrapeInteract429Error1` | `scrapeInteract429Error1Schema` | `src/models/scrape-interact429-error1.ts` |
| `ScrapeInteract502Error1` | `scrapeInteract502Error1Schema` | `src/models/scrape-interact502-error1.ts` |

### parseFile

- **Signature**: `parseFile(request: Scraping.ParseFileRequest, options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.ParseFileError>`
- **Wire**: `POST /parse`
- **Auth**: `bearerAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded; `options` travels as one `application/json` part. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.ParseFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"parse400Error1"` [400] `Parse400Error1` · `"parse402Error1"` [402] `Parse402Error1` · `"parse429Error1"` [429] `Parse429Error1` · `"parse500Error1"` [500] `Parse500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.ParseFileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `file` | `form` | `FileInput` | yes |
| `options` | `form` | `ParseOptions` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParseOptions` | `parseOptionsSchema` | `src/models/parse-options.ts` |
| `ScrapeResponse` | `scrapeResponseSchema` | `src/models/scrape-response.ts` |
| `Parse400Error1` | `parse400Error1Schema` | `src/models/parse400-error1.ts` |
| `Parse402Error1` | `parse402Error1Schema` | `src/models/parse402-error1.ts` |
| `Parse429Error1` | `parse429Error1Schema` | `src/models/parse429-error1.ts` |
| `Parse500Error1` | `parse500Error1Schema` | `src/models/parse500-error1.ts` |

### scrapeAndExtractFromUrl

- **Signature**: `scrapeAndExtractFromUrl(request: Scraping.ScrapeAndExtractFromUrlRequest, options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.ScrapeAndExtractFromUrlError>`
- **Wire**: `POST /scrape`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.ScrapeAndExtractFromUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrape402Error1"` [402] `Scrape402Error1` · `"scrape429Error1"` [429] `Scrape429Error1` · `"scrape500Error1"` [500] `Scrape500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.ScrapeAndExtractFromUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ScrapeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScrapeRequest` | `scrapeRequestSchema` | `src/models/scrape-request.ts` |
| `ScrapeResponse` | `scrapeResponseSchema` | `src/models/scrape-response.ts` |
| `Scrape402Error1` | `scrape402Error1Schema` | `src/models/scrape402-error1.ts` |
| `Scrape429Error1` | `scrape429Error1Schema` | `src/models/scrape429-error1.ts` |
| `Scrape500Error1` | `scrape500Error1Schema` | `src/models/scrape500-error1.ts` |

### scrapeAndExtractFromUrls

- **Signature**: `scrapeAndExtractFromUrls(request: Scraping.ScrapeAndExtractFromUrlsRequest, options?: RequestOptions): ApiPromise<BatchScrapeResponseObj, Scraping.ScrapeAndExtractFromUrlsError>`
- **Wire**: `POST /batch/scrape`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchScrapeResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.ScrapeAndExtractFromUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrape402Error1"` [402] `BatchScrape402Error1` · `"batchScrape429Error1"` [429] `BatchScrape429Error1` · `"batchScrape500Error1"` [500] `BatchScrape500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.ScrapeAndExtractFromUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchScrapeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchScrapeRequest` | `batchScrapeRequestSchema` | `src/models/batch-scrape-request.ts` |
| `BatchScrapeResponseObj` | `batchScrapeResponseObjSchema` | `src/models/batch-scrape-response-obj.ts` |
| `BatchScrape402Error1` | `batchScrape402Error1Schema` | `src/models/batch-scrape402-error1.ts` |
| `BatchScrape429Error1` | `batchScrape429Error1Schema` | `src/models/batch-scrape429-error1.ts` |
| `BatchScrape500Error1` | `batchScrape500Error1Schema` | `src/models/batch-scrape500-error1.ts` |

### stopInteractiveScrapeBrowserSession

- **Signature**: `stopInteractiveScrapeBrowserSession(request: Scraping.StopInteractiveScrapeBrowserSessionRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Scraping.StopInteractiveScrapeBrowserSessionError>`
- **Wire**: `DELETE /scrape/{jobId}/interact`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.StopInteractiveScrapeBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrapeInteract403Error1"` [403] `ScrapeInteract403Error1` · `"scrapeInteract404Error1"` [404] `ScrapeInteract404Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.StopInteractiveScrapeBrowserSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ScrapeInteract403Error1` | `scrapeInteract403Error1Schema` | `src/models/scrape-interact403-error1.ts` |
| `ScrapeInteract404Error1` | `scrapeInteract404Error1Schema` | `src/models/scrape-interact404-error1.ts` |

