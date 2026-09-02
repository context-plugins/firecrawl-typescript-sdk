<!-- Generated file — do not edit; regenerated with the SDK. -->

# SDK map — Firecrawl API (TypeScript)

> A generated table of contents for this SDK. Consult this map and its sub-pages to learn signatures, request-field placement, error types and server wiring **by lookup**. Model shapes are *not* duplicated here — the map names the file declaring each type and the schema value exported beside it; read the shape there. The compiler is the backstop: a wrong name fails to build.

|  |  |
| --- | --- |
| SDK display name | Firecrawl API |
| Package | `firecrawl-api` |
| Package version | `v2` |
| API spec version | `v2` |
| Import specifier | `firecrawl-api` — the package root is the **only** entry. Deep imports (`firecrawl-api/models/...`) do not resolve; the `exports` map exposes `.` and `./package.json` and nothing else |
| Module format | dual ESM + CommonJS, as folder dialects (`dist/esm`, `dist/commonjs`), each with its own `package.json` marker. No `.mjs`, `.cjs`, `.d.mts` or `.d.cts` files exist |
| Node floor | `>=20` (`engines.node`) |
| TypeScript floor | a resolver that reads `exports` (4.7+), plus whatever the pinned `zod` requires — `zod@4` needs 5.5 or later. The public `.d.ts` chain reaches `zod/v4-mini`, so this is a real constraint rather than a build-tool version |
| Runtime dependency | `zod` (`^3.25.0 \|\| ^4.0.0`), imported as `zod/v4-mini`. The only runtime dependency |
| Generator | APIMatic |

Staleness check: the API spec version above changes when the SDK is regenerated from a new spec. If a lookup here fails to compile, trust the compiler and re-read the source file named in the row.

All `Source` paths on this map and its sub-pages are relative to the **SDK root** — the directory holding this file and `package.json` — never to the page that carries them: a page two directories deep writes exactly what a page at the root would. The package ships its `src/` tree, so the same paths resolve inside `node_modules/firecrawl-api/` too. An import specifier ending `.js` inside that source is the NodeNext spelling of the sibling `.ts` file.

---

## Getting a client

```ts
import { FirecrawlApiClient, ServerEnvironment } from "firecrawl-api";

const client = new FirecrawlApiClient({
  serverEnvironment: ServerEnvironment.Production,
  bearerAuth: "YOUR_BEARER_TOKEN",
});
```

The only constructor is `new FirecrawlApiClient(clientOptions: Partial<ClientOptions> = {})`, so `new FirecrawlApiClient()` is valid. Resources are memoized lazy getters on the client — `client.monitoring`, `client.scraping`, `client.crawling`, `client.mapping`, `client.extraction`, `client.agent`, `client.billing`, `client.miscellaneous`, `client.account`, `client.search`, `client.interact`, `client.feedback`, `client.support`, `client.researchApi`, `client.developer`, `client.threatProtection` — and their classes are exported only for their merged namespaces and for `instanceof`; their constructors take engine internals that are not exported, so reach a resource only through its getter.

All `ClientOptions` fields (source: `src/client-options.ts`; every field is `readonly`):

| Field | Type | Default |
| --- | --- | --- |
| `serverEnvironment` | `ServerEnvironment` | `ServerEnvironment.Production` |
| `serverOptions` | `ServerOptions` | `{}` — each resolver merges its own per-environment defaults in |
| `timeout` | `number` (ms) | `60_000` |
| `fetch` | `FetchLike \| undefined` | the global `fetch`, resolved by the transport |
| `bearerAuth` | `TokenProvider \| undefined` | unset |

The 1 auth field is optional, and an unset one is not an error — the operation that wanted it simply sends no credential. What each one puts on the wire, and which operations require it, are under Servers & auth.

Two engine behaviours the table cannot show. A non-finite or non-positive `timeout` is **not** "no timeout" — the transport (`src/core/raw-client.ts`) falls back to its own ceiling and clamps anything above it. And when no `fetch` is reachable the **constructor** throws `SdkError`, not the first call.

**`ClientOptions.fetch` is the one extension point** — there are no hooks, no middleware and no interceptors, so a proxy, a custom agent, extra headers, retries or request logging all go here. A replacement **must forward `init.signal`** to whatever actually performs the request; spreading `...init` does it. Drop it and both the per-call signal and `timeout` go inert — the call neither aborts nor times out.

**Cancellation.** The `signal` on `RequestOptions` is the whole per-request surface. An already-aborted signal rejects immediately, `err.cause` is whatever was passed to `abort()`, and the client-level `timeout` surfaces through the same branch with `err.kind === "timeout"`. There is no per-request timeout.

The entire per-request surface is the optional second argument of every operation:

| Type | Members | Source |
| --- | --- | --- |
| `RequestOptions` | `signal?: AbortSignal` | `src/core/api-request.ts` |

