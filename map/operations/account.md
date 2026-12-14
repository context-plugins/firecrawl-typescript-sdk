<!-- Generated file — do not edit; regenerated with the SDK. -->

# Account — operations

Accessor: `client.account` · Source: `src/resources/account.ts` · 1 operation · Request types: namespace `Account`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `firecrawl-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getActivity

- **Signature**: `getActivity(request?: Account.GetActivityRequest, options?: RequestOptions): ApiPromise<TeamActivityResponse, ApiError>`
- **Wire**: `GET /team/activity`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamActivityResponse`
- **Error**: `FirecrawlApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Account.GetActivityRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `endpoint` | `query` | `EndpointGetActivity` | no | — |
| `limit` | `query` | `number` | no | `50` |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `EndpointGetActivity` | `endpointGetActivitySchema` | `src/models/endpoint-get-activity.ts` |
| `TeamActivityResponse` | `teamActivityResponseSchema` | `src/models/team-activity-response.ts` |

