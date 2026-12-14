<!-- Generated file — do not edit; regenerated with the SDK. -->

# Monitoring — operations

Accessor: `client.monitoring` · Source: `src/resources/monitoring.ts` · 8 operations · Request and error types: namespace `Monitoring`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMonitor

- **Signature**: `createMonitor(request: Monitoring.CreateMonitorRequest, options?: RequestOptions): ApiPromise<MonitorResponse, Monitoring.CreateMonitorError>`
- **Wire**: `POST /monitor`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MonitorResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Monitoring.CreateMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitoring.CreateMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MonitorCreateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MonitorCreateRequest` | `monitorCreateRequestSchema` | `src/models/monitor-create-request.ts` |
| `MonitorResponse` | `monitorResponseSchema` | `src/models/monitor-response.ts` |

### deleteMonitor

- **Signature**: `deleteMonitor(request: Monitoring.DeleteMonitorRequest, options?: RequestOptions): ApiPromise<SuccessResponse, Monitoring.DeleteMonitorError>`
- **Wire**: `DELETE /monitor/{monitorId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Monitoring.DeleteMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitoring.DeleteMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |

### getMonitor

- **Signature**: `getMonitor(request: Monitoring.GetMonitorRequest, options?: RequestOptions): ApiPromise<MonitorResponse, Monitoring.GetMonitorError>`
- **Wire**: `GET /monitor/{monitorId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MonitorResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Monitoring.GetMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitoring.GetMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MonitorResponse` | `monitorResponseSchema` | `src/models/monitor-response.ts` |

### getMonitorCheck

- **Signature**: `getMonitorCheck(request: Monitoring.GetMonitorCheckRequest, options?: RequestOptions): ApiPromise<MonitorCheckDetailResponse, Monitoring.GetMonitorCheckError>`
- **Wire**: `GET /monitor/{monitorId}/checks/{checkId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MonitorCheckDetailResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Monitoring.GetMonitorCheckError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitoring.GetMonitorCheckRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes | — |
| `checkId` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `25` |
| `skip` | `query` | `number` | no | `0` |
| `status` | `query` | `StatusSame` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusSame` | `statusSameSchema` | `src/models/status-same.ts` |
| `MonitorCheckDetailResponse` | `monitorCheckDetailResponseSchema` | `src/models/monitor-check-detail-response.ts` |

### listMonitorChecks

- **Signature**: `listMonitorChecks(request: Monitoring.ListMonitorChecksRequest, options?: RequestOptions): ApiPromise<MonitorCheckListResponse, ApiError>`
- **Wire**: `GET /monitor/{monitorId}/checks`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MonitorCheckListResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Monitoring.ListMonitorChecksRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `25` |
| `offset` | `query` | `number` | no | `0` |
| `status` | `query` | `StatusQueued` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusQueued` | `statusQueuedSchema` | `src/models/status-queued.ts` |
| `MonitorCheckListResponse` | `monitorCheckListResponseSchema` | `src/models/monitor-check-list-response.ts` |

### listMonitors

- **Signature**: `listMonitors(request?: Monitoring.ListMonitorsRequest, options?: RequestOptions): ApiPromise<MonitorListResponse, ApiError>`
- **Wire**: `GET /monitor`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MonitorListResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Monitoring.ListMonitorsRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `25` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `MonitorListResponse` | `monitorListResponseSchema` | `src/models/monitor-list-response.ts` |

### runMonitor

- **Signature**: `runMonitor(request: Monitoring.RunMonitorRequest, options?: RequestOptions): ApiPromise<MonitorRunResponse, Monitoring.RunMonitorError>`
- **Wire**: `POST /monitor/{monitorId}/run`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MonitorRunResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Monitoring.RunMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitoring.RunMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MonitorRunResponse` | `monitorRunResponseSchema` | `src/models/monitor-run-response.ts` |

### updateMonitor

- **Signature**: `updateMonitor(request: Monitoring.UpdateMonitorRequest, options?: RequestOptions): ApiPromise<MonitorResponse, Monitoring.UpdateMonitorError>`
- **Wire**: `PATCH /monitor/{monitorId}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MonitorResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Monitoring.UpdateMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitoring.UpdateMonitorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |
| `body` | `body` | `MonitorUpdateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MonitorUpdateRequest` | `monitorUpdateRequestSchema` | `src/models/monitor-update-request.ts` |
| `MonitorResponse` | `monitorResponseSchema` | `src/models/monitor-response.ts` |