**Not on this SDK.** These are absent by design, not undocumented. This table ships with `src/core/` and is versioned with it.

| You might reach for | Reality |
| --- | --- |
| `maxRetries`, backoff, `Retry-After` handling | no retries. A failed call rejects once |
| a logger, `logLevel`, request/response logging | none. `src/core/` contains no `console` call |
| hooks, middleware, interceptors, `onRequest`/`onResponse` | none. `fetch` is the one extension point |
| pagination, `for await`, auto-paging helpers | no operation is paginated and nothing is async-iterable |
| SSE, `text/event-stream`, `ReadableStream` | no streaming. Every decoder reads the body to completion |
| `FormData`, `Blob`, `File`, multipart, binary bodies | none. The only body kinds are empty, JSON, form-urlencoded and text |
| per-request `headers`, `timeout`, `baseUrl`, idempotency key | none. `RequestOptions` is `{ signal }` |
| the raw `fetch` `Response` | deliberately unreachable. `status` and `headers` are on `asApiResult()` and on a thrown `ResponseError` |

---

## Error-handling model (read once — applies to every operation)

Operations are **throw-based**, and failures fall into **two disjoint families**. Neither is `instanceof` the other, so the two branches can never overlap and a complete `catch` needs both. `instanceof` is reliable **within one dialect**: a process that loads both — `import` in one file, `require` in another — gets two independent copies of every error class, and `instanceof` across that boundary is `false`. Narrow on `err.kind` or on `err.payload.kind` there, or on `err.name`, which is stable across copies.

- **Family A — the API answered with an error status.** The call rejects with `ResponseError`, or with a subclass of it where the spec declared error bodies for that operation. `err.payload` is a discriminated union whose `kind` names the **response schema the spec declared**, *not* the status code — so two statuses sharing one schema share one arm, and `"undeclared"` is an always-present arm carrying the raw bytes.
- **Family B — no usable response was produced.** The call rejects with a member of the `FirecrawlApiError` set. `FirecrawlApiError` is **abstract**: use it for `instanceof`, never construct it.

Core types (public members with their declared types; all are `readonly`):

| Type | Public members | Source |
| --- | --- | --- |
| `ResponseError<P>` | `status: number` · `headers: Headers` · `payload: ErrorPayload<P>`, and a `message` of the form `<status> <statusText>` | `src/core/response-error.ts` |
| `Declared<K, B>` | `kind: K` · `body: B` | `src/core/response-error.ts` |
| `ErrorPayload<P>` | `P` or `{ kind: "undeclared"; rawBody: ArrayBuffer }` | `src/core/response-error.ts` |
| `FirecrawlApiError` (abstract; declared as `CoreError`) | `kind: ErrorKind` · `message` · `cause` | `src/core/errors.ts` |
| `SchemaError` | `kind: "schema"` · `rawBody: unknown` | `src/core/validation/schema-error.ts` |
| `AuthError` | `kind: "auth"` · `failures: readonly unknown[]` | `src/core/errors.ts` |
| `ApiResult<T, E>` | on success `{ ok: true; status; headers; value: T }`, on failure `{ ok: false; status; headers; errorMessage: string; error }` — `error` carries the **payload**, not the error object | `src/core/api-promise.ts` |

`ErrorKind` is one value per Family B class: `connection` (the `fetch` call rejected, or the body read failed mid-stream), `timeout` (the client-level timeout elapsed), `abort` (the per-call signal aborted, including one that was already aborted), `sdk` (a defect on the SDK side), `schema` (a value failed its schema in **either** direction — inbound the response body was malformed, outbound nothing was sent at all), and `auth` (a credential could not be **obtained**).

**`AuthError` is about obtaining a credential, never about being refused one.** A 401 *from the API* is a Family A `ResponseError` like any other status, so the two are disjoint and one `catch` arm cannot absorb the other. A 401 does have one auth consequence: it invalidates whatever that operation's scheme had cached, so the **next** call re-acquires. The current request is not retried — see Servers & auth.

```ts
try {
  const response = await client.monitoring.createMonitor({ body });
} catch (err) {
  if (err instanceof ResponseError) {
    // TODO: the API answered with an error status — read err.status and err.payload
  }
  if (err instanceof FirecrawlApiError) {
    // TODO: no usable response was produced — err.kind says which
  }
}
```

A typed subclass narrows further, on `err.payload.kind`. Which arms an operation declares, with the status each covers, is the **Error arms** bullet on its page below.

**Matcher precedence** for a subclass with several arms: an exact numeric status is looked up across the whole table **first**; only then does the first covering wildcard or range win.

**The non-throwing form exists on every operation.** `.asApiResult()` returns `ApiResult<T, E>` and does **not** reject for an HTTP error status — it still rejects for Family B. It must be called on the value the operation returned: `ApiPromise` overrides `Symbol.species`, so `.then()`, `.catch()` and `.finally()` hand back a plain `Promise` and the method is gone.

