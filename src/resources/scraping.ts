import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import {
  batchScrapeErrors402Error1Schema,
  type BatchScrapeErrors402Error1,
} from "../models/batch-scrape-errors402-error1.js";
import {
  batchScrapeErrors429Error1Schema,
  type BatchScrapeErrors429Error1,
} from "../models/batch-scrape-errors429-error1.js";
import {
  batchScrapeErrors500Error1Schema,
  type BatchScrapeErrors500Error1,
} from "../models/batch-scrape-errors500-error1.js";
import { batchScrapeRequestSchema, type BatchScrapeRequest } from "../models/batch-scrape-request.js";
import {
  batchScrapeResponseObjSchema,
  type BatchScrapeResponseObj,
} from "../models/batch-scrape-response-obj.js";
import { batchScrapeResponseSchema, type BatchScrapeResponse } from "../models/batch-scrape-response.js";
import {
  batchScrapeStatusResponseObjSchema,
  type BatchScrapeStatusResponseObj,
} from "../models/batch-scrape-status-response-obj.js";
import { batchScrape402Error1Schema, type BatchScrape402Error1 } from "../models/batch-scrape402-error1.js";
import { batchScrape404Error1Schema, type BatchScrape404Error1 } from "../models/batch-scrape404-error1.js";
import { batchScrape429Error1Schema, type BatchScrape429Error1 } from "../models/batch-scrape429-error1.js";
import { batchScrape500Error1Schema, type BatchScrape500Error1 } from "../models/batch-scrape500-error1.js";
import {
  crawlErrorsResponseObjSchema,
  type CrawlErrorsResponseObj,
} from "../models/crawl-errors-response-obj.js";
import { parse400Error1Schema, type Parse400Error1 } from "../models/parse400-error1.js";
import { parse402Error1Schema, type Parse402Error1 } from "../models/parse402-error1.js";
import { parse429Error1Schema, type Parse429Error1 } from "../models/parse429-error1.js";
import { parse500Error1Schema, type Parse500Error1 } from "../models/parse500-error1.js";
import {
  scrapeInteractRequestSchema,
  type ScrapeInteractRequest,
} from "../models/scrape-interact-request.js";
import {
  scrapeInteractResponseSchema,
  type ScrapeInteractResponse,
} from "../models/scrape-interact-response.js";
import {
  scrapeInteract400Error1Schema,
  type ScrapeInteract400Error1,
} from "../models/scrape-interact400-error1.js";
import {
  scrapeInteract402Error1Schema,
  type ScrapeInteract402Error1,
} from "../models/scrape-interact402-error1.js";
import {
  scrapeInteract403Error1Schema,
  type ScrapeInteract403Error1,
} from "../models/scrape-interact403-error1.js";
import {
  scrapeInteract404Error1Schema,
  type ScrapeInteract404Error1,
} from "../models/scrape-interact404-error1.js";
import {
  scrapeInteract409Error1Schema,
  type ScrapeInteract409Error1,
} from "../models/scrape-interact409-error1.js";
import {
  scrapeInteract410Error1Schema,
  type ScrapeInteract410Error1,
} from "../models/scrape-interact410-error1.js";
import {
  scrapeInteract429Error1Schema,
  type ScrapeInteract429Error1,
} from "../models/scrape-interact429-error1.js";
import {
  scrapeInteract502Error1Schema,
  type ScrapeInteract502Error1,
} from "../models/scrape-interact502-error1.js";
import { scrapeRequestSchema, type ScrapeRequest } from "../models/scrape-request.js";
import { scrapeResponseSchema, type ScrapeResponse } from "../models/scrape-response.js";
import { scrape402Error1Schema, type Scrape402Error1 } from "../models/scrape402-error1.js";
import { scrape402Error21Schema, type Scrape402Error21 } from "../models/scrape402-error21.js";
import { scrape429Error1Schema, type Scrape429Error1 } from "../models/scrape429-error1.js";
import { scrape429Error21Schema, type Scrape429Error21 } from "../models/scrape429-error21.js";
import { scrape500Error1Schema, type Scrape500Error1 } from "../models/scrape500-error1.js";
import { scrape500Error21Schema, type Scrape500Error21 } from "../models/scrape500-error21.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import type { Servers } from "../servers.js";

