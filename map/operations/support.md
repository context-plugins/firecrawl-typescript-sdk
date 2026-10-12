<!-- Generated file — do not edit; regenerated with the SDK. -->

# Support — operations

Accessor: `client.support` · Source: `src/resources/support.ts` · 2 operations · Request and error types: namespace `Support`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### askSupportAgent

- **Signature**: `askSupportAgent(request: Support.AskSupportAgentRequest, options?: RequestOptions): ApiPromise<SupportAskResponse, Support.AskSupportAgentError>`
- **Wire**: `POST /support/ask`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SupportAskResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Support.AskSupportAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"supportProxyErrorResponse"` [400] `SupportProxyErrorResponse` · `"supportProxyErrorResponse2"` [401] `SupportProxyErrorResponse` · `"supportProxyErrorResponse3"` [503] `SupportProxyErrorResponse` · `"supportProxyErrorResponse4"` [504] `SupportProxyErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Support.AskSupportAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SupportAskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SupportAskRequest` | `supportAskRequestSchema` | `src/models/support-ask-request.ts` |
| `SupportAskResponse` | `supportAskResponseSchema` | `src/models/support-ask-response.ts` |
| `SupportProxyErrorResponse` | `supportProxyErrorResponseSchema` | `src/models/support-proxy-error-response.ts` |

### searchSupportDocs

- **Signature**: `searchSupportDocs(request: Support.SearchSupportDocsRequest, options?: RequestOptions): ApiPromise<SupportDocsSearchResponse, Support.SearchSupportDocsError>`
- **Wire**: `POST /support/docs-search`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SupportDocsSearchResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Support.SearchSupportDocsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"supportProxyErrorResponse"` [400] `SupportProxyErrorResponse` · `"supportProxyErrorResponse2"` [401] `SupportProxyErrorResponse` · `"supportProxyErrorResponse3"` [503] `SupportProxyErrorResponse` · `"supportProxyErrorResponse4"` [504] `SupportProxyErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Support.SearchSupportDocsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SupportDocsSearchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SupportDocsSearchRequest` | `supportDocsSearchRequestSchema` | `src/models/support-docs-search-request.ts` |
| `SupportDocsSearchResponse` | `supportDocsSearchResponseSchema` | `src/models/support-docs-search-response.ts` |
| `SupportProxyErrorResponse` | `supportProxyErrorResponseSchema` | `src/models/support-proxy-error-response.ts` |