Of **52 operations**, **45** declare typed error bodies and **7** reject with the base `ResponseError`, whose payload is always the `"undeclared"` arm.

---

## Operations — by resource (16 groups, 52 operations)

Each page below carries one block per operation, with bullets in the fixed order **Server**, **Signature**, **Wire**, **Auth**, **Request body**, **SDK-sent**, **Returns**, **Error**, **Error arms**, then a **Fields** table mapping every request field to the channel it travels on, and a **Type sources** table naming the declaring file and schema value of every type the operation mentions. With `api-reference.md` documenting operations only, that table is the route from an operation to the file declaring what it takes.

**Each block states what is specific to its operation. Everything in the table below holds for EVERY operation unless that operation says otherwise, so a block silent on one of these points is telling you the default here applies — take it and move on rather than opening the source to confirm it.**

| Applies to every operation | Stated where | A block departs from it only by |
| --- | --- | --- |
| **Call shape `op(request, options?)`** — one flat request object first, the per-call options second. There is no positional overload, and no per-call base URL, header, timeout, retry or auth override | here, Getting a client | never — it always holds |
| **The request object is flat and channel-blind.** A field named `body` *is* the whole request body; every other field is fanned out to path, query, header or form by the SDK. Nothing in the object is nested by channel | here | never — the **Fields** table `Channel` column always resolves it |
| **Throw-based, returning `ApiPromise<T, E>`.** `await` it for `T`; call `.asApiResult()` on the returned value for the non-throwing `ApiResult<T, E>`. No operation is result-only | here, Error-handling model | never |
| **`E` is the base `ResponseError`** and the payload is always the `"undeclared"` arm | Error-handling model | the spec declared error bodies — the **Error** bullet names a subclass and an **Error arms** bullet gives each arm's tag, status and body |
| **The request body and its media type are stated on every block**, by a **Request body** bullet that is never omitted. `none` means no body **and no `Content-Type` header** | here | never — the bullet is always present |
| **Resolves once, to one whole value.** No pagination, no streaming, no SSE, no async iterables, no partial results, no multipart and no binary anywhere | here, Not on this SDK | never at this SDK version |
| **Server group `default`** | here, Servers & auth | the operation is on another group — its block carries a **Server** bullet |
| **Every operation states its auth requirement**, by an **Auth** bullet that is never omitted — one scheme, a composition over schemes, or `none` for a public operation | here, Servers & auth | never — the bullet is always present |
| **Every value is schema-encoded before the request is built** — a wrong type or format rejects and nothing is sent. **An omitted field that has a default is still sent, with that default**, filled by the SDK rather than by the server | here, Models | the field has a default — it appears in the **Fields** table `Default` column |
| **Field names are TypeScript camelCase and the wire name is the same** | here | some field differs — the **Fields** table gains a `Wire` column, where an em dash means "same as the field name" |
| **Arrays repeat their key and objects bracket-expand** | the serialization block below | never — this SDK declares no per-field serialization style, so every array takes this one |

**Wire serialization, once, for every channel** (source: `src/core/param-value.ts`, `src/core/url.ts`, `src/core/headers.ts`, `src/core/params.ts`). This block ships with `src/core/` and is versioned with it:

- **`path`** takes no style. An array is comma-joined with each element percent-encoded **separately**; an object becomes one percent-encoded JSON document inside the segment. A field whose encoded value is `undefined` throws `SdkError` naming the unfilled placeholder; `null` collapses the segment.
- **`header`** takes no style. An array is comma-joined un-encoded (OpenAPI `simple`). `undefined` says nothing, while `null` and an empty array are tombstones that remove the header. Later layers win by **lowercased** name, in the order body content type, then client defaults, then operation.
- **`query`** and **`form`** repeat an array's key and bracket-expand an object at any depth (`filter[status]=open`, `ranges[amount][min]=10`). An array of *objects* bracket-expands per element with **no index**, so element boundaries collapse.
- Nullish **fields** are dropped from every channel except `path`, where `null` collapses the segment. A nullish array **element** is dropped, so an all-nullish array emits no key at all.
- `form` bodies use RFC 1866 encoding (space becomes `+`); `query` uses `%20`. On the wire both key and value go through `encodeURIComponent`, plus a further escape of `!`, `'`, `(`, `)` and `*`.

**The verb and route are on the pages below**, where a map for a language whose method names are derived from the route can leave them to the source. A TypeScript method name carries none of it, and a `path` field row is unreadable without the route template it fills.

**Endpoint prose is not on this map.** Where the *semantics* of an operation decide what you must pass — a field whose value changes server-side behaviour, an ordering or exclusivity rule between fields — read `api-reference.md`, whose entries are keyed by the same signature these pages print. Blocks here give you the contract: names, channels, types, defaults, errors.