export class Scraping {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  cancelBatchScrape(
    request: Scraping.CancelBatchScrapeRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchScrapeResponse, Scraping.CancelBatchScrapeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        url: this.#servers.default("/batch/scrape/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchScrapeResponseSchema },
        errorFactory: Scraping.CancelBatchScrapeError,
      },
      options,
    );
  }

  getBatchScrapeErrors(
    request: Scraping.GetBatchScrapeErrorsRequest,
    options?: RequestOptions,
  ): ApiPromise<CrawlErrorsResponseObj, Scraping.GetBatchScrapeErrorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/batch/scrape/{id}/errors"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crawlErrorsResponseObjSchema },
        errorFactory: Scraping.GetBatchScrapeErrorsError,
      },
      options,
    );
  }

  getBatchScrapeStatus(
    request: Scraping.GetBatchScrapeStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchScrapeStatusResponseObj, Scraping.GetBatchScrapeStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/batch/scrape/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchScrapeStatusResponseObjSchema },
        errorFactory: Scraping.GetBatchScrapeStatusError,
      },
      options,
    );
  }

  getScrapeStatus(
    request: Scraping.GetScrapeStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeResponse, Scraping.GetScrapeStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/scrape/{jobId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scrapeResponseSchema },
        errorFactory: Scraping.GetScrapeStatusError,
      },
      options,
    );
  }

  interactWithScrapeBrowserSession(
    request: Scraping.InteractWithScrapeBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeInteractResponse, Scraping.InteractWithScrapeBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/scrape/{jobId}/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scrapeInteractRequestSchema },
      },
      {
        success: { kind: "json", schema: scrapeInteractResponseSchema },
        errorFactory: Scraping.InteractWithScrapeBrowserSessionError,
      },
      options,
    );
  }

  parseFile(options?: RequestOptions): ApiPromise<ScrapeResponse, Scraping.ParseFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/parse"),
        auth: this.#auth.bearerAuth,
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scrapeResponseSchema },
        errorFactory: Scraping.ParseFileError,
      },
      options,
    );
  }

  scrapeAndExtractFromUrl(
    request: Scraping.ScrapeAndExtractFromUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeResponse, Scraping.ScrapeAndExtractFromUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/scrape"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: scrapeRequestSchema },
      },
      {
        success: { kind: "json", schema: scrapeResponseSchema },
        errorFactory: Scraping.ScrapeAndExtractFromUrlError,
      },
      options,
    );
  }

  scrapeAndExtractFromUrls(
    request: Scraping.ScrapeAndExtractFromUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchScrapeResponseObj, Scraping.ScrapeAndExtractFromUrlsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/batch/scrape"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: batchScrapeRequestSchema },
      },
      {
        success: { kind: "json", schema: batchScrapeResponseObjSchema },
        errorFactory: Scraping.ScrapeAndExtractFromUrlsError,
      },
      options,
    );
  }

  stopInteractiveScrapeBrowserSession(
    request: Scraping.StopInteractiveScrapeBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Scraping.StopInteractiveScrapeBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        url: this.#servers.default("/scrape/{jobId}/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Scraping.StopInteractiveScrapeBrowserSessionError,
      },
      options,
    );
  }
}

export namespace Scraping {
  export type CancelBatchScrapeRequest = {
    id: string;
  };

  export class CancelBatchScrapeError extends ResponseError<
    | Declared<"batchScrape404Error1", BatchScrape404Error1>
    | Declared<"batchScrape500Error1", BatchScrape500Error1>
  > {
    static readonly errors: ErrorDecoders<CancelBatchScrapeError> = [
      { on: 404, kind: "batchScrape404Error1", decode: { kind: "json", schema: batchScrape404Error1Schema } },
      { on: 500, kind: "batchScrape500Error1", decode: { kind: "json", schema: batchScrape500Error1Schema } },
    ];
  }

