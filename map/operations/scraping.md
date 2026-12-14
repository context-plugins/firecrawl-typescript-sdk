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
- **Error arms**: `"batchScrape404ErrorCancelBatchScrape"` [404] `BatchScrape404ErrorCancelBatchScrape` · `"batchScrape500ErrorModel"` [500] `BatchScrape500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.CancelBatchScrapeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchScrapeResponse` | `batchScrapeResponseSchema` | `src/models/batch-scrape-response.ts` |
| `BatchScrape404ErrorCancelBatchScrape` | `batchScrape404ErrorCancelBatchScrapeSchema` | `src/models/batch-scrape404-error-cancel-batch-scrape.ts` |
| `BatchScrape500ErrorModel` | `batchScrape500ErrorModelSchema` | `src/models/batch-scrape500-error-model.ts` |

### getBatchScrapeErrors

- **Signature**: `getBatchScrapeErrors(request: Scraping.GetBatchScrapeErrorsRequest, options?: RequestOptions): ApiPromise<CrawlErrorsResponseObj, Scraping.GetBatchScrapeErrorsError>`
- **Wire**: `GET /batch/scrape/{id}/errors`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlErrorsResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.GetBatchScrapeErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrapeErrors402ErrorGetBatchScrapeErrors"` [402] `BatchScrapeErrors402ErrorGetBatchScrapeErrors` · `"batchScrapeErrors429ErrorGetBatchScrapeErrors"` [429] `BatchScrapeErrors429ErrorGetBatchScrapeErrors` · `"batchScrapeErrors500ErrorGetBatchScrapeErrors"` [500] `BatchScrapeErrors500ErrorGetBatchScrapeErrors` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.GetBatchScrapeErrorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlErrorsResponseObj` | `crawlErrorsResponseObjSchema` | `src/models/crawl-errors-response-obj.ts` |
| `BatchScrapeErrors402ErrorGetBatchScrapeErrors` | `batchScrapeErrors402ErrorGetBatchScrapeErrorsSchema` | `src/models/batch-scrape-errors402-error-get-batch-scrape-errors.ts` |
| `BatchScrapeErrors429ErrorGetBatchScrapeErrors` | `batchScrapeErrors429ErrorGetBatchScrapeErrorsSchema` | `src/models/batch-scrape-errors429-error-get-batch-scrape-errors.ts` |
| `BatchScrapeErrors500ErrorGetBatchScrapeErrors` | `batchScrapeErrors500ErrorGetBatchScrapeErrorsSchema` | `src/models/batch-scrape-errors500-error-get-batch-scrape-errors.ts` |

### getBatchScrapeStatus

- **Signature**: `getBatchScrapeStatus(request: Scraping.GetBatchScrapeStatusRequest, options?: RequestOptions): ApiPromise<BatchScrapeStatusResponseObj, Scraping.GetBatchScrapeStatusError>`
- **Wire**: `GET /batch/scrape/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchScrapeStatusResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.GetBatchScrapeStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrape402ErrorModel"` [402] `BatchScrape402ErrorModel` · `"batchScrape429ErrorModel"` [429] `BatchScrape429ErrorModel` · `"batchScrape500ErrorModel"` [500] `BatchScrape500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.GetBatchScrapeStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchScrapeStatusResponseObj` | `batchScrapeStatusResponseObjSchema` | `src/models/batch-scrape-status-response-obj.ts` |
| `BatchScrape402ErrorModel` | `batchScrape402ErrorModelSchema` | `src/models/batch-scrape402-error-model.ts` |
| `BatchScrape429ErrorModel` | `batchScrape429ErrorModelSchema` | `src/models/batch-scrape429-error-model.ts` |
| `BatchScrape500ErrorModel` | `batchScrape500ErrorModelSchema` | `src/models/batch-scrape500-error-model.ts` |

### getScrapeStatus

- **Signature**: `getScrapeStatus(request: Scraping.GetScrapeStatusRequest, options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.GetScrapeStatusError>`
- **Wire**: `GET /scrape/{jobId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.GetScrapeStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrape402ErrorGetScrapeStatusModel"` [402] `Scrape402ErrorGetScrapeStatusModel` · `"scrape429ErrorGetScrapeStatusModel"` [429] `Scrape429ErrorGetScrapeStatusModel` · `"scrape500ErrorGetScrapeStatusModel"` [500] `Scrape500ErrorGetScrapeStatusModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.GetScrapeStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScrapeResponse` | `scrapeResponseSchema` | `src/models/scrape-response.ts` |
| `Scrape402ErrorGetScrapeStatusModel` | `scrape402ErrorGetScrapeStatusModelSchema` | `src/models/scrape402-error-get-scrape-status-model.ts` |
| `Scrape429ErrorGetScrapeStatusModel` | `scrape429ErrorGetScrapeStatusModelSchema` | `src/models/scrape429-error-get-scrape-status-model.ts` |
| `Scrape500ErrorGetScrapeStatusModel` | `scrape500ErrorGetScrapeStatusModelSchema` | `src/models/scrape500-error-get-scrape-status-model.ts` |