| Resource (`client.X`) | Ops | Page |
| --- | --- | --- |
| `monitoring` | 8 | [map/operations/monitoring.md](map/operations/monitoring.md) |
| `scraping` | 9 | [map/operations/scraping.md](map/operations/scraping.md) |
| `crawling` | 6 | [map/operations/crawling.md](map/operations/crawling.md) |
| `mapping` | 1 | [map/operations/mapping.md](map/operations/mapping.md) |
| `extraction` | 2 | [map/operations/extraction.md](map/operations/extraction.md) |
| `agent` | 3 | [map/operations/agent.md](map/operations/agent.md) |
| `billing` | 4 | [map/operations/billing.md](map/operations/billing.md) |
| `miscellaneous` | 1 | [map/operations/miscellaneous.md](map/operations/miscellaneous.md) |
| `account` | 1 | [map/operations/account.md](map/operations/account.md) |
| `search` | 2 | [map/operations/search.md](map/operations/search.md) |
| `interact` | 4 | [map/operations/interact.md](map/operations/interact.md) |
| `feedback` | 2 | [map/operations/feedback.md](map/operations/feedback.md) |
| `support` | 2 | [map/operations/support.md](map/operations/support.md) |
| `researchApi` | 3 | [map/operations/research-api.md](map/operations/research-api.md) |
| `developer` | 2 | [map/operations/developer.md](map/operations/developer.md) |
| `threatProtection` | 2 | [map/operations/threat-protection.md](map/operations/threat-protection.md) |

---

## Models — where they live, how to build them

**Shapes live only in the source.** Every module under `src/models/` declares exactly one model type and the schema value beside it, and both are re-exported from the package root. So there are two facts per type, and the map gives both: the **names you import** and the **file you read**.

```ts
import { type Action, actionSchema } from "firecrawl-api";
```

Take the pair from an operation's **Type sources** table. **Do not derive the path from the type name** — the transform is not reversible in general, and the table is the authority. There is no default export.

| Group | Count | Directory |
| --- | --- | --- |
| Objects | 303 | `src/models/` |
| Enums (open; const companion plus schema) | 85 | `src/models/` |
| Unions without a discriminant | 16 | `src/models/unions/` |

**Conventions.** Every model is a plain `type`, not a class — build one with an object literal; there is no constructor and no builder. `f: T` is required, `f?: T` is optional (omit the key), and `f: T | null` is a **required, nullable** field where `null` is a value distinct from an omitted key. Optional properties are declared `f?: T`, not `f?: T | undefined`, so under `exactOptionalPropertyTypes` you must **omit or spread** an absent field rather than assign `undefined` to it.

**Schema companions.** `Schema<T, W = Encoded<T>>` is `{ decode(v: unknown): T; encode(v: unknown): W }`, so a schema value is directly usable both ways. `Encoded<T>` is the wire projection — a `Date` becomes `string | number`, a `Uint8Array` becomes a base64 `string`, recursing through arrays and objects. `EnumSchema<T>` adds `readonly values: readonly T[]`, so an enum's known set is testable at run time.

**Enums are open, and are not TypeScript `enum`s.** Each is a `const` companion object plus a union that includes `(string & {})` or `(number & {})`, so **any** value of the right base type is assignable and the schema validates the base type only, never membership. That is deliberate: an unrecognized server value round-trips instead of throwing. Use `.values` to test membership yourself.

