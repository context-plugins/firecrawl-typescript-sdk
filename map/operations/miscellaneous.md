<!-- Generated file — do not edit; regenerated with the SDK. -->

# Miscellaneous — operations

Accessor: `client.miscellaneous` · Source: `src/resources/miscellaneous.ts` · 1 operation · Request types: namespace `Miscellaneous`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getQueueStatus

- **Signature**: `getQueueStatus(options?: RequestOptions): ApiPromise<TeamQueueStatusResponse, ApiError>`
- **Wire**: `GET /team/queue-status`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamQueueStatusResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamQueueStatusResponse` | `teamQueueStatusResponseSchema` | `src/models/team-queue-status-response.ts` |