### interactWithScrapeBrowserSession

- **Signature**: `interactWithScrapeBrowserSession(request: Scraping.InteractWithScrapeBrowserSessionRequest, options?: RequestOptions): ApiPromise<ScrapeInteractResponse, Scraping.InteractWithScrapeBrowserSessionError>`
- **Wire**: `POST /scrape/{jobId}/interact`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScrapeInteractResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.InteractWithScrapeBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrapeInteract400ErrorInteractWithScrapeBrowserSession"` [400] `ScrapeInteract400ErrorInteractWithScrapeBrowserSession` · `"scrapeInteract402ErrorInteractWithScrapeBrowserSession"` [402] `ScrapeInteract402ErrorInteractWithScrapeBrowserSession` · `"scrapeInteract403ErrorModel"` [403] `ScrapeInteract403ErrorModel` · `"scrapeInteract404ErrorModel"` [404] `ScrapeInteract404ErrorModel` · `"scrapeInteract409ErrorInteractWithScrapeBrowserSession"` [409] `ScrapeInteract409ErrorInteractWithScrapeBrowserSession` · `"scrapeInteract410ErrorInteractWithScrapeBrowserSession"` [410] `ScrapeInteract410ErrorInteractWithScrapeBrowserSession` · `"scrapeInteract429ErrorInteractWithScrapeBrowserSession"` [429] `ScrapeInteract429ErrorInteractWithScrapeBrowserSession` · `"scrapeInteract502ErrorInteractWithScrapeBrowserSession"` [502] `ScrapeInteract502ErrorInteractWithScrapeBrowserSession` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.InteractWithScrapeBrowserSessionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `body` | `body` | `ScrapeInteractRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScrapeInteractRequest` | `scrapeInteractRequestSchema` | `src/models/scrape-interact-request.ts` |
| `ScrapeInteractResponse` | `scrapeInteractResponseSchema` | `src/models/scrape-interact-response.ts` |
| `ScrapeInteract400ErrorInteractWithScrapeBrowserSession` | `scrapeInteract400ErrorInteractWithScrapeBrowserSessionSchema` | `src/models/scrape-interact400-error-interact-with-scrape-browser-session.ts` |
| `ScrapeInteract402ErrorInteractWithScrapeBrowserSession` | `scrapeInteract402ErrorInteractWithScrapeBrowserSessionSchema` | `src/models/scrape-interact402-error-interact-with-scrape-browser-session.ts` |
| `ScrapeInteract403ErrorModel` | `scrapeInteract403ErrorModelSchema` | `src/models/scrape-interact403-error-model.ts` |
| `ScrapeInteract404ErrorModel` | `scrapeInteract404ErrorModelSchema` | `src/models/scrape-interact404-error-model.ts` |
| `ScrapeInteract409ErrorInteractWithScrapeBrowserSession` | `scrapeInteract409ErrorInteractWithScrapeBrowserSessionSchema` | `src/models/scrape-interact409-error-interact-with-scrape-browser-session.ts` |
| `ScrapeInteract410ErrorInteractWithScrapeBrowserSession` | `scrapeInteract410ErrorInteractWithScrapeBrowserSessionSchema` | `src/models/scrape-interact410-error-interact-with-scrape-browser-session.ts` |
| `ScrapeInteract429ErrorInteractWithScrapeBrowserSession` | `scrapeInteract429ErrorInteractWithScrapeBrowserSessionSchema` | `src/models/scrape-interact429-error-interact-with-scrape-browser-session.ts` |
| `ScrapeInteract502ErrorInteractWithScrapeBrowserSession` | `scrapeInteract502ErrorInteractWithScrapeBrowserSessionSchema` | `src/models/scrape-interact502-error-interact-with-scrape-browser-session.ts` |

### parseFile

