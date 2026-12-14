<!-- Generated file — do not edit; regenerated with the SDK. -->

# Crawling — operations

Accessor: `client.crawling` · Source: `src/resources/crawling.ts` · 6 operations · Request and error types: namespace `Crawling`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCrawl

- **Signature**: `cancelCrawl(request: Crawling.CancelCrawlRequest, options?: RequestOptions): ApiPromise<CrawlResponseCancelCrawl, Crawling.CancelCrawlError>`
- **Wire**: `DELETE /crawl/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrawlResponseCancelCrawl`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.CancelCrawlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawl404ErrorCancelCrawl"` [404] `Crawl404ErrorCancelCrawl` · `"crawl500ErrorModel"` [500] `Crawl500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.CancelCrawlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlResponseCancelCrawl` | `crawlResponseCancelCrawlSchema` | `src/models/crawl-response-cancel-crawl.ts` |
| `Crawl404ErrorCancelCrawl` | `crawl404ErrorCancelCrawlSchema` | `src/models/crawl404-error-cancel-crawl.ts` |
| `Crawl500ErrorModel` | `crawl500ErrorModelSchema` | `src/models/crawl500-error-model.ts` |

### crawlParamsPreview

- **Signature**: `crawlParamsPreview(request: Crawling.CrawlParamsPreviewRequestParams, options?: RequestOptions): ApiPromise<CrawlParamsPreviewResponse, Crawling.CrawlParamsPreviewError>`
- **Wire**: `POST /crawl/params-preview`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrawlParamsPreviewResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.CrawlParamsPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawlParamsPreview400ErrorCrawlParamsPreview"` [400] `CrawlParamsPreview400ErrorCrawlParamsPreview` · `"crawlParamsPreview401ErrorCrawlParamsPreview"` [401] `CrawlParamsPreview401ErrorCrawlParamsPreview` · `"crawlParamsPreview500ErrorCrawlParamsPreview"` [500] `CrawlParamsPreview500ErrorCrawlParamsPreview` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.CrawlParamsPreviewRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CrawlParamsPreviewRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlParamsPreviewRequest` | `crawlParamsPreviewRequestSchema` | `src/models/crawl-params-preview-request.ts` |
| `CrawlParamsPreviewResponse` | `crawlParamsPreviewResponseSchema` | `src/models/crawl-params-preview-response.ts` |
| `CrawlParamsPreview400ErrorCrawlParamsPreview` | `crawlParamsPreview400ErrorCrawlParamsPreviewSchema` | `src/models/crawl-params-preview400-error-crawl-params-preview.ts` |
| `CrawlParamsPreview401ErrorCrawlParamsPreview` | `crawlParamsPreview401ErrorCrawlParamsPreviewSchema` | `src/models/crawl-params-preview401-error-crawl-params-preview.ts` |
| `CrawlParamsPreview500ErrorCrawlParamsPreview` | `crawlParamsPreview500ErrorCrawlParamsPreviewSchema` | `src/models/crawl-params-preview500-error-crawl-params-preview.ts` |

### crawlUrls

- **Signature**: `crawlUrls(request: Crawling.CrawlUrlsRequest, options?: RequestOptions): ApiPromise<CrawlResponse, Crawling.CrawlUrlsError>`
- **Wire**: `POST /crawl`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrawlResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.CrawlUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawl402ErrorModel"` [402] `Crawl402ErrorModel` · `"crawl429ErrorModel"` [429] `Crawl429ErrorModel` · `"crawl500ErrorModel"` [500] `Crawl500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.CrawlUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CrawlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlRequest` | `crawlRequestSchema` | `src/models/crawl-request.ts` |
| `CrawlResponse` | `crawlResponseSchema` | `src/models/crawl-response.ts` |
| `Crawl402ErrorModel` | `crawl402ErrorModelSchema` | `src/models/crawl402-error-model.ts` |
| `Crawl429ErrorModel` | `crawl429ErrorModelSchema` | `src/models/crawl429-error-model.ts` |
| `Crawl500ErrorModel` | `crawl500ErrorModelSchema` | `src/models/crawl500-error-model.ts` |

