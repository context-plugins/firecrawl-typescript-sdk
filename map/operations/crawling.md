<!-- Generated file — do not edit; regenerated with the SDK. -->

# Crawling — operations

Accessor: `client.crawling` · Source: `src/resources/crawling.ts` · 6 operations · Request and error types: namespace `Crawling`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCrawl

- **Signature**: `cancelCrawl(request: Crawling.CancelCrawlRequest, options?: RequestOptions): ApiPromise<CrawlResponse1, Crawling.CancelCrawlError>`
- **Wire**: `DELETE /crawl/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrawlResponse1`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.CancelCrawlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawl404Error1"` [404] `Crawl404Error1` · `"crawl500Error1"` [500] `Crawl500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.CancelCrawlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlResponse1` | `crawlResponse1Schema` | `src/models/crawl-response1.ts` |
| `Crawl404Error1` | `crawl404Error1Schema` | `src/models/crawl404-error1.ts` |
| `Crawl500Error1` | `crawl500Error1Schema` | `src/models/crawl500-error1.ts` |

### crawlParamsPreview

- **Signature**: `crawlParamsPreview(request: Crawling.CrawlParamsPreviewRequestParams, options?: RequestOptions): ApiPromise<CrawlParamsPreviewResponse, Crawling.CrawlParamsPreviewError>`
- **Wire**: `POST /crawl/params-preview`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrawlParamsPreviewResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.CrawlParamsPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawlParamsPreview400Error1"` [400] `CrawlParamsPreview400Error1` · `"crawlParamsPreview401Error1"` [401] `CrawlParamsPreview401Error1` · `"crawlParamsPreview500Error1"` [500] `CrawlParamsPreview500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.CrawlParamsPreviewRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CrawlParamsPreviewRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlParamsPreviewRequest` | `crawlParamsPreviewRequestSchema` | `src/models/crawl-params-preview-request.ts` |
| `CrawlParamsPreviewResponse` | `crawlParamsPreviewResponseSchema` | `src/models/crawl-params-preview-response.ts` |
| `CrawlParamsPreview400Error1` | `crawlParamsPreview400Error1Schema` | `src/models/crawl-params-preview400-error1.ts` |
| `CrawlParamsPreview401Error1` | `crawlParamsPreview401Error1Schema` | `src/models/crawl-params-preview401-error1.ts` |
| `CrawlParamsPreview500Error1` | `crawlParamsPreview500Error1Schema` | `src/models/crawl-params-preview500-error1.ts` |

### crawlUrls

- **Signature**: `crawlUrls(request: Crawling.CrawlUrlsRequest, options?: RequestOptions): ApiPromise<CrawlResponse, Crawling.CrawlUrlsError>`
- **Wire**: `POST /crawl`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrawlResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.CrawlUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawl402Error1"` [402] `Crawl402Error1` · `"crawl429Error1"` [429] `Crawl429Error1` · `"crawl500Error1"` [500] `Crawl500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.CrawlUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CrawlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlRequest` | `crawlRequestSchema` | `src/models/crawl-request.ts` |
| `CrawlResponse` | `crawlResponseSchema` | `src/models/crawl-response.ts` |
| `Crawl402Error1` | `crawl402Error1Schema` | `src/models/crawl402-error1.ts` |
| `Crawl429Error1` | `crawl429Error1Schema` | `src/models/crawl429-error1.ts` |
| `Crawl500Error1` | `crawl500Error1Schema` | `src/models/crawl500-error1.ts` |

### getActiveCrawls

- **Signature**: `getActiveCrawls(options?: RequestOptions): ApiPromise<CrawlActiveResponse, Crawling.GetActiveCrawlsError>`
- **Wire**: `GET /crawl/active`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlActiveResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.GetActiveCrawlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawlActive402Error1"` [402] `CrawlActive402Error1` · `"crawlActive429Error1"` [429] `CrawlActive429Error1` · `"crawlActive500Error1"` [500] `CrawlActive500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlActiveResponse` | `crawlActiveResponseSchema` | `src/models/crawl-active-response.ts` |
| `CrawlActive402Error1` | `crawlActive402Error1Schema` | `src/models/crawl-active402-error1.ts` |
| `CrawlActive429Error1` | `crawlActive429Error1Schema` | `src/models/crawl-active429-error1.ts` |
| `CrawlActive500Error1` | `crawlActive500Error1Schema` | `src/models/crawl-active500-error1.ts` |

### getCrawlErrors

- **Signature**: `getCrawlErrors(request: Crawling.GetCrawlErrorsRequest, options?: RequestOptions): ApiPromise<CrawlErrorsResponseObj, Crawling.GetCrawlErrorsError>`
- **Wire**: `GET /crawl/{id}/errors`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlErrorsResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.GetCrawlErrorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawlErrors402Error1"` [402] `CrawlErrors402Error1` · `"crawlErrors429Error1"` [429] `CrawlErrors429Error1` · `"crawlErrors500Error1"` [500] `CrawlErrors500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.GetCrawlErrorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlErrorsResponseObj` | `crawlErrorsResponseObjSchema` | `src/models/crawl-errors-response-obj.ts` |
| `CrawlErrors402Error1` | `crawlErrors402Error1Schema` | `src/models/crawl-errors402-error1.ts` |
| `CrawlErrors429Error1` | `crawlErrors429Error1Schema` | `src/models/crawl-errors429-error1.ts` |
| `CrawlErrors500Error1` | `crawlErrors500Error1Schema` | `src/models/crawl-errors500-error1.ts` |

### getCrawlStatus

- **Signature**: `getCrawlStatus(request: Crawling.GetCrawlStatusRequest, options?: RequestOptions): ApiPromise<CrawlStatusResponseObj, Crawling.GetCrawlStatusError>`
- **Wire**: `GET /crawl/{id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrawlStatusResponseObj`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Crawling.GetCrawlStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"crawl402Error1"` [402] `Crawl402Error1` · `"crawl429Error1"` [429] `Crawl429Error1` · `"crawl500Error1"` [500] `Crawl500Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crawling.GetCrawlStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrawlStatusResponseObj` | `crawlStatusResponseObjSchema` | `src/models/crawl-status-response-obj.ts` |
| `Crawl402Error1` | `crawl402Error1Schema` | `src/models/crawl402-error1.ts` |
| `Crawl429Error1` | `crawl429Error1Schema` | `src/models/crawl429-error1.ts` |
| `Crawl500Error1` | `crawl500Error1Schema` | `src/models/crawl500-error1.ts` |