- **Signature**: `parseFile(request: Scraping.ParseFileRequest, options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.ParseFileError>`
- **Wire**: `POST /parse`
- **Auth**: `bearerAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded; `options` travels as one `application/json` part. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.ParseFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"parse400ErrorParseFile"` [400] `Parse400ErrorParseFile` · `"parse402ErrorParseFile"` [402] `Parse402ErrorParseFile` · `"parse429ErrorParseFile"` [429] `Parse429ErrorParseFile` · `"parse500ErrorParseFile"` [500] `Parse500ErrorParseFile` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.ParseFileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `file` | `form` | `FileInput` | yes |
| `options` | `form` | `ParseOptions` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ParseOptions` | `parseOptionsSchema` | `src/models/parse-options.ts` |
| `ScrapeResponse` | `scrapeResponseSchema` | `src/models/scrape-response.ts` |
| `Parse400ErrorParseFile` | `parse400ErrorParseFileSchema` | `src/models/parse400-error-parse-file.ts` |
| `Parse402ErrorParseFile` | `parse402ErrorParseFileSchema` | `src/models/parse402-error-parse-file.ts` |
| `Parse429ErrorParseFile` | `parse429ErrorParseFileSchema` | `src/models/parse429-error-parse-file.ts` |
| `Parse500ErrorParseFile` | `parse500ErrorParseFileSchema` | `src/models/parse500-error-parse-file.ts` |

### scrapeAndExtractFromUrl

- **Signature**: `scrapeAndExtractFromUrl(request: Scraping.ScrapeAndExtractFromUrlRequest, options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.ScrapeAndExtractFromUrlError>`
- **Wire**: `POST /scrape`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScrapeResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.ScrapeAndExtractFromUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrape402ErrorScrapeAndExtractFromUrl"` [402] `Scrape402ErrorScrapeAndExtractFromUrl` · `"scrape429ErrorScrapeAndExtractFromUrl"` [429] `Scrape429ErrorScrapeAndExtractFromUrl` · `"scrape500ErrorScrapeAndExtractFromUrl"` [500] `Scrape500ErrorScrapeAndExtractFromUrl` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.ScrapeAndExtractFromUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ScrapeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScrapeRequest` | `scrapeRequestSchema` | `src/models/scrape-request.ts` |
| `ScrapeResponse` | `scrapeResponseSchema` | `src/models/scrape-response.ts` |
| `Scrape402ErrorScrapeAndExtractFromUrl` | `scrape402ErrorScrapeAndExtractFromUrlSchema` | `src/models/scrape402-error-scrape-and-extract-from-url.ts` |
| `Scrape429ErrorScrapeAndExtractFromUrl` | `scrape429ErrorScrapeAndExtractFromUrlSchema` | `src/models/scrape429-error-scrape-and-extract-from-url.ts` |
| `Scrape500ErrorScrapeAndExtractFromUrl` | `scrape500ErrorScrapeAndExtractFromUrlSchema` | `src/models/scrape500-error-scrape-and-extract-from-url.ts` |

### scrapeAndExtractFromUrls

- **Signature**: `scrapeAndExtractFromUrls(request: Scraping.ScrapeAndExtractFromUrlsRequest, options?: RequestOptions): ApiPromise<BatchScrapeResponseObj, Scraping.ScrapeAndExtractFromUrlsError>`
- **Wire**: `POST /batch/scrape`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchScrapeResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.ScrapeAndExtractFromUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"batchScrape402ErrorModel"` [402] `BatchScrape402ErrorModel` · `"batchScrape429ErrorModel"` [429] `BatchScrape429ErrorModel` · `"batchScrape500ErrorModel"` [500] `BatchScrape500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.ScrapeAndExtractFromUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchScrapeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchScrapeRequest` | `batchScrapeRequestSchema` | `src/models/batch-scrape-request.ts` |
| `BatchScrapeResponseObj` | `batchScrapeResponseObjSchema` | `src/models/batch-scrape-response-obj.ts` |
| `BatchScrape402ErrorModel` | `batchScrape402ErrorModelSchema` | `src/models/batch-scrape402-error-model.ts` |
| `BatchScrape429ErrorModel` | `batchScrape429ErrorModelSchema` | `src/models/batch-scrape429-error-model.ts` |
| `BatchScrape500ErrorModel` | `batchScrape500ErrorModelSchema` | `src/models/batch-scrape500-error-model.ts` |

### stopInteractiveScrapeBrowserSession

- **Signature**: `stopInteractiveScrapeBrowserSession(request: Scraping.StopInteractiveScrapeBrowserSessionRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Scraping.StopInteractiveScrapeBrowserSessionError>`
- **Wire**: `DELETE /scrape/{jobId}/interact`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Scraping.StopInteractiveScrapeBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"scrapeInteract403ErrorModel"` [403] `ScrapeInteract403ErrorModel` · `"scrapeInteract404ErrorModel"` [404] `ScrapeInteract404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scraping.StopInteractiveScrapeBrowserSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |
| `ScrapeInteract403ErrorModel` | `scrapeInteract403ErrorModelSchema` | `src/models/scrape-interact403-error-model.ts` |
| `ScrapeInteract404ErrorModel` | `scrapeInteract404ErrorModelSchema` | `src/models/scrape-interact404-error-model.ts` |

