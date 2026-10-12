<!-- Generated file — do not edit; regenerated with the SDK. -->

# Feedback — operations

Accessor: `client.feedback` · Source: `src/resources/feedback.ts` · 2 operations · Request and error types: namespace `Feedback`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### submitEndpointFeedback

- **Signature**: `submitEndpointFeedback(request: Feedback.SubmitEndpointFeedbackRequest, options?: RequestOptions): ApiPromise<FeedbackResponse, Feedback.SubmitEndpointFeedbackError>`
- **Wire**: `POST /feedback`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FeedbackResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Feedback.SubmitEndpointFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"feedbackErrorResponse"` [400] `FeedbackErrorResponse` · `"feedbackErrorResponse2"` [403] `FeedbackErrorResponse` · `"feedbackErrorResponse3"` [404] `FeedbackErrorResponse` · `"feedbackErrorResponse4"` [409] `FeedbackErrorResponse` · `"feedbackErrorResponse5"` [500] `FeedbackErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feedback.SubmitEndpointFeedbackRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EndpointFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EndpointFeedbackRequest` | `endpointFeedbackRequestSchema` | `src/models/endpoint-feedback-request.ts` |
| `FeedbackResponse` | `feedbackResponseSchema` | `src/models/feedback-response.ts` |
| `FeedbackErrorResponse` | `feedbackErrorResponseSchema` | `src/models/feedback-error-response.ts` |

### submitSearchFeedback

- **Signature**: `submitSearchFeedback(request: Feedback.SubmitSearchFeedbackRequest, options?: RequestOptions): ApiPromise<FeedbackResponse, Feedback.SubmitSearchFeedbackError>`
- **Wire**: `POST /search/{jobId}/feedback`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FeedbackResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Feedback.SubmitSearchFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"feedbackErrorResponse"` [400] `FeedbackErrorResponse` · `"feedbackErrorResponse2"` [403] `FeedbackErrorResponse` · `"feedbackErrorResponse3"` [404] `FeedbackErrorResponse` · `"feedbackErrorResponse4"` [409] `FeedbackErrorResponse` · `"feedbackErrorResponse5"` [500] `FeedbackErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feedback.SubmitSearchFeedbackRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `body` | `body` | `SearchFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchFeedbackRequest` | `searchFeedbackRequestSchema` | `src/models/search-feedback-request.ts` |
| `FeedbackResponse` | `feedbackResponseSchema` | `src/models/feedback-response.ts` |
| `FeedbackErrorResponse` | `feedbackErrorResponseSchema` | `src/models/feedback-error-response.ts` |