| Enum | Members (member to wire value) | Schema value |
| --- | --- | --- |
| `ChangeStatus` | `New` to `"new"` · `Same` to `"same"` · `Changed` to `"changed"` · `Removed` to `"removed"` | `changeStatusSchema` |
| `ColorScheme` | `Light` to `"light"` · `Dark` to `"dark"` | `colorSchemeSchema` |
| `Confidence` | `High` to `"high"` · `Medium` to `"medium"` · `Low` to `"low"` | `confidenceSchema` |
| `Direction` | `Up` to `"up"` · `Down` to `"down"` | `directionSchema` |
| `Doc` | `Ok` to `"ok"` · `Degraded` to `"degraded"` · `Unavailable` to `"unavailable"` · `Skipped` to `"skipped"` | `docSchema` |
| `Endpoint` | `Search` to `"search"` · `Scrape` to `"scrape"` · `Parse` to `"parse"` · `Map` to `"map"` | `endpointSchema` |
| `Endpoint2` | `Scrape` to `"scrape"` · `Crawl` to `"crawl"` · `BatchScrape` to `"batch_scrape"` · `Search` to `"search"` · `Extract` to `"extract"` · `Llmstxt` to `"llmstxt"` · `DeepResearch` to `"deep_research"` · `Map` to `"map"` · `Agent` to `"agent"` · `Browser` to `"browser"` · `Interact` to `"interact"` | `endpoint2Schema` |
| `Enterprise` | `Anon` to `"anon"` · `Zdr` to `"zdr"` | `enterpriseSchema` |
| `Event` | `MonitorPage` to `"monitor.page"` · `MonitorCheckCompleted` to `"monitor.check.completed"` | `eventSchema` |
| `Event1` | `Completed` to `"completed"` · `Page` to `"page"` · `Failed` to `"failed"` · `Started` to `"started"` | `event1Schema` |
| `FailurePolicy` | `Open` to `"open"` · `Closed` to `"closed"` | `failurePolicySchema` |
| `FailurePolicy1` | `Open` to `"open"` · `Closed` to `"closed"` | `failurePolicy1Schema` |
| `Format` | `A0` to `"A0"` · `A1` to `"A1"` · `A2` to `"A2"` · `A3` to `"A3"` · `A4` to `"A4"` · `A5` to `"A5"` · `A6` to `"A6"` · `Letter` to `"Letter"` · `Legal` to `"Legal"` · `Tabloid` to `"Tabloid"` · `Ledger` to `"Ledger"` | `formatSchema` |
| `Issue` | `Ok` to `"ok"` · `Degraded` to `"degraded"` · `Unavailable` to `"unavailable"` · `Skipped` to `"skipped"` | `issueSchema` |
| `Language` | `Python` to `"python"` · `Node` to `"node"` · `Bash` to `"bash"` | `languageSchema` |
| `Mode` | `GitDiff` to `"git-diff"` · `Json` to `"json"` | `modeSchema` |
| `Mode1` | `Fast` to `"fast"` · `Auto` to `"auto"` · `Ocr` to `"ocr"` | `mode1Schema` |
| `Mode2` | `Accurate` to `"accurate"` · `Aggressive` to `"aggressive"` · `Fast` to `"fast"` | `mode2Schema` |
| `Mode3` | `Off` to `"off"` · `Normal` to `"normal"` | `mode3Schema` |
| `Mode4` | `Fast` to `"fast"` · `Auto` to `"auto"` · `Ocr` to `"ocr"` | `mode4Schema` |
| `Mode6` | `Off` to `"off"` · `Normal` to `"normal"` | `mode6Schema` |
| `Model` | `Spark1Mini` to `"spark-1-mini"` · `Spark1Pro` to `"spark-1-pro"` | `modelSchema` |
| `Model1` | `Spark1Pro` to `"spark-1-pro"` · `Spark1Mini` to `"spark-1-mini"` | `model1Schema` |
| `Proxy` | `Basic` to `"basic"` · `Enhanced` to `"enhanced"` · `Auto` to `"auto"` | `proxySchema` |
| `Proxy1` | `Basic` to `"basic"` · `Auto` to `"auto"` | `proxy1Schema` |
| `PullRequest` | `Ok` to `"ok"` · `Degraded` to `"degraded"` · `Unavailable` to `"unavailable"` · `Skipped` to `"skipped"` | `pullRequestSchema` |
| `Rating` | `Good` to `"good"` · `Partial` to `"partial"` · `Bad` to `"bad"` | `ratingSchema` |
| `Readme` | `Ok` to `"ok"` · `Degraded` to `"degraded"` · `Unavailable` to `"unavailable"` · `Skipped` to `"skipped"` | `readmeSchema` |
| `RedactPiiEntity` | `Person` to `"PERSON"` · `Email` to `"EMAIL"` · `Phone` to `"PHONE"` · `Location` to `"LOCATION"` · `Financial` to `"FINANCIAL"` · `Secret` to `"SECRET"` | `redactPiiEntitySchema` |
| `ReplaceStyle` | `Tag` to `"tag"` · `Mask` to `"mask"` · `Remove` to `"remove"` | `replaceStyleSchema` |
| `SearchWindow` | `_5M` to `"5m"` · `_15M` to `"15m"` · `_1H` to `"1h"` · `_6H` to `"6h"` · `_24H` to `"24h"` · `_7D` to `"7d"` | `searchWindowSchema` |
| `Sitemap` | `Skip` to `"skip"` · `Include` to `"include"` · `Only` to `"only"` | `sitemapSchema` |
| `Sitemap1` | `Skip` to `"skip"` · `Include` to `"include"` | `sitemap1Schema` |
| `Sitemap2` | `Skip` to `"skip"` · `Include` to `"include"` · `Only` to `"only"` | `sitemap2Schema` |
| `Skills1` | `Only` to `"only"` | `skills1Schema` |
| `Status` | `Active` to `"active"` · `Paused` to `"paused"` | `statusSchema` |
| `Status1` | `Active` to `"active"` · `Paused` to `"paused"` · `Deleted` to `"deleted"` | `status1Schema` |
| `Status2` | `Queued` to `"queued"` · `Running` to `"running"` · `Completed` to `"completed"` · `Failed` to `"failed"` · `Partial` to `"partial"` · `SkippedOverlap` to `"skipped_overlap"` | `status2Schema` |
| `Status3` | `Same` to `"same"` · `New` to `"new"` · `Changed` to `"changed"` · `Removed` to `"removed"` · `Error` to `"error"` | `status3Schema` |
| `Status4` | `Completed` to `"completed"` · `Processing` to `"processing"` · `Failed` to `"failed"` · `Cancelled` to `"cancelled"` | `status4Schema` |
| `Status7` | `Cancelled` to `"cancelled"` | `status7Schema` |
| `Status9` | `Processing` to `"processing"` · `Completed` to `"completed"` · `Failed` to `"failed"` | `status9Schema` |
| `Trigger` | `Scheduled` to `"scheduled"` · `Manual` to `"manual"` | `triggerSchema` |
| `Type` | `Scrape` to `"scrape"` | `typeSchema` |
| `Type1` | `Markdown` to `"markdown"` | `type1Schema` |
| `Type10` | `Branding` to `"branding"` | `type10Schema` |
| `Type11` | `Product` to `"product"` | `type11Schema` |
| `Type12` | `Menu` to `"menu"` | `type12Schema` |
| `Type13` | `Audio` to `"audio"` | `type13Schema` |
| `Type14` | `Video` to `"video"` | `type14Schema` |
| `Type15` | `Question` to `"question"` | `type15Schema` |
| `Type16` | `Highlights` to `"highlights"` | `type16Schema` |
| `Type17` | `Pdf` to `"pdf"` | `type17Schema` |
| `Type18` | `Wait` to `"wait"` | `type18Schema` |
| `Type19` | `Wait` to `"wait"` | `type19Schema` |
| `Type2` | `Summary` to `"summary"` | `type2Schema` |
| `Type20` | `Screenshot` to `"screenshot"` | `type20Schema` |
| `Type21` | `Click` to `"click"` | `type21Schema` |
| `Type22` | `Write` to `"write"` | `type22Schema` |
| `Type23` | `Press` to `"press"` | `type23Schema` |
| `Type24` | `Scroll` to `"scroll"` | `type24Schema` |
| `Type25` | `Scrape` to `"scrape"` | `type25Schema` |
| `Type26` | `ExecuteJavascript` to `"executeJavascript"` | `type26Schema` |
| `Type27` | `Pdf` to `"pdf"` | `type27Schema` |
| `Type28` | `Crawl` to `"crawl"` | `type28Schema` |
| `Type29` | `Search` to `"search"` | `type29Schema` |
| `Type3` | `Html` to `"html"` | `type3Schema` |
| `Type30` | `Added` to `"added"` · `Removed` to `"removed"` · `Changed` to `"changed"` | `type30Schema` |
| `Type39` | `Doc` to `"doc"` · `Issue` to `"issue"` · `PullRequest` to `"pull_request"` · `Readme` to `"readme"` | `type39Schema` |
| `Type4` | `RawHtml` to `"rawHtml"` | `type4Schema` |
| `Type40` | `Web` to `"web"` | `type40Schema` |
| `Type42` | `News` to `"news"` | `type42Schema` |
| `Type43` | `Github` to `"github"` | `type43Schema` |
| `Type44` | `Research` to `"research"` | `type44Schema` |
| `Type5` | `Links` to `"links"` | `type5Schema` |
| `Type6` | `Images` to `"images"` | `type6Schema` |
| `Type7` | `Screenshot` to `"screenshot"` | `type7Schema` |
| `Type8` | `Json` to `"json"` | `type8Schema` |
| `Type9` | `ChangeTracking` to `"changeTracking"` | `type9Schema` |
| `Visibility` | `Visible` to `"visible"` · `Hidden` to `"hidden"` | `visibilitySchema` |
| `Endpoint1` | `Scrape` to `"scrape"` · `Crawl` to `"crawl"` · `BatchScrape` to `"batch_scrape"` · `Search` to `"search"` · `Extract` to `"extract"` · `Llmstxt` to `"llmstxt"` · `DeepResearch` to `"deep_research"` · `Map` to `"map"` · `Agent` to `"agent"` · `Browser` to `"browser"` · `Interact` to `"interact"` | `endpoint1Schema` |
| `Mode5` | `Similar` to `"similar"` · `Citers` to `"citers"` · `References` to `"references"` | `mode5Schema` |
| `Skills` | `Only` to `"only"` | `skillsSchema` |
| `Status10` | `Active` to `"active"` · `Destroyed` to `"destroyed"` | `status10Schema` |
| `Types1` | `Doc` to `"doc"` · `Issue` to `"issue"` · `PullRequest` to `"pull_request"` · `Readme` to `"readme"` | `types1Schema` |