  export type GetBatchScrapeErrorsRequest = {
    id: string;
  };

  export class GetBatchScrapeErrorsError extends ResponseError<
    | Declared<"batchScrapeErrors402Error1", BatchScrapeErrors402Error1>
    | Declared<"batchScrapeErrors429Error1", BatchScrapeErrors429Error1>
    | Declared<"batchScrapeErrors500Error1", BatchScrapeErrors500Error1>
  > {
    static readonly errors: ErrorDecoders<GetBatchScrapeErrorsError> = [
      {
        on: 402,
        kind: "batchScrapeErrors402Error1",
        decode: { kind: "json", schema: batchScrapeErrors402Error1Schema },
      },
      {
        on: 429,
        kind: "batchScrapeErrors429Error1",
        decode: { kind: "json", schema: batchScrapeErrors429Error1Schema },
      },
      {
        on: 500,
        kind: "batchScrapeErrors500Error1",
        decode: { kind: "json", schema: batchScrapeErrors500Error1Schema },
      },
    ];
  }

  export type GetBatchScrapeStatusRequest = {
    id: string;
  };

  export class GetBatchScrapeStatusError extends ResponseError<
    | Declared<"batchScrape402Error1", BatchScrape402Error1>
    | Declared<"batchScrape429Error1", BatchScrape429Error1>
    | Declared<"batchScrape500Error1", BatchScrape500Error1>
  > {
    static readonly errors: ErrorDecoders<GetBatchScrapeStatusError> = [
      { on: 402, kind: "batchScrape402Error1", decode: { kind: "json", schema: batchScrape402Error1Schema } },
      { on: 429, kind: "batchScrape429Error1", decode: { kind: "json", schema: batchScrape429Error1Schema } },
      { on: 500, kind: "batchScrape500Error1", decode: { kind: "json", schema: batchScrape500Error1Schema } },
    ];
  }

  export type GetScrapeStatusRequest = {
    jobId: string;
  };

  export class GetScrapeStatusError extends ResponseError<
    | Declared<"scrape402Error21", Scrape402Error21>
    | Declared<"scrape429Error21", Scrape429Error21>
    | Declared<"scrape500Error21", Scrape500Error21>
  > {
    static readonly errors: ErrorDecoders<GetScrapeStatusError> = [
      { on: 402, kind: "scrape402Error21", decode: { kind: "json", schema: scrape402Error21Schema } },
      { on: 429, kind: "scrape429Error21", decode: { kind: "json", schema: scrape429Error21Schema } },
      { on: 500, kind: "scrape500Error21", decode: { kind: "json", schema: scrape500Error21Schema } },
    ];
  }

  export type InteractWithScrapeBrowserSessionRequest = {
    jobId: string;
    body: ScrapeInteractRequest;
  };

  export class InteractWithScrapeBrowserSessionError extends ResponseError<
    | Declared<"scrapeInteract400Error1", ScrapeInteract400Error1>
    | Declared<"scrapeInteract402Error1", ScrapeInteract402Error1>
    | Declared<"scrapeInteract403Error1", ScrapeInteract403Error1>
    | Declared<"scrapeInteract404Error1", ScrapeInteract404Error1>
    | Declared<"scrapeInteract409Error1", ScrapeInteract409Error1>
    | Declared<"scrapeInteract410Error1", ScrapeInteract410Error1>
    | Declared<"scrapeInteract429Error1", ScrapeInteract429Error1>
    | Declared<"scrapeInteract502Error1", ScrapeInteract502Error1>
  > {
    static readonly errors: ErrorDecoders<InteractWithScrapeBrowserSessionError> = [
      {
        on: 400,
        kind: "scrapeInteract400Error1",
        decode: { kind: "json", schema: scrapeInteract400Error1Schema },
      },
      {
        on: 402,
        kind: "scrapeInteract402Error1",
        decode: { kind: "json", schema: scrapeInteract402Error1Schema },
      },
      {
        on: 403,
        kind: "scrapeInteract403Error1",
        decode: { kind: "json", schema: scrapeInteract403Error1Schema },
      },
      {
        on: 404,
        kind: "scrapeInteract404Error1",
        decode: { kind: "json", schema: scrapeInteract404Error1Schema },
      },
      {
        on: 409,
        kind: "scrapeInteract409Error1",
        decode: { kind: "json", schema: scrapeInteract409Error1Schema },
      },
      {
        on: 410,
        kind: "scrapeInteract410Error1",
        decode: { kind: "json", schema: scrapeInteract410Error1Schema },
      },
      {
        on: 429,
        kind: "scrapeInteract429Error1",
        decode: { kind: "json", schema: scrapeInteract429Error1Schema },
      },
      {
        on: 502,
        kind: "scrapeInteract502Error1",
        decode: { kind: "json", schema: scrapeInteract502Error1Schema },
      },
    ];
  }

