<!-- Generated file — do not edit; regenerated with the SDK. -->

# Agent — operations

Accessor: `client.agent` · Source: `src/resources/agent.ts` · 3 operations · Request and error types: namespace `Agent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelAgent

- **Signature**: `cancelAgent(request: Agent.CancelAgentRequest, options?: RequestOptions): ApiPromise<SuccessResponse, ApiError>`
- **Wire**: `DELETE /agent/{jobId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SuccessResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Agent.CancelAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SuccessResponse` | `successResponseSchema` | `src/models/success-response.ts` |

### getAgentStatus

- **Signature**: `getAgentStatus(request: Agent.GetAgentStatusRequest, options?: RequestOptions): ApiPromise<AgentResponseGetAgentStatus, ApiError>`
- **Wire**: `GET /agent/{jobId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AgentResponseGetAgentStatus`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Agent.GetAgentStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentResponseGetAgentStatus` | `agentResponseGetAgentStatusSchema` | `src/models/agent-response-get-agent-status.ts` |

### startAgent

- **Signature**: `startAgent(request: Agent.StartAgentRequest, options?: RequestOptions): ApiPromise<AgentResponse, Agent.StartAgentError>`
- **Wire**: `POST /agent`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"`, an instance of `Agent.StartAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"agent402ErrorStartAgent"` [402] `Agent402ErrorStartAgent` · `"agent429ErrorStartAgent"` [429] `Agent429ErrorStartAgent` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agent.StartAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentRequest` | `agentRequestSchema` | `src/models/agent-request.ts` |
| `AgentResponse` | `agentResponseSchema` | `src/models/agent-response.ts` |
| `Agent402ErrorStartAgent` | `agent402ErrorStartAgentSchema` | `src/models/agent402-error-start-agent.ts` |
| `Agent429ErrorStartAgent` | `agent429ErrorStartAgentSchema` | `src/models/agent429-error-start-agent.ts` |