**Unions.** A discriminated union is narrowed with an exhaustive `switch` on its tag, with no fallback arm and no type guard to import. One without a discriminant is narrowed on the shape of its arms.

| Union | Variants | Narrow with | Source |
| --- | --- | --- | --- |
| `Action` | no discriminant | `typeof`, or an `in` check | `src/models/unions/action.ts` |
| `AnyOtherMetadata` | no discriminant | `typeof`, or an `in` check | `src/models/unions/any-other-metadata.ts` |
| `Category` | no discriminant | `typeof`, or an `in` check | `src/models/unions/category.ts` |
| `Description` | no discriminant | `typeof`, or an `in` check | `src/models/unions/description.ts` |
| `Format1` | no discriminant | `typeof`, or an `in` check | `src/models/unions/format1.ts` |
| `Formats` | no discriminant | `typeof`, or an `in` check | `src/models/unions/formats.ts` |
| `Keywords` | no discriminant | `typeof`, or an `in` check | `src/models/unions/keywords.ts` |
| `Language1` | no discriminant | `typeof`, or an `in` check | `src/models/unions/language1.ts` |
| `MonitorTarget` | no discriminant | `typeof`, or an `in` check | `src/models/unions/monitor-target.ts` |
| `ParseFormat` | no discriminant | `typeof`, or an `in` check | `src/models/unions/parse-format.ts` |
| `ParseFormats` | no discriminant | `typeof`, or an `in` check | `src/models/unions/parse-formats.ts` |
| `RedactPii` | no discriminant | `typeof`, or an `in` check | `src/models/unions/redact-pii.ts` |
| `SearchResearchPapersResponse` | no discriminant | `typeof`, or an `in` check | `src/models/unions/search-research-papers-response.ts` |
| `Source1` | no discriminant | `typeof`, or an `in` check | `src/models/unions/source1.ts` |
| `Title` | no discriminant | `typeof`, or an `in` check | `src/models/unions/title.ts` |
| `Wait` | no discriminant | `typeof`, or an `in` check | `src/models/unions/wait.ts` |