  export class ParseFileError extends ResponseError<
    | Declared<"parse400Error1", Parse400Error1>
    | Declared<"parse402Error1", Parse402Error1>
    | Declared<"parse429Error1", Parse429Error1>
    | Declared<"parse500Error1", Parse500Error1>
  > {
    static readonly errors: ErrorDecoders<ParseFileError> = [
      { on: 400, kind: "parse400Error1", decode: { kind: "json", schema: parse400Error1Schema } },
      { on: 402, kind: "parse402Error1", decode: { kind: "json", schema: parse402Error1Schema } },
      { on: 429, kind: "parse429Error1", decode: { kind: "json", schema: parse429Error1Schema } },
      { on: 500, kind: "parse500Error1", decode: { kind: "json", schema: parse500Error1Schema } },
    ];
  }

  export type ScrapeAndExtractFromUrlRequest = {
    body: ScrapeRequest;
  };

  export class ScrapeAndExtractFromUrlError extends ResponseError<
    | Declared<"scrape402Error1", Scrape402Error1>
    | Declared<"scrape429Error1", Scrape429Error1>
    | Declared<"scrape500Error1", Scrape500Error1>
  > {
    static readonly errors: ErrorDecoders<ScrapeAndExtractFromUrlError> = [
      { on: 402, kind: "scrape402Error1", decode: { kind: "json", schema: scrape402Error1Schema } },
      { on: 429, kind: "scrape429Error1", decode: { kind: "json", schema: scrape429Error1Schema } },
      { on: 500, kind: "scrape500Error1", decode: { kind: "json", schema: scrape500Error1Schema } },
    ];
  }

  export type ScrapeAndExtractFromUrlsRequest = {
    body: BatchScrapeRequest;
  };

  export class ScrapeAndExtractFromUrlsError extends ResponseError<
    | Declared<"batchScrape402Error1", BatchScrape402Error1>
    | Declared<"batchScrape429Error1", BatchScrape429Error1>
    | Declared<"batchScrape500Error1", BatchScrape500Error1>
  > {
    static readonly errors: ErrorDecoders<ScrapeAndExtractFromUrlsError> = [
      { on: 402, kind: "batchScrape402Error1", decode: { kind: "json", schema: batchScrape402Error1Schema } },
      { on: 429, kind: "batchScrape429Error1", decode: { kind: "json", schema: batchScrape429Error1Schema } },
      { on: 500, kind: "batchScrape500Error1", decode: { kind: "json", schema: batchScrape500Error1Schema } },
    ];
  }

  export type StopInteractiveScrapeBrowserSessionRequest = {
    jobId: string;
  };

  export class StopInteractiveScrapeBrowserSessionError extends ResponseError<
    | Declared<"scrapeInteract403Error1", ScrapeInteract403Error1>
    | Declared<"scrapeInteract404Error1", ScrapeInteract404Error1>
  > {
    static readonly errors: ErrorDecoders<StopInteractiveScrapeBrowserSessionError> = [
      {
        on: 403,
        kind: "scrapeInteract403Error1",
        decode: { kind: "json", schema: scrapeInteract403Error1Schema },
      },
      {
        on: 404,
        kind: "scrapeInteract404Error1",
        decode: { kind: "json", schema: scrapeInteract404Error1Schema },
      },
    ];
  }
}
