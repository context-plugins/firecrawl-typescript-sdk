<!-- Generated file — do not edit; regenerated with the SDK. -->

# Interact — operations

Accessor: `client.interact` · Source: `src/resources/interact.ts` · 4 operations · Request and error types: namespace `Interact`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBrowserSession

- **Signature**: `createBrowserSession(request: Interact.CreateBrowserSessionRequest, options?: RequestOptions): ApiPromise<InteractResponse, Interact.CreateBrowserSessionError>`
- **Wire**: `POST /interact`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InteractResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Interact.CreateBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"interact402ErrorModel"` [402] `Interact402ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Interact.CreateBrowserSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InteractRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InteractRequest` | `interactRequestSchema` | `src/models/interact-request.ts` |
| `InteractResponse` | `interactResponseSchema` | `src/models/interact-response.ts` |
| `Interact402ErrorModel` | `interact402ErrorModelSchema` | `src/models/interact402-error-model.ts` |

### deleteBrowserSession

- **Signature**: `deleteBrowserSession(request: Interact.DeleteBrowserSessionRequest, options?: RequestOptions): ApiPromise<InteractResponseDeleteBrowserSession, Interact.DeleteBrowserSessionError>`
- **Wire**: `DELETE /interact/{sessionId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InteractResponseDeleteBrowserSession`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Interact.DeleteBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"interact402ErrorModel"` [402] `Interact402ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Interact.DeleteBrowserSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InteractResponseDeleteBrowserSession` | `interactResponseDeleteBrowserSessionSchema` | `src/models/interact-response-delete-browser-session.ts` |
| `Interact402ErrorModel` | `interact402ErrorModelSchema` | `src/models/interact402-error-model.ts` |

### executeBrowserCode

- **Signature**: `executeBrowserCode(request: Interact.ExecuteBrowserCodeRequest, options?: RequestOptions): ApiPromise<InteractExecuteResponse, Interact.ExecuteBrowserCodeError>`
- **Wire**: `POST /interact/{sessionId}/execute`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InteractExecuteResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Interact.ExecuteBrowserCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"interactExecute402ErrorExecuteBrowserCode"` [402] `InteractExecute402ErrorExecuteBrowserCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Interact.ExecuteBrowserCodeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionId` | `path` | `string` | yes |
| `body` | `body` | `InteractExecuteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InteractExecuteRequest` | `interactExecuteRequestSchema` | `src/models/interact-execute-request.ts` |
| `InteractExecuteResponse` | `interactExecuteResponseSchema` | `src/models/interact-execute-response.ts` |
| `InteractExecute402ErrorExecuteBrowserCode` | `interactExecute402ErrorExecuteBrowserCodeSchema` | `src/models/interact-execute402-error-execute-browser-code.ts` |

### listBrowserSessions

- **Signature**: `listBrowserSessions(request?: Interact.ListBrowserSessionsRequest, options?: RequestOptions): ApiPromise<InteractResponseListBrowserSessions, Interact.ListBrowserSessionsError>`
- **Wire**: `GET /interact`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InteractResponseListBrowserSessions`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Interact.ListBrowserSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"interact402ErrorModel"` [402] `Interact402ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Interact.ListBrowserSessionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `status` | `query` | `StatusDestroyed` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusDestroyed` | `statusDestroyedSchema` | `src/models/status-destroyed.ts` |
| `InteractResponseListBrowserSessions` | `interactResponseListBrowserSessionsSchema` | `src/models/interact-response-list-browser-sessions.ts` |
| `Interact402ErrorModel` | `interact402ErrorModelSchema` | `src/models/interact402-error-model.ts` |