### getActiveCrawls

- **Signature**: `getActiveCrawls(options?: RequestOptions): ApiPromise<CrawlActiveResponse, Crawling.GetActiveCrawlsError>`
- **Wire**: `GET /crawl/active`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlActiveResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.GetActiveCrawlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawlActive402ErrorGetActiveCrawls"` [402] `CrawlActive402ErrorGetActiveCrawls` · `"crawlActive429ErrorGetActiveCrawls"` [429] `CrawlActive429ErrorGetActiveCrawls` · `"crawlActive500ErrorGetActiveCrawls"` [500] `CrawlActive500ErrorGetActiveCrawls` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlActiveResponse` | `crawlActiveResponseSchema` | `src/models/crawl-active-response.ts` |
| `CrawlActive402ErrorGetActiveCrawls` | `crawlActive402ErrorGetActiveCrawlsSchema` | `src/models/crawl-active402-error-get-active-crawls.ts` |
| `CrawlActive429ErrorGetActiveCrawls` | `crawlActive429ErrorGetActiveCrawlsSchema` | `src/models/crawl-active429-error-get-active-crawls.ts` |
| `CrawlActive500ErrorGetActiveCrawls` | `crawlActive500ErrorGetActiveCrawlsSchema` | `src/models/crawl-active500-error-get-active-crawls.ts` |

### getCrawlErrors

- **Signature**: `getCrawlErrors(request: Crawling.GetCrawlErrorsRequest, options?: RequestOptions): ApiPromise<CrawlErrorsResponseObj, Crawling.GetCrawlErrorsError>`
- **Wire**: `GET /crawl/{id}/errors`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlErrorsResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.GetCrawlErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawlErrors402ErrorGetCrawlErrors"` [402] `CrawlErrors402ErrorGetCrawlErrors` · `"crawlErrors429ErrorGetCrawlErrors"` [429] `CrawlErrors429ErrorGetCrawlErrors` · `"crawlErrors500ErrorGetCrawlErrors"` [500] `CrawlErrors500ErrorGetCrawlErrors` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.GetCrawlErrorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlErrorsResponseObj` | `crawlErrorsResponseObjSchema` | `src/models/crawl-errors-response-obj.ts` |
| `CrawlErrors402ErrorGetCrawlErrors` | `crawlErrors402ErrorGetCrawlErrorsSchema` | `src/models/crawl-errors402-error-get-crawl-errors.ts` |
| `CrawlErrors429ErrorGetCrawlErrors` | `crawlErrors429ErrorGetCrawlErrorsSchema` | `src/models/crawl-errors429-error-get-crawl-errors.ts` |
| `CrawlErrors500ErrorGetCrawlErrors` | `crawlErrors500ErrorGetCrawlErrorsSchema` | `src/models/crawl-errors500-error-get-crawl-errors.ts` |

### getCrawlStatus

- **Signature**: `getCrawlStatus(request: Crawling.GetCrawlStatusRequest, options?: RequestOptions): ApiPromise<CrawlStatusResponseObj, Crawling.GetCrawlStatusError>`
- **Wire**: `GET /crawl/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlStatusResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.GetCrawlStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawl402ErrorModel"` [402] `Crawl402ErrorModel` · `"crawl429ErrorModel"` [429] `Crawl429ErrorModel` · `"crawl500ErrorModel"` [500] `Crawl500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.GetCrawlStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlStatusResponseObj` | `crawlStatusResponseObjSchema` | `src/models/crawl-status-response-obj.ts` |
| `Crawl402ErrorModel` | `crawl402ErrorModelSchema` | `src/models/crawl402-error-model.ts` |
| `Crawl429ErrorModel` | `crawl429ErrorModelSchema` | `src/models/crawl429-error-model.ts` |
| `Crawl500ErrorModel` | `crawl500ErrorModelSchema` | `src/models/crawl500-error-model.ts` |