**Wire-name divergences.** Only these model properties are sent and received under a different name; every other property uses its TypeScript name verbatim.

| Type | Property | Wire key |
| --- | --- | --- |
| `AgentRequest` | `strictConstrainToUrLs` | `strictConstrainToURLs` |
| `BatchScrapeRequest` | `ignoreInvalidUrLs` | `ignoreInvalidURLs` |
| `BatchScrapeRequest` | `redactPii` | `redactPII` |
| `BatchScrapeResponseObj` | `invalidUrLs` | `invalidURLs` |
| `Coverage` | `pullRequest` | `pull_request` |
| `CrawlRequest` | `regexOnFullUrl` | `regexOnFullURL` |
| `Data4` | `deduplicateSimilarUrLs` | `deduplicateSimilarURLs` |
| `Data7` | `apiVersion` | `api_version` |
| `Data7` | `createdAt` | `created_at` |
| `ExtractRequest` | `ignoreInvalidUrLs` | `ignoreInvalidURLs` |
| `ExtractResponse` | `invalidUrLs` | `invalidURLs` |
| `Metadata` | `sourceUrl` | `sourceURL` |
| `Metadata` | `anyOtherMetadata` | `<any other metadata>` |
| `Metadata1` | `sourceUrl` | `sourceURL` |
| `Metadata1` | `anyOtherMetadata` | `<any other metadata>` |
| `Metadata3` | `sourceUrl` | `sourceURL` |
| `ParseOptions` | `redactPii` | `redactPII` |
| `ScrapeRequest` | `redactPii` | `redactPII` |
| `ScrapeOptions` | `redactPii` | `redactPII` |
| `SearchDeveloperRequest` | `minStars` | `min_stars` |
| `SearchDeveloperRequest` | `maxStars` | `max_stars` |
| `SearchRequest` | `ignoreInvalidUrLs` | `ignoreInvalidURLs` |
| `TeamActivityResponse` | `hasMore` | `has_more` |

---

## Servers & auth

**Authentication is per operation.** Every operation declares the requirement it enforces and the SDK sends exactly that: **52 of the 52 operations** require a credential and **0** are public. Each block on a page above carries an **Auth** bullet naming its requirement, `none` included. There is no client-global switch and no per-call override.

| Scheme (as an **Auth** bullet names it) | Configured with | What the SDK sends |
| --- | --- | --- |
| `bearerAuth` | `bearerAuth` | `Authorization: Bearer <token>` |

A scheme **contributes** headers, query parameters and cookies rather than mutating the request, so a credential is encoded by exactly the code that encodes an operation's own parameters. The auth layer goes on **last**, which means a scheme's `Authorization` wins over one the operation declared.

**Composition is emitted, not configured.** Where the spec puts two schemes in one requirement the SDK sends **both**; where it lists alternatives the SDK sends the **first configured** one, in the order the **Auth** bullet prints them. The combinators that express this (`allAuth`, `anyAuth`, `noneAuth`) live in the generated resource modules and are **not exported**.

