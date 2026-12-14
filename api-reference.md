# Reference

> Source: [FirecrawlApiClient](src/client.ts)

## Monitoring

> Source: [Monitoring](src/resources/monitoring.ts)

<details>
<summary><code>createMonitor(request: Monitoring.CreateMonitorRequest, options?: RequestOptions): ApiPromise&lt;MonitorResponse, Monitoring.CreateMonitorError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.createMonitor({
    body: {
      name: "Blog monitor",
      schedule: { text: "every 30 minutes", timezone: "UTC" },
      notification: { email: { enabled: true, recipients: ["alerts@example.com"], includeDiffs: true } },
      targets: [{ type: Type.Scrape, urls: ["https://example.com/blog"] }],
      goal: "Notify me when a new blog post is published or the headline changes",
    },
  });
  // TODO: Handle 'response' of type MonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitoring.CreateMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .createMonitor({
    body: {
      name: "Blog monitor",
      schedule: { text: "every 30 minutes", timezone: "UTC" },
      notification: { email: { enabled: true, recipients: ["alerts@example.com"], includeDiffs: true } },
      targets: [{ type: Type.Scrape, urls: ["https://example.com/blog"] }],
      goal: "Notify me when a new blog post is published or the headline changes",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[MonitorCreateRequest](src/models/monitor-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.createMonitor(request)`

- **OnSuccess**: <code>[MonitorResponse](src/models/monitor-response.ts)</code>
- **OnError**: throws <code>[Monitoring.CreateMonitorError](src/resources/monitoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitoring.createMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorResponse, Monitoring.CreateMonitorError&gt;</code>, with `result.value` of type <code>[MonitorResponse](src/models/monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMonitor(request: Monitoring.DeleteMonitorRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Monitoring.DeleteMonitorError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.deleteMonitor({
    monitorId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitoring.DeleteMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .deleteMonitor({ monitorId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The monitor ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.deleteMonitor(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Monitoring.DeleteMonitorError](src/resources/monitoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitoring.deleteMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Monitoring.DeleteMonitorError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMonitor(request: Monitoring.GetMonitorRequest, options?: RequestOptions): ApiPromise&lt;MonitorResponse, Monitoring.GetMonitorError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.getMonitor({ monitorId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type MonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitoring.GetMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .getMonitor({ monitorId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The monitor ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.getMonitor(request)`

- **OnSuccess**: <code>[MonitorResponse](src/models/monitor-response.ts)</code>
- **OnError**: throws <code>[Monitoring.GetMonitorError](src/resources/monitoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitoring.getMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorResponse, Monitoring.GetMonitorError&gt;</code>, with `result.value` of type <code>[MonitorResponse](src/models/monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMonitorCheck(request: Monitoring.GetMonitorCheckRequest, options?: RequestOptions): ApiPromise&lt;MonitorCheckDetailResponse, Monitoring.GetMonitorCheckError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.getMonitorCheck({
    monitorId: "00000000-0000-0000-0000-000000000000",
    checkId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type MonitorCheckDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitoring.GetMonitorCheckError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .getMonitorCheck({
    monitorId: "00000000-0000-0000-0000-000000000000",
    checkId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorCheckDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The monitor ID |
| <code>checkId</code> | <code>string</code> | The monitor check ID |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 25 |
| <code>skip?</code> | <code>number</code> | Number of page results to skip. Use the `next` URL from the previous response for pagination.<br>**Default**: 0 |
| <code>status?</code> | <code>[StatusSame](src/models/status-same.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.getMonitorCheck(request)`

- **OnSuccess**: <code>[MonitorCheckDetailResponse](src/models/monitor-check-detail-response.ts)</code>
- **OnError**: throws <code>[Monitoring.GetMonitorCheckError](src/resources/monitoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitoring.getMonitorCheck(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorCheckDetailResponse, Monitoring.GetMonitorCheckError&gt;</code>, with `result.value` of type <code>[MonitorCheckDetailResponse](src/models/monitor-check-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMonitorChecks(request: Monitoring.ListMonitorChecksRequest, options?: RequestOptions): ApiPromise&lt;MonitorCheckListResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.listMonitorChecks({
    monitorId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type MonitorCheckListResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .listMonitorChecks({ monitorId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorCheckListResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The monitor ID |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 25 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>status?</code> | <code>[StatusQueued](src/models/status-queued.ts)</code> | Filter checks by status. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.listMonitorChecks(request)`

- **OnSuccess**: <code>[MonitorCheckListResponse](src/models/monitor-check-list-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.monitoring.listMonitorChecks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorCheckListResponse, ApiError&gt;</code>, with `result.value` of type <code>[MonitorCheckListResponse](src/models/monitor-check-list-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMonitors(request?: Monitoring.ListMonitorsRequest, options?: RequestOptions): ApiPromise&lt;MonitorListResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.listMonitors();
  // TODO: Handle 'response' of type MonitorListResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring.listMonitors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorListResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 25 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.listMonitors(request)`

- **OnSuccess**: <code>[MonitorListResponse](src/models/monitor-list-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.monitoring.listMonitors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorListResponse, ApiError&gt;</code>, with `result.value` of type <code>[MonitorListResponse](src/models/monitor-list-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>runMonitor(request: Monitoring.RunMonitorRequest, options?: RequestOptions): ApiPromise&lt;MonitorRunResponse, Monitoring.RunMonitorError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.runMonitor({ monitorId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type MonitorRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitoring.RunMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .runMonitor({ monitorId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The monitor ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.runMonitor(request)`

- **OnSuccess**: <code>[MonitorRunResponse](src/models/monitor-run-response.ts)</code>
- **OnError**: throws <code>[Monitoring.RunMonitorError](src/resources/monitoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitoring.runMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorRunResponse, Monitoring.RunMonitorError&gt;</code>, with `result.value` of type <code>[MonitorRunResponse](src/models/monitor-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMonitor(request: Monitoring.UpdateMonitorRequest, options?: RequestOptions): ApiPromise&lt;MonitorResponse, Monitoring.UpdateMonitorError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitoring.updateMonitor({
    monitorId: "00000000-0000-0000-0000-000000000000",
    body: { schedule: { text: "every 15 minutes starting at :07" }, status: Status.Active },
  });
  // TODO: Handle 'response' of type MonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitoring.UpdateMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitoring
  .updateMonitor({
    monitorId: "00000000-0000-0000-0000-000000000000",
    body: { schedule: { text: "every 15 minutes starting at :07" }, status: Status.Active },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The monitor ID |
| <code>body</code> | <code>[MonitorUpdateRequest](src/models/monitor-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitoring.updateMonitor(request)`

- **OnSuccess**: <code>[MonitorResponse](src/models/monitor-response.ts)</code>
- **OnError**: throws <code>[Monitoring.UpdateMonitorError](src/resources/monitoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitoring.updateMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MonitorResponse, Monitoring.UpdateMonitorError&gt;</code>, with `result.value` of type <code>[MonitorResponse](src/models/monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Scraping

> Source: [Scraping](src/resources/scraping.ts)

<details>
<summary><code>cancelBatchScrape(request: Scraping.CancelBatchScrapeRequest, options?: RequestOptions): ApiPromise&lt;BatchScrapeResponse, Scraping.CancelBatchScrapeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.cancelBatchScrape({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type BatchScrapeResponse
} catch (err) {
  // TODO: Handle 'err' of type Scraping.CancelBatchScrapeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .cancelBatchScrape({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchScrapeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the batch scrape job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.cancelBatchScrape(request)`

- **OnSuccess**: <code>[BatchScrapeResponse](src/models/batch-scrape-response.ts)</code>
- **OnError**: throws <code>[Scraping.CancelBatchScrapeError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.cancelBatchScrape(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchScrapeResponse, Scraping.CancelBatchScrapeError&gt;</code>, with `result.value` of type <code>[BatchScrapeResponse](src/models/batch-scrape-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBatchScrapeErrors(request: Scraping.GetBatchScrapeErrorsRequest, options?: RequestOptions): ApiPromise&lt;CrawlErrorsResponseObj, Scraping.GetBatchScrapeErrorsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.getBatchScrapeErrors({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type CrawlErrorsResponseObj
} catch (err) {
  // TODO: Handle 'err' of type Scraping.GetBatchScrapeErrorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .getBatchScrapeErrors({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlErrorsResponseObj
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the batch scrape job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.getBatchScrapeErrors(request)`

- **OnSuccess**: <code>[CrawlErrorsResponseObj](src/models/crawl-errors-response-obj.ts)</code>
- **OnError**: throws <code>[Scraping.GetBatchScrapeErrorsError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.getBatchScrapeErrors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlErrorsResponseObj, Scraping.GetBatchScrapeErrorsError&gt;</code>, with `result.value` of type <code>[CrawlErrorsResponseObj](src/models/crawl-errors-response-obj.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBatchScrapeStatus(request: Scraping.GetBatchScrapeStatusRequest, options?: RequestOptions): ApiPromise&lt;BatchScrapeStatusResponseObj, Scraping.GetBatchScrapeStatusError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.getBatchScrapeStatus({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type BatchScrapeStatusResponseObj
} catch (err) {
  // TODO: Handle 'err' of type Scraping.GetBatchScrapeStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .getBatchScrapeStatus({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchScrapeStatusResponseObj
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the batch scrape job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.getBatchScrapeStatus(request)`

- **OnSuccess**: <code>[BatchScrapeStatusResponseObj](src/models/batch-scrape-status-response-obj.ts)</code>
- **OnError**: throws <code>[Scraping.GetBatchScrapeStatusError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.getBatchScrapeStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchScrapeStatusResponseObj, Scraping.GetBatchScrapeStatusError&gt;</code>, with `result.value` of type <code>[BatchScrapeStatusResponseObj](src/models/batch-scrape-status-response-obj.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScrapeStatus(request: Scraping.GetScrapeStatusRequest, options?: RequestOptions): ApiPromise&lt;ScrapeResponse, Scraping.GetScrapeStatusError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.getScrapeStatus({ jobId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ScrapeResponse
} catch (err) {
  // TODO: Handle 'err' of type Scraping.GetScrapeStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .getScrapeStatus({ jobId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScrapeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.getScrapeStatus(request)`

- **OnSuccess**: <code>[ScrapeResponse](src/models/scrape-response.ts)</code>
- **OnError**: throws <code>[Scraping.GetScrapeStatusError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.getScrapeStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScrapeResponse, Scraping.GetScrapeStatusError&gt;</code>, with `result.value` of type <code>[ScrapeResponse](src/models/scrape-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>interactWithScrapeBrowserSession(request: Scraping.InteractWithScrapeBrowserSessionRequest, options?: RequestOptions): ApiPromise&lt;ScrapeInteractResponse, Scraping.InteractWithScrapeBrowserSessionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.interactWithScrapeBrowserSession({
    jobId: "00000000-0000-0000-0000-000000000000",
    body: { code: "some example string" },
  });
  // TODO: Handle 'response' of type ScrapeInteractResponse
} catch (err) {
  // TODO: Handle 'err' of type Scraping.InteractWithScrapeBrowserSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .interactWithScrapeBrowserSession({
    jobId: "00000000-0000-0000-0000-000000000000",
    body: { code: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScrapeInteractResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The scrape job ID |
| <code>body</code> | <code>[ScrapeInteractRequest](src/models/scrape-interact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.interactWithScrapeBrowserSession(request)`

- **OnSuccess**: <code>[ScrapeInteractResponse](src/models/scrape-interact-response.ts)</code>
- **OnError**: throws <code>[Scraping.InteractWithScrapeBrowserSessionError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.interactWithScrapeBrowserSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScrapeInteractResponse, Scraping.InteractWithScrapeBrowserSessionError&gt;</code>, with `result.value` of type <code>[ScrapeInteractResponse](src/models/scrape-interact-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>parseFile(request: Scraping.ParseFileRequest, options?: RequestOptions): ApiPromise&lt;ScrapeResponse, Scraping.ParseFileError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.parseFile({ file: new Uint8Array() });
  // TODO: Handle 'response' of type ScrapeResponse
} catch (err) {
  // TODO: Handle 'err' of type Scraping.ParseFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping.parseFile({ file: new Uint8Array() }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScrapeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>file</code> | <code>FileInput</code> | The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv. |
| <code>options?</code> | <code>[ParseOptions](src/models/parse-options.ts)</code> | Optional parse options sent as JSON in the multipart `options` field. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.parseFile(request)`

- **OnSuccess**: <code>[ScrapeResponse](src/models/scrape-response.ts)</code>
- **OnError**: throws <code>[Scraping.ParseFileError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.parseFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScrapeResponse, Scraping.ParseFileError&gt;</code>, with `result.value` of type <code>[ScrapeResponse](src/models/scrape-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scrapeAndExtractFromUrl(request: Scraping.ScrapeAndExtractFromUrlRequest, options?: RequestOptions): ApiPromise&lt;ScrapeResponse, Scraping.ScrapeAndExtractFromUrlError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.scrapeAndExtractFromUrl({ body: { url: "https://example.com" } });
  // TODO: Handle 'response' of type ScrapeResponse
} catch (err) {
  // TODO: Handle 'err' of type Scraping.ScrapeAndExtractFromUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .scrapeAndExtractFromUrl({ body: { url: "https://example.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScrapeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ScrapeRequest](src/models/scrape-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.scrapeAndExtractFromUrl(request)`

- **OnSuccess**: <code>[ScrapeResponse](src/models/scrape-response.ts)</code>
- **OnError**: throws <code>[Scraping.ScrapeAndExtractFromUrlError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.scrapeAndExtractFromUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScrapeResponse, Scraping.ScrapeAndExtractFromUrlError&gt;</code>, with `result.value` of type <code>[ScrapeResponse](src/models/scrape-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scrapeAndExtractFromUrls(request: Scraping.ScrapeAndExtractFromUrlsRequest, options?: RequestOptions): ApiPromise&lt;BatchScrapeResponseObj, Scraping.ScrapeAndExtractFromUrlsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.scrapeAndExtractFromUrls({
    body: { urls: ["https://example.com"] },
  });
  // TODO: Handle 'response' of type BatchScrapeResponseObj
} catch (err) {
  // TODO: Handle 'err' of type Scraping.ScrapeAndExtractFromUrlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .scrapeAndExtractFromUrls({ body: { urls: ["https://example.com"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchScrapeResponseObj
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[BatchScrapeRequest](src/models/batch-scrape-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.scrapeAndExtractFromUrls(request)`

- **OnSuccess**: <code>[BatchScrapeResponseObj](src/models/batch-scrape-response-obj.ts)</code>
- **OnError**: throws <code>[Scraping.ScrapeAndExtractFromUrlsError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.scrapeAndExtractFromUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchScrapeResponseObj, Scraping.ScrapeAndExtractFromUrlsError&gt;</code>, with `result.value` of type <code>[BatchScrapeResponseObj](src/models/batch-scrape-response-obj.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopInteractiveScrapeBrowserSession(request: Scraping.StopInteractiveScrapeBrowserSessionRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, Scraping.StopInteractiveScrapeBrowserSessionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scraping.stopInteractiveScrapeBrowserSession({
    jobId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Scraping.StopInteractiveScrapeBrowserSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scraping
  .stopInteractiveScrapeBrowserSession({ jobId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The scrape job ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scraping.stopInteractiveScrapeBrowserSession(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[Scraping.StopInteractiveScrapeBrowserSessionError](src/resources/scraping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scraping.stopInteractiveScrapeBrowserSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, Scraping.StopInteractiveScrapeBrowserSessionError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Crawling

> Source: [Crawling](src/resources/crawling.ts)

<details>
<summary><code>cancelCrawl(request: Crawling.CancelCrawlRequest, options?: RequestOptions): ApiPromise&lt;CrawlResponseCancelCrawl, Crawling.CancelCrawlError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crawling.cancelCrawl({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type CrawlResponseCancelCrawl
} catch (err) {
  // TODO: Handle 'err' of type Crawling.CancelCrawlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crawling
  .cancelCrawl({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlResponseCancelCrawl
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the crawl job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crawling.cancelCrawl(request)`

- **OnSuccess**: <code>[CrawlResponseCancelCrawl](src/models/crawl-response-cancel-crawl.ts)</code>
- **OnError**: throws <code>[Crawling.CancelCrawlError](src/resources/crawling.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crawling.cancelCrawl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlResponseCancelCrawl, Crawling.CancelCrawlError&gt;</code>, with `result.value` of type <code>[CrawlResponseCancelCrawl](src/models/crawl-response-cancel-crawl.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>crawlParamsPreview(request: Crawling.CrawlParamsPreviewRequestParams, options?: RequestOptions): ApiPromise&lt;CrawlParamsPreviewResponse, Crawling.CrawlParamsPreviewError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crawling.crawlParamsPreview({
    body: { url: "https://example.com", prompt: "some example string" },
  });
  // TODO: Handle 'response' of type CrawlParamsPreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type Crawling.CrawlParamsPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crawling
  .crawlParamsPreview({ body: { url: "https://example.com", prompt: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlParamsPreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CrawlParamsPreviewRequest](src/models/crawl-params-preview-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crawling.crawlParamsPreview(request)`

- **OnSuccess**: <code>[CrawlParamsPreviewResponse](src/models/crawl-params-preview-response.ts)</code>
- **OnError**: throws <code>[Crawling.CrawlParamsPreviewError](src/resources/crawling.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crawling.crawlParamsPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlParamsPreviewResponse, Crawling.CrawlParamsPreviewError&gt;</code>, with `result.value` of type <code>[CrawlParamsPreviewResponse](src/models/crawl-params-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>crawlUrls(request: Crawling.CrawlUrlsRequest, options?: RequestOptions): ApiPromise&lt;CrawlResponse, Crawling.CrawlUrlsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crawling.crawlUrls({ body: { url: "https://example.com" } });
  // TODO: Handle 'response' of type CrawlResponse
} catch (err) {
  // TODO: Handle 'err' of type Crawling.CrawlUrlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crawling.crawlUrls({ body: { url: "https://example.com" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CrawlRequest](src/models/crawl-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crawling.crawlUrls(request)`

- **OnSuccess**: <code>[CrawlResponse](src/models/crawl-response.ts)</code>
- **OnError**: throws <code>[Crawling.CrawlUrlsError](src/resources/crawling.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crawling.crawlUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlResponse, Crawling.CrawlUrlsError&gt;</code>, with `result.value` of type <code>[CrawlResponse](src/models/crawl-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getActiveCrawls(options?: RequestOptions): ApiPromise&lt;CrawlActiveResponse, Crawling.GetActiveCrawlsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crawling.getActiveCrawls();
  // TODO: Handle 'response' of type CrawlActiveResponse
} catch (err) {
  // TODO: Handle 'err' of type Crawling.GetActiveCrawlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crawling.getActiveCrawls().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlActiveResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crawling.getActiveCrawls()`

- **OnSuccess**: <code>[CrawlActiveResponse](src/models/crawl-active-response.ts)</code>
- **OnError**: throws <code>[Crawling.GetActiveCrawlsError](src/resources/crawling.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crawling.getActiveCrawls().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlActiveResponse, Crawling.GetActiveCrawlsError&gt;</code>, with `result.value` of type <code>[CrawlActiveResponse](src/models/crawl-active-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCrawlErrors(request: Crawling.GetCrawlErrorsRequest, options?: RequestOptions): ApiPromise&lt;CrawlErrorsResponseObj, Crawling.GetCrawlErrorsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crawling.getCrawlErrors({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type CrawlErrorsResponseObj
} catch (err) {
  // TODO: Handle 'err' of type Crawling.GetCrawlErrorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crawling
  .getCrawlErrors({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlErrorsResponseObj
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the crawl job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crawling.getCrawlErrors(request)`

- **OnSuccess**: <code>[CrawlErrorsResponseObj](src/models/crawl-errors-response-obj.ts)</code>
- **OnError**: throws <code>[Crawling.GetCrawlErrorsError](src/resources/crawling.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crawling.getCrawlErrors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlErrorsResponseObj, Crawling.GetCrawlErrorsError&gt;</code>, with `result.value` of type <code>[CrawlErrorsResponseObj](src/models/crawl-errors-response-obj.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCrawlStatus(request: Crawling.GetCrawlStatusRequest, options?: RequestOptions): ApiPromise&lt;CrawlStatusResponseObj, Crawling.GetCrawlStatusError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crawling.getCrawlStatus({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type CrawlStatusResponseObj
} catch (err) {
  // TODO: Handle 'err' of type Crawling.GetCrawlStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crawling
  .getCrawlStatus({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrawlStatusResponseObj
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the crawl job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crawling.getCrawlStatus(request)`

- **OnSuccess**: <code>[CrawlStatusResponseObj](src/models/crawl-status-response-obj.ts)</code>
- **OnError**: throws <code>[Crawling.GetCrawlStatusError](src/resources/crawling.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crawling.getCrawlStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrawlStatusResponseObj, Crawling.GetCrawlStatusError&gt;</code>, with `result.value` of type <code>[CrawlStatusResponseObj](src/models/crawl-status-response-obj.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Mapping

> Source: [Mapping](src/resources/mapping.ts)

<details>
<summary><code>mapUrls(request: Mapping.MapUrlsRequest, options?: RequestOptions): ApiPromise&lt;MapResponse, Mapping.MapUrlsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mapping.mapUrls({ body: { url: "https://example.com" } });
  // TODO: Handle 'response' of type MapResponse
} catch (err) {
  // TODO: Handle 'err' of type Mapping.MapUrlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mapping.mapUrls({ body: { url: "https://example.com" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MapResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[MapRequest](src/models/map-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mapping.mapUrls(request)`

- **OnSuccess**: <code>[MapResponse](src/models/map-response.ts)</code>
- **OnError**: throws <code>[Mapping.MapUrlsError](src/resources/mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mapping.mapUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MapResponse, Mapping.MapUrlsError&gt;</code>, with `result.value` of type <code>[MapResponse](src/models/map-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Extraction

> Source: [Extraction](src/resources/extraction.ts)

<details>
<summary><code>extractData(request: Extraction.ExtractDataRequest, options?: RequestOptions): ApiPromise&lt;ExtractResponse, Extraction.ExtractDataError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.extraction.extractData({ body: { urls: ["https://example.com"] } });
  // TODO: Handle 'response' of type ExtractResponse
} catch (err) {
  // TODO: Handle 'err' of type Extraction.ExtractDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.extraction.extractData({ body: { urls: ["https://example.com"] } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExtractResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ExtractRequest](src/models/extract-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.extraction.extractData(request)`

- **OnSuccess**: <code>[ExtractResponse](src/models/extract-response.ts)</code>
- **OnError**: throws <code>[Extraction.ExtractDataError](src/resources/extraction.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.extraction.extractData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExtractResponse, Extraction.ExtractDataError&gt;</code>, with `result.value` of type <code>[ExtractResponse](src/models/extract-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExtractStatus(request: Extraction.GetExtractStatusRequest, options?: RequestOptions): ApiPromise&lt;ExtractStatusResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.extraction.getExtractStatus({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ExtractStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.extraction
  .getExtractStatus({ id: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExtractStatusResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the extract job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.extraction.getExtractStatus(request)`

- **OnSuccess**: <code>[ExtractStatusResponse](src/models/extract-status-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.extraction.getExtractStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExtractStatusResponse, ApiError&gt;</code>, with `result.value` of type <code>[ExtractStatusResponse](src/models/extract-status-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Agent

> Source: [Agent](src/resources/agent.ts)

<details>
<summary><code>cancelAgent(request: Agent.CancelAgentRequest, options?: RequestOptions): ApiPromise&lt;SuccessResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agent.cancelAgent({ jobId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type SuccessResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agent
  .cancelAgent({ jobId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SuccessResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the agent job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agent.cancelAgent(request)`

- **OnSuccess**: <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.agent.cancelAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SuccessResponse, ApiError&gt;</code>, with `result.value` of type <code>[SuccessResponse](src/models/success-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAgentStatus(request: Agent.GetAgentStatusRequest, options?: RequestOptions): ApiPromise&lt;AgentResponseGetAgentStatus, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agent.getAgentStatus({ jobId: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type AgentResponseGetAgentStatus
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agent
  .getAgentStatus({ jobId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentResponseGetAgentStatus
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the agent job |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agent.getAgentStatus(request)`

- **OnSuccess**: <code>[AgentResponseGetAgentStatus](src/models/agent-response-get-agent-status.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.agent.getAgentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentResponseGetAgentStatus, ApiError&gt;</code>, with `result.value` of type <code>[AgentResponseGetAgentStatus](src/models/agent-response-get-agent-status.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAgent(request: Agent.StartAgentRequest, options?: RequestOptions): ApiPromise&lt;AgentResponse, Agent.StartAgentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agent.startAgent({ body: { prompt: "some example string" } });
  // TODO: Handle 'response' of type AgentResponse
} catch (err) {
  // TODO: Handle 'err' of type Agent.StartAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agent.startAgent({ body: { prompt: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AgentRequest](src/models/agent-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agent.startAgent(request)`

- **OnSuccess**: <code>[AgentResponse](src/models/agent-response.ts)</code>
- **OnError**: throws <code>[Agent.StartAgentError](src/resources/agent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agent.startAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentResponse, Agent.StartAgentError&gt;</code>, with `result.value` of type <code>[AgentResponse](src/models/agent-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Billing

> Source: [Billing](src/resources/billing.ts)

<details>
<summary><code>getCreditUsage(options?: RequestOptions): ApiPromise&lt;TeamCreditUsageResponse, Billing.GetCreditUsageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billing.getCreditUsage();
  // TODO: Handle 'response' of type TeamCreditUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type Billing.GetCreditUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billing.getCreditUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamCreditUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billing.getCreditUsage()`

- **OnSuccess**: <code>[TeamCreditUsageResponse](src/models/team-credit-usage-response.ts)</code>
- **OnError**: throws <code>[Billing.GetCreditUsageError](src/resources/billing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billing.getCreditUsage().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamCreditUsageResponse, Billing.GetCreditUsageError&gt;</code>, with `result.value` of type <code>[TeamCreditUsageResponse](src/models/team-credit-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHistoricalCreditUsage(request?: Billing.GetHistoricalCreditUsageRequest, options?: RequestOptions): ApiPromise&lt;TeamCreditUsageHistoricalResponse, Billing.GetHistoricalCreditUsageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billing.getHistoricalCreditUsage();
  // TODO: Handle 'response' of type TeamCreditUsageHistoricalResponse
} catch (err) {
  // TODO: Handle 'err' of type Billing.GetHistoricalCreditUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billing.getHistoricalCreditUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamCreditUsageHistoricalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>byApiKey?</code> | <code>boolean</code> | Get historical credit usage by API key<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billing.getHistoricalCreditUsage(request)`

- **OnSuccess**: <code>[TeamCreditUsageHistoricalResponse](src/models/team-credit-usage-historical-response.ts)</code>
- **OnError**: throws <code>[Billing.GetHistoricalCreditUsageError](src/resources/billing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billing.getHistoricalCreditUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamCreditUsageHistoricalResponse, Billing.GetHistoricalCreditUsageError&gt;</code>, with `result.value` of type <code>[TeamCreditUsageHistoricalResponse](src/models/team-credit-usage-historical-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHistoricalTokenUsage(request?: Billing.GetHistoricalTokenUsageRequest, options?: RequestOptions): ApiPromise&lt;TeamTokenUsageHistoricalResponse, Billing.GetHistoricalTokenUsageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billing.getHistoricalTokenUsage();
  // TODO: Handle 'response' of type TeamTokenUsageHistoricalResponse
} catch (err) {
  // TODO: Handle 'err' of type Billing.GetHistoricalTokenUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billing.getHistoricalTokenUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamTokenUsageHistoricalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>byApiKey?</code> | <code>boolean</code> | Get historical token usage by API key<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billing.getHistoricalTokenUsage(request)`

- **OnSuccess**: <code>[TeamTokenUsageHistoricalResponse](src/models/team-token-usage-historical-response.ts)</code>
- **OnError**: throws <code>[Billing.GetHistoricalTokenUsageError](src/resources/billing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billing.getHistoricalTokenUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamTokenUsageHistoricalResponse, Billing.GetHistoricalTokenUsageError&gt;</code>, with `result.value` of type <code>[TeamTokenUsageHistoricalResponse](src/models/team-token-usage-historical-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTokenUsage(options?: RequestOptions): ApiPromise&lt;TeamTokenUsageResponse, Billing.GetTokenUsageError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billing.getTokenUsage();
  // TODO: Handle 'response' of type TeamTokenUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type Billing.GetTokenUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billing.getTokenUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamTokenUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billing.getTokenUsage()`

- **OnSuccess**: <code>[TeamTokenUsageResponse](src/models/team-token-usage-response.ts)</code>
- **OnError**: throws <code>[Billing.GetTokenUsageError](src/resources/billing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billing.getTokenUsage().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamTokenUsageResponse, Billing.GetTokenUsageError&gt;</code>, with `result.value` of type <code>[TeamTokenUsageResponse](src/models/team-token-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Miscellaneous

> Source: [Miscellaneous](src/resources/miscellaneous.ts)

<details>
<summary><code>getQueueStatus(options?: RequestOptions): ApiPromise&lt;TeamQueueStatusResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.miscellaneous.getQueueStatus();
  // TODO: Handle 'response' of type TeamQueueStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.miscellaneous.getQueueStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamQueueStatusResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.miscellaneous.getQueueStatus()`

- **OnSuccess**: <code>[TeamQueueStatusResponse](src/models/team-queue-status-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.miscellaneous.getQueueStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamQueueStatusResponse, ApiError&gt;</code>, with `result.value` of type <code>[TeamQueueStatusResponse](src/models/team-queue-status-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>getActivity(request?: Account.GetActivityRequest, options?: RequestOptions): ApiPromise&lt;TeamActivityResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your team's recent API activity from the last 24 hours. Returns metadata about each job including the job ID, which can be used with the corresponding GET endpoint (e.g. GET /crawl/{id}) to retrieve full results. Supports cursor-based pagination and filtering by endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.getActivity();
  // TODO: Handle 'response' of type TeamActivityResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.getActivity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamActivityResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpoint?</code> | <code>[EndpointGetActivity](src/models/endpoint-get-activity.ts)</code> | Filter by endpoint |
| <code>limit?</code> | <code>number</code> | Maximum number of results per page<br>**Default**: 50 |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the cursor value from the previous response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getActivity(request)`

- **OnSuccess**: <code>[TeamActivityResponse](src/models/team-activity-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.account.getActivity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamActivityResponse, ApiError&gt;</code>, with `result.value` of type <code>[TeamActivityResponse](src/models/team-activity-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Search

> Source: [Search](src/resources/search.ts)

<details>
<summary><code>searchAndScrape(request: Search.SearchAndScrapeRequest, options?: RequestOptions): ApiPromise&lt;SearchResponse, Search.SearchAndScrapeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchAndScrape({ body: { query: "some example string" } });
  // TODO: Handle 'response' of type SearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchAndScrapeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.searchAndScrape({ body: { query: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SearchRequest](src/models/search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.searchAndScrape(request)`

- **OnSuccess**: <code>[SearchResponse](src/models/search-response.ts)</code>
- **OnError**: throws <code>[Search.SearchAndScrapeError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.searchAndScrape(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchResponse, Search.SearchAndScrapeError&gt;</code>, with `result.value` of type <code>[SearchResponse](src/models/search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitSearchFeedback(request: Search.SubmitSearchFeedbackRequest, options?: RequestOptions): ApiPromise&lt;FeedbackResponse, Search.SubmitSearchFeedbackError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.submitSearchFeedback({
    jobId: "00000000-0000-0000-0000-000000000000",
    body: { rating: Rating.Good },
  });
  // TODO: Handle 'response' of type FeedbackResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SubmitSearchFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search
  .submitSearchFeedback({ jobId: "00000000-0000-0000-0000-000000000000", body: { rating: Rating.Good } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FeedbackResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | Search job id returned by /search. |
| <code>body</code> | <code>[SearchFeedbackRequest](src/models/search-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.submitSearchFeedback(request)`

- **OnSuccess**: <code>[FeedbackResponse](src/models/feedback-response.ts)</code>
- **OnError**: throws <code>[Search.SubmitSearchFeedbackError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.submitSearchFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FeedbackResponse, Search.SubmitSearchFeedbackError&gt;</code>, with `result.value` of type <code>[FeedbackResponse](src/models/feedback-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Interact

> Source: [Interact](src/resources/interact.ts)

<details>
<summary><code>createBrowserSession(request: Interact.CreateBrowserSessionRequest, options?: RequestOptions): ApiPromise&lt;InteractResponse, Interact.CreateBrowserSessionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.interact.createBrowserSession({ body: {} });
  // TODO: Handle 'response' of type InteractResponse
} catch (err) {
  // TODO: Handle 'err' of type Interact.CreateBrowserSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.interact.createBrowserSession({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InteractResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[InteractRequest](src/models/interact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.interact.createBrowserSession(request)`

- **OnSuccess**: <code>[InteractResponse](src/models/interact-response.ts)</code>
- **OnError**: throws <code>[Interact.CreateBrowserSessionError](src/resources/interact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.interact.createBrowserSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InteractResponse, Interact.CreateBrowserSessionError&gt;</code>, with `result.value` of type <code>[InteractResponse](src/models/interact-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBrowserSession(request: Interact.DeleteBrowserSessionRequest, options?: RequestOptions): ApiPromise&lt;InteractResponseDeleteBrowserSession, Interact.DeleteBrowserSessionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.interact.deleteBrowserSession({ sessionId: "some example string" });
  // TODO: Handle 'response' of type InteractResponseDeleteBrowserSession
} catch (err) {
  // TODO: Handle 'err' of type Interact.DeleteBrowserSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.interact.deleteBrowserSession({ sessionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InteractResponseDeleteBrowserSession
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sessionId</code> | <code>string</code> | The interact session ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.interact.deleteBrowserSession(request)`

- **OnSuccess**: <code>[InteractResponseDeleteBrowserSession](src/models/interact-response-delete-browser-session.ts)</code>
- **OnError**: throws <code>[Interact.DeleteBrowserSessionError](src/resources/interact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.interact.deleteBrowserSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InteractResponseDeleteBrowserSession, Interact.DeleteBrowserSessionError&gt;</code>, with `result.value` of type <code>[InteractResponseDeleteBrowserSession](src/models/interact-response-delete-browser-session.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeBrowserCode(request: Interact.ExecuteBrowserCodeRequest, options?: RequestOptions): ApiPromise&lt;InteractExecuteResponse, Interact.ExecuteBrowserCodeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.interact.executeBrowserCode({
    sessionId: "some example string",
    body: { code: "some example string" },
  });
  // TODO: Handle 'response' of type InteractExecuteResponse
} catch (err) {
  // TODO: Handle 'err' of type Interact.ExecuteBrowserCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.interact
  .executeBrowserCode({ sessionId: "some example string", body: { code: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InteractExecuteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sessionId</code> | <code>string</code> | The interact session ID |
| <code>body</code> | <code>[InteractExecuteRequest](src/models/interact-execute-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.interact.executeBrowserCode(request)`

- **OnSuccess**: <code>[InteractExecuteResponse](src/models/interact-execute-response.ts)</code>
- **OnError**: throws <code>[Interact.ExecuteBrowserCodeError](src/resources/interact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.interact.executeBrowserCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InteractExecuteResponse, Interact.ExecuteBrowserCodeError&gt;</code>, with `result.value` of type <code>[InteractExecuteResponse](src/models/interact-execute-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBrowserSessions(request?: Interact.ListBrowserSessionsRequest, options?: RequestOptions): ApiPromise&lt;InteractResponseListBrowserSessions, Interact.ListBrowserSessionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.interact.listBrowserSessions();
  // TODO: Handle 'response' of type InteractResponseListBrowserSessions
} catch (err) {
  // TODO: Handle 'err' of type Interact.ListBrowserSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.interact.listBrowserSessions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InteractResponseListBrowserSessions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusDestroyed](src/models/status-destroyed.ts)</code> | Filter sessions by status |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.interact.listBrowserSessions(request)`

- **OnSuccess**: <code>[InteractResponseListBrowserSessions](src/models/interact-response-list-browser-sessions.ts)</code>
- **OnError**: throws <code>[Interact.ListBrowserSessionsError](src/resources/interact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.interact.listBrowserSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InteractResponseListBrowserSessions, Interact.ListBrowserSessionsError&gt;</code>, with `result.value` of type <code>[InteractResponseListBrowserSessions](src/models/interact-response-list-browser-sessions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Feedback

> Source: [Feedback](src/resources/feedback.ts)

<details>
<summary><code>submitEndpointFeedback(request: Feedback.SubmitEndpointFeedbackRequest, options?: RequestOptions): ApiPromise&lt;FeedbackResponse, Feedback.SubmitEndpointFeedbackError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feedback.submitEndpointFeedback({
    body: { rating: Rating.Good, endpoint: Endpoint.Search, jobId: "00000000-0000-0000-0000-000000000000" },
  });
  // TODO: Handle 'response' of type FeedbackResponse
} catch (err) {
  // TODO: Handle 'err' of type Feedback.SubmitEndpointFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feedback
  .submitEndpointFeedback({
    body: { rating: Rating.Good, endpoint: Endpoint.Search, jobId: "00000000-0000-0000-0000-000000000000" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FeedbackResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[EndpointFeedbackRequest](src/models/endpoint-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feedback.submitEndpointFeedback(request)`

- **OnSuccess**: <code>[FeedbackResponse](src/models/feedback-response.ts)</code>
- **OnError**: throws <code>[Feedback.SubmitEndpointFeedbackError](src/resources/feedback.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feedback.submitEndpointFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FeedbackResponse, Feedback.SubmitEndpointFeedbackError&gt;</code>, with `result.value` of type <code>[FeedbackResponse](src/models/feedback-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitSearchFeedback(request: Feedback.SubmitSearchFeedbackRequest, options?: RequestOptions): ApiPromise&lt;FeedbackResponse, Feedback.SubmitSearchFeedbackError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feedback.submitSearchFeedback({
    jobId: "00000000-0000-0000-0000-000000000000",
    body: { rating: Rating.Good },
  });
  // TODO: Handle 'response' of type FeedbackResponse
} catch (err) {
  // TODO: Handle 'err' of type Feedback.SubmitSearchFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feedback
  .submitSearchFeedback({ jobId: "00000000-0000-0000-0000-000000000000", body: { rating: Rating.Good } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FeedbackResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | Search job id returned by /search. |
| <code>body</code> | <code>[SearchFeedbackRequest](src/models/search-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feedback.submitSearchFeedback(request)`

- **OnSuccess**: <code>[FeedbackResponse](src/models/feedback-response.ts)</code>
- **OnError**: throws <code>[Feedback.SubmitSearchFeedbackError](src/resources/feedback.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feedback.submitSearchFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FeedbackResponse, Feedback.SubmitSearchFeedbackError&gt;</code>, with `result.value` of type <code>[FeedbackResponse](src/models/feedback-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Support

> Source: [Support](src/resources/support.ts)

<details>
<summary><code>askSupportAgent(request: Support.AskSupportAgentRequest, options?: RequestOptions): ApiPromise&lt;SupportAskResponse, Support.AskSupportAgentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Diagnose Firecrawl job, account, and API usage issues with an AI support agent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.support.askSupportAgent({ body: { question: "some example string" } });
  // TODO: Handle 'response' of type SupportAskResponse
} catch (err) {
  // TODO: Handle 'err' of type Support.AskSupportAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.support
  .askSupportAgent({ body: { question: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SupportAskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SupportAskRequest](src/models/support-ask-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.support.askSupportAgent(request)`

- **OnSuccess**: <code>[SupportAskResponse](src/models/support-ask-response.ts)</code>
- **OnError**: throws <code>[Support.AskSupportAgentError](src/resources/support.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.support.askSupportAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SupportAskResponse, Support.AskSupportAgentError&gt;</code>, with `result.value` of type <code>[SupportAskResponse](src/models/support-ask-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchSupportDocs(request: Support.SearchSupportDocsRequest, options?: RequestOptions): ApiPromise&lt;SupportDocsSearchResponse, Support.SearchSupportDocsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Answer Firecrawl documentation questions using the public docs corpus.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.support.searchSupportDocs({ body: { question: "some example string" } });
  // TODO: Handle 'response' of type SupportDocsSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Support.SearchSupportDocsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.support
  .searchSupportDocs({ body: { question: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SupportDocsSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SupportDocsSearchRequest](src/models/support-docs-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.support.searchSupportDocs(request)`

- **OnSuccess**: <code>[SupportDocsSearchResponse](src/models/support-docs-search-response.ts)</code>
- **OnError**: throws <code>[Support.SearchSupportDocsError](src/resources/support.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.support.searchSupportDocs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SupportDocsSearchResponse, Support.SearchSupportDocsError&gt;</code>, with `result.value` of type <code>[SupportDocsSearchResponse](src/models/support-docs-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResearchApi

> Source: [ResearchApi](src/resources/research-api.ts)

<details>
<summary><code>researchGetPaper(request: ResearchApi.ResearchGetPaperRequest, options?: RequestOptions): ApiPromise&lt;SearchResearchPapersResponse, ResearchApi.ResearchGetPaperError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.researchApi.researchGetPaper({ id: "2014215642691656232" });
  // TODO: Handle 'response' of type SearchResearchPapersResponse
} catch (err) {
  // TODO: Handle 'err' of type ResearchApi.ResearchGetPaperError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.researchApi.researchGetPaper({ id: "2014215642691656232" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchResearchPapersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Paper reference: a canonical paperId or source-specific primaryId. |
| <code>query?</code> | <code>string</code> | When present, returns the top matching full-text passages for this question. Omit it to inspect metadata only. |
| <code>k?</code> | <code>number</code> | Passage count for read mode. Only valid when query is present.<br>**Default**: 4 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.researchApi.researchGetPaper(request)`

- **OnSuccess**: <code>[SearchResearchPapersResponse](src/models/unions/search-research-papers-response.ts)</code>
- **OnError**: throws <code>[ResearchApi.ResearchGetPaperError](src/resources/research-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.researchApi.researchGetPaper(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchResearchPapersResponse, ResearchApi.ResearchGetPaperError&gt;</code>, with `result.value` of type <code>[SearchResearchPapersResponse](src/models/unions/search-research-papers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>researchRelatedPapers(request: ResearchApi.ResearchRelatedPapersRequest, options?: RequestOptions): ApiPromise&lt;ResearchSimilarPapersResponse, ResearchApi.ResearchRelatedPapersError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.researchApi.researchRelatedPapers({
    id: "2014215642691656232",
    intent: "some example string",
  });
  // TODO: Handle 'response' of type ResearchSimilarPapersResponse
} catch (err) {
  // TODO: Handle 'err' of type ResearchApi.ResearchRelatedPapersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.researchApi
  .researchRelatedPapers({ id: "2014215642691656232", intent: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResearchSimilarPapersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Primary seed paper reference. |
| <code>intent</code> | <code>string</code> | Natural-language ranking/filtering intent used for semantic ranking. |
| <code>mode?</code> | <code>[ModeResearchRelatedPapers](src/models/mode-research-related-papers.ts)</code> | Structural expansion mode.<br>**Default**: "similar" |
| <code>k?</code> | <code>number</code> | Maximum number of related papers to return.<br>**Default**: 40 |
| <code>rerank?</code> | <code>boolean</code> | Apply an additional rerank over fused candidates. |
| <code>anchor?</code> | <code>string</code> | Additional seed paper reference. Repeat this parameter for multiple anchors. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.researchApi.researchRelatedPapers(request)`

- **OnSuccess**: <code>[ResearchSimilarPapersResponse](src/models/research-similar-papers-response.ts)</code>
- **OnError**: throws <code>[ResearchApi.ResearchRelatedPapersError](src/resources/research-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.researchApi.researchRelatedPapers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResearchSimilarPapersResponse, ResearchApi.ResearchRelatedPapersError&gt;</code>, with `result.value` of type <code>[ResearchSimilarPapersResponse](src/models/research-similar-papers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>researchSearchPapers(request: ResearchApi.ResearchSearchPapersRequest, options?: RequestOptions): ApiPromise&lt;ResearchSearchPapersResponse, ResearchApi.ResearchSearchPapersError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.researchApi.researchSearchPapers({ query: "some example string" });
  // TODO: Handle 'response' of type ResearchSearchPapersResponse
} catch (err) {
  // TODO: Handle 'err' of type ResearchApi.ResearchSearchPapersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.researchApi.researchSearchPapers({ query: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResearchSearchPapersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>query</code> | <code>string</code> | Natural-language paper search query. |
| <code>k?</code> | <code>number</code> | Maximum number of ranked papers to return.<br>**Default**: 40 |
| <code>authors?</code> | <code>string</code> | Author substring filter. Repeat or pass a comma-separated value; all filters must match. |
| <code>categories?</code> | <code>string</code> | Paper category filter. Repeat or pass a comma-separated value; all filters must match. |
| <code>from?</code> | <code>string</code> (date) | Inclusive lower bound on created/updated date. |
| <code>to?</code> | <code>string</code> (date) | Inclusive upper bound on created/updated date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.researchApi.researchSearchPapers(request)`

- **OnSuccess**: <code>[ResearchSearchPapersResponse](src/models/research-search-papers-response.ts)</code>
- **OnError**: throws <code>[ResearchApi.ResearchSearchPapersError](src/resources/research-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.researchApi.researchSearchPapers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResearchSearchPapersResponse, ResearchApi.ResearchSearchPapersError&gt;</code>, with `result.value` of type <code>[ResearchSearchPapersResponse](src/models/research-search-papers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Developer

> Source: [Developer](src/resources/developer.ts)

<details>
<summary><code>developerSearch(request: Developer.DeveloperSearchRequest, options?: RequestOptions): ApiPromise&lt;DeveloperSearchResponse, Developer.DeveloperSearchError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.developer.developerSearch({
    query: "some example string",
    language: "Rust",
    topic: "async",
    license: "MIT",
  });
  // TODO: Handle 'response' of type DeveloperSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Developer.DeveloperSearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.developer
  .developerSearch({ query: "some example string", language: "Rust", topic: "async", license: "MIT" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeveloperSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>query</code> | <code>string</code> | Natural-language question or search phrase. |
| <code>k?</code> | <code>number</code> | Number of ranked results to return.<br>**Default**: 10 |
| <code>types?</code> | <code>[TypesDoc](src/models/types-doc.ts)[]</code> | Result kinds to search. Defaults to all four. Accepts a repeated parameter (`types=issue&types=pull_request`) or one comma-separated value (`types=issue,pull_request`). |
| <code>repos?</code> | <code>string[]</code> | Repository slugs to scope the repository half of the index to, such as `firecrawl/firecrawl`. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected, so matching results come back from either. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`. |
| <code>sources?</code> | <code>string[]</code> | Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time, so confirm an id resolves by sending it and reading the `sources` array on the response. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`. |
| <code>skills?</code> | <code>[Skills](src/models/skills.ts)</code> | Set to `only` to limit the search to indexed agent-skill files. |
| <code>passages?</code> | <code>number</code> | Matched passages to return per result.<br>**Default**: 1 |
| <code>language?</code> | <code>string</code> | Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search). |
| <code>topic?</code> | <code>string</code> | Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. |
| <code>license?</code> | <code>string</code> | Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. |
| <code>minStars?</code> | <code>number</code> | Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. |
| <code>maxStars?</code> | <code>number</code> | Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. |
| <code>archived?</code> | <code>boolean</code> | Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. |
| <code>fork?</code> | <code>boolean</code> | Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.developer.developerSearch(request)`

- **OnSuccess**: <code>[DeveloperSearchResponse](src/models/developer-search-response.ts)</code>
- **OnError**: throws <code>[Developer.DeveloperSearchError](src/resources/developer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.developer.developerSearch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeveloperSearchResponse, Developer.DeveloperSearchError&gt;</code>, with `result.value` of type <code>[DeveloperSearchResponse](src/models/developer-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>developerSearchPost(request: Developer.DeveloperSearchPostRequest, options?: RequestOptions): ApiPromise&lt;DeveloperSearchResponse, Developer.DeveloperSearchPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.developer.developerSearchPost({
    body: { query: "how do I configure retries", k: 10, types: [TypesDoc.Issue, TypesDoc.PullRequest] },
  });
  // TODO: Handle 'response' of type DeveloperSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Developer.DeveloperSearchPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.developer
  .developerSearchPost({
    body: { query: "how do I configure retries", k: 10, types: [TypesDoc.Issue, TypesDoc.PullRequest] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeveloperSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SearchDeveloperRequest](src/models/search-developer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.developer.developerSearchPost(request)`

- **OnSuccess**: <code>[DeveloperSearchResponse](src/models/developer-search-response.ts)</code>
- **OnError**: throws <code>[Developer.DeveloperSearchPostError](src/resources/developer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.developer.developerSearchPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeveloperSearchResponse, Developer.DeveloperSearchPostError&gt;</code>, with `result.value` of type <code>[DeveloperSearchResponse](src/models/developer-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ThreatProtection

> Source: [ThreatProtection](src/resources/threat-protection.ts)

<details>
<summary><code>getThreatProtection(options?: RequestOptions): ApiPromise&lt;TeamThreatProtectionResponse, ThreatProtection.GetThreatProtectionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatProtection.getThreatProtection();
  // TODO: Handle 'response' of type TeamThreatProtectionResponse
} catch (err) {
  // TODO: Handle 'err' of type ThreatProtection.GetThreatProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatProtection.getThreatProtection().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamThreatProtectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatProtection.getThreatProtection()`

- **OnSuccess**: <code>[TeamThreatProtectionResponse](src/models/team-threat-protection-response.ts)</code>
- **OnError**: throws <code>[ThreatProtection.GetThreatProtectionError](src/resources/threat-protection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatProtection.getThreatProtection().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamThreatProtectionResponse, ThreatProtection.GetThreatProtectionError&gt;</code>, with `result.value` of type <code>[TeamThreatProtectionResponse](src/models/team-threat-protection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThreatProtection(request: ThreatProtection.UpdateThreatProtectionRequest, options?: RequestOptions): ApiPromise&lt;TeamThreatProtectionResponse, ThreatProtection.UpdateThreatProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Full-document update. Unspecified fields reset to defaults. Enterprise feature, team admins only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatProtection.updateThreatProtection({ body: { mode: ModeOff.Off } });
  // TODO: Handle 'response' of type TeamThreatProtectionResponse
} catch (err) {
  // TODO: Handle 'err' of type ThreatProtection.UpdateThreatProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatProtection
  .updateThreatProtection({ body: { mode: ModeOff.Off } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamThreatProtectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[TeamThreatProtectionRequest](src/models/team-threat-protection-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatProtection.updateThreatProtection(request)`

- **OnSuccess**: <code>[TeamThreatProtectionResponse](src/models/team-threat-protection-response.ts)</code>
- **OnError**: throws <code>[ThreatProtection.UpdateThreatProtectionError](src/resources/threat-protection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatProtection.updateThreatProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamThreatProtectionResponse, ThreatProtection.UpdateThreatProtectionError&gt;</code>, with `result.value` of type <code>[TeamThreatProtectionResponse](src/models/team-threat-protection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[FirecrawlApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