**A credential may be a function.** Every field typed `TokenProvider` is re-read on **every** request with no caching, so a key can rotate without rebuilding the client. An empty string counts as absent, and a function is treated as present without being invoked.

**An unconfigured scheme does not throw.** The request goes out without that credential and the server decides. So a 401 on a call you believed was authenticated is usually an unset credential field rather than an SDK failure — check the operation's **Auth** bullet against what the client was given.

**A 401 invalidates, it does not retry.** On a **401** — 401 only, not 403 — the SDK clears whatever that operation's scheme had cached, so the *next* call re-acquires. The current request still rejects with the operation's `ResponseError`. There is no retry loop on this SDK, and the credential fields are on `ClientOptions`.

**Environments.** `ClientOptions.serverEnvironment` selects one for the whole client (source: `src/servers.ts`). `ServerEnvironment` is a `const` object with a derived union type, not a TypeScript `enum` — and unlike the model enums it is **closed**, so only the values below are assignable.

| `ServerEnvironment` member | Value |
| --- | --- |
| `ServerEnvironment.Production` *(default)* | `production` |

**Server groups.** 1 logical server; each operation is bound to one at generation time, and a block carries a **Server** bullet only when its group is not `default`.

| Group | Options type |
| --- | --- |
| `default` | `DefaultServerOptions` |

**Base URLs and overrides.** One row per group-and-environment pair, so the table stays four columns wide however many environments a spec declares. Every cell is overridden at `serverOptions.<group>.<environment>.<name>`, where `<name>` is `baseUrl` for the whole template or the variable name for one substitution. An override merges with the built-in defaults **per pair, key by key**.

| Group | Environment | Base URL template | Template variables (default) |
| --- | --- | --- | --- |
| `default` | `production` | `https://api.firecrawl.dev/v2` | — |

A `baseUrl` override replaces the template verbatim; variable values are percent-encoded into it, and templates are expanded per request rather than once at construction. An environment value the SDK does not know throws `SdkError` when a server is resolved — at the first call, not at construction. It is the one failure on this surface that throws **synchronously** out of the operation method, so a `try`/`await` catches it but `.asApiResult()` and `.catch()` never see it.

---

## Runtime & packaging

The facts that change what you type, and the floors that decide whether the package loads at all. This section is the home for all of them.

|  |  |
| --- | --- |
| One entry, two dialects | `import` resolves `dist/esm`, `require` resolves `dist/commonjs`, both through the single `.` export. In a TypeScript CommonJS file the typed spelling is `import sdk = require("firecrawl-api")`; a plain `require` destructure works at run time but yields no types. `instanceof` is reliable **within** one dialect — if your app loads both, the two copies declare separate error classes |
| Consumer compiler settings | Under `exactOptionalPropertyTypes`, **omit or spread** an absent optional rather than assigning `undefined` to it. Under `verbatimModuleSyntax`, names that carry no runtime value (the options types, every model type) must be imported with `import type` |
| Required globals, and only these | Always: `fetch` (or a replacement passed as the `fetch` option), `AbortController`, `Headers`, `URL`, `setTimeout` and `clearTimeout`, `JSON`, `BigInt`. Nothing else — no credential this SDK sends reaches for a further global. |
| Values that cross the boundary | `Date` for `date-time`, `string` for `date`, `ArrayBuffer` for an undeclared error body, `Headers` on a result and on a thrown `ResponseError`. The engine also carries a `bigint` int64 path and a base64 `bytes()` codec, reached only where a model uses them |
| Browser distribution | The package ships `dist/esm` and `dist/commonjs` and nothing else — **no bundle, no UMD file, no CDN artifact**. Use it through a bundler, which resolves `zod/v4-mini`, deduplicates it against your own copy and tree-shakes the rest |
| Other runtimes | Deno, Bun, Cloudflare Workers and Vercel Edge are all likely to work — the SDK needs only the globals above and imports no Node built-in — but **none of them is tested for this package**, so nothing here claims support for them |

The browser floor comes from the emitted output rather than the sources: `tshy` builds at `target: ES2022`, so native `#private` fields and methods survive into `dist/`.

| Browser | Minimum | Set by |
| --- | --- | --- |
| Chrome / Edge | **85** | `String.prototype.replaceAll`, logical assignment (`??=`) |
| Firefox | **90** | private class fields and methods |
| Safari / iOS Safari | **15** | private class **methods** |

That table is the **module-load** floor: below it the SDK fails while the module is evaluating, not at the first call. Two things degrade quietly above it. `{ cause }` on the `Error` constructor needs Chrome 93, Firefox 91 or Safari 15, so below that `err.cause` is `undefined`. More consequentially, **cancellation needs `AbortController.abort(reason)` and `AbortSignal.reason`**, which arrived in Chrome 98, Firefox 97 and Safari 15.4 — between the module-load floor and those versions the engine still aborts the request but produces no typed error at all.

