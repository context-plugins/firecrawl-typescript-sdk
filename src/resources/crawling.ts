import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { crawlActiveResponseSchema, type CrawlActiveResponse } from "../models/crawl-active-response.js";
import { crawlActive402Error1Schema, type CrawlActive402Error1 } from "../models/crawl-active402-error1.js";
import { crawlActive429Error1Schema, type CrawlActive429Error1 } from "../models/crawl-active429-error1.js";
import { crawlActive500Error1Schema, type CrawlActive500Error1 } from "../models/crawl-active500-error1.js";
import {
  crawlErrorsResponseObjSchema,
  type CrawlErrorsResponseObj,
} from "../models/crawl-errors-response-obj.js";
import { crawlErrors402Error1Schema, type CrawlErrors402Error1 } from "../models/crawl-errors402-error1.js";
import { crawlErrors429Error1Schema, type CrawlErrors429Error1 } from "../models/crawl-errors429-error1.js";
import { crawlErrors500Error1Schema, type CrawlErrors500Error1 } from "../models/crawl-errors500-error1.js";
import {
  crawlParamsPreviewRequestSchema,
  type CrawlParamsPreviewRequest,
} from "../models/crawl-params-preview-request.js";
import {
  crawlParamsPreviewResponseSchema,
  type CrawlParamsPreviewResponse,
} from "../models/crawl-params-preview-response.js";
import {
  crawlParamsPreview400Error1Schema,
  type CrawlParamsPreview400Error1,
} from "../models/crawl-params-preview400-error1.js";
import {
  crawlParamsPreview401Error1Schema,
  type CrawlParamsPreview401Error1,
} from "../models/crawl-params-preview401-error1.js";
import {
  crawlParamsPreview500Error1Schema,
  type CrawlParamsPreview500Error1,
} from "../models/crawl-params-preview500-error1.js";
import { crawlRequestSchema, type CrawlRequest } from "../models/crawl-request.js";
import { crawlResponseSchema, type CrawlResponse } from "../models/crawl-response.js";
import { crawlResponse1Schema, type CrawlResponse1 } from "../models/crawl-response1.js";
import {
  crawlStatusResponseObjSchema,
  type CrawlStatusResponseObj,
} from "../models/crawl-status-response-obj.js";
import { crawl402Error1Schema, type Crawl402Error1 } from "../models/crawl402-error1.js";
import { crawl404Error1Schema, type Crawl404Error1 } from "../models/crawl404-error1.js";
import { crawl429Error1Schema, type Crawl429Error1 } from "../models/crawl429-error1.js";
import { crawl500Error1Schema, type Crawl500Error1 } from "../models/crawl500-error1.js";
import type { Servers } from "../servers.js";

export class Crawling {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel a crawl job
   *
   * @returns Successful cancellation
   *
   * @throws {@link Crawling.CancelCrawlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelCrawl(
    request: Crawling.CancelCrawlRequest,
    options?: RequestOptions,
  ): ApiPromise<CrawlResponse1, Crawling.CancelCrawlError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/crawl/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crawlResponse1Schema },
        errorFactory: Crawling.CancelCrawlError,
      },
      options,
    );
  }

  /**
   * Preview crawl parameters generated from natural language prompt
   *
   * @returns Successful response with generated crawl parameters
   *
   * @throws {@link Crawling.CrawlParamsPreviewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  crawlParamsPreview(
    request: Crawling.CrawlParamsPreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CrawlParamsPreviewResponse, Crawling.CrawlParamsPreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/crawl/params-preview"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: crawlParamsPreviewRequestSchema },
      },
      {
        success: { kind: "json", schema: crawlParamsPreviewResponseSchema },
        errorFactory: Crawling.CrawlParamsPreviewError,
      },
      options,
    );
  }

  /**
   * Crawl multiple URLs based on options
   *
   * @returns Successful response
   *
   * @throws {@link Crawling.CrawlUrlsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  crawlUrls(
    request: Crawling.CrawlUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<CrawlResponse, Crawling.CrawlUrlsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/crawl"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: crawlRequestSchema },
      },
      {
        success: { kind: "json", schema: crawlResponseSchema },
        errorFactory: Crawling.CrawlUrlsError,
      },
      options,
    );
  }

  /**
   * Get all active crawls for the authenticated team
   *
   * @returns Successful response
   *
   * @throws {@link Crawling.GetActiveCrawlsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getActiveCrawls(options?: RequestOptions): ApiPromise<CrawlActiveResponse, Crawling.GetActiveCrawlsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/crawl/active"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crawlActiveResponseSchema },
        errorFactory: Crawling.GetActiveCrawlsError,
      },
      options,
    );
  }

  /**
   * Get the errors of a crawl job
   *
   * @returns Successful response
   *
   * @throws {@link Crawling.GetCrawlErrorsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrawlErrors(
    request: Crawling.GetCrawlErrorsRequest,
    options?: RequestOptions,
  ): ApiPromise<CrawlErrorsResponseObj, Crawling.GetCrawlErrorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/crawl/{id}/errors"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crawlErrorsResponseObjSchema },
        errorFactory: Crawling.GetCrawlErrorsError,
      },
      options,
    );
  }

  /**
   * Get the status of a crawl job
   *
   * @returns Successful response
   *
   * @throws {@link Crawling.GetCrawlStatusError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrawlStatus(
    request: Crawling.GetCrawlStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<CrawlStatusResponseObj, Crawling.GetCrawlStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/crawl/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crawlStatusResponseObjSchema },
        errorFactory: Crawling.GetCrawlStatusError,
      },
      options,
    );
  }
}

export namespace Crawling {
  export type CancelCrawlRequest = {
    /** The ID of the crawl job */
    id: string;
  };

  export class CancelCrawlError extends ApiError {
    declare readonly payload: ErrorPayload<
      Declared<"crawl404Error1", Crawl404Error1> | Declared<"crawl500Error1", Crawl500Error1>
    >;

    static readonly errors: ErrorDecoders<CancelCrawlError> = [
      { on: 404, kind: "crawl404Error1", decode: { kind: "json", schema: crawl404Error1Schema } },
      { on: 500, kind: "crawl500Error1", decode: { kind: "json", schema: crawl500Error1Schema } },
    ];
  }

  export type CrawlParamsPreviewRequestParams = {
    body: CrawlParamsPreviewRequest;
  };

  export class CrawlParamsPreviewError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"crawlParamsPreview400Error1", CrawlParamsPreview400Error1>
      | Declared<"crawlParamsPreview401Error1", CrawlParamsPreview401Error1>
      | Declared<"crawlParamsPreview500Error1", CrawlParamsPreview500Error1>
    >;

    static readonly errors: ErrorDecoders<CrawlParamsPreviewError> = [
      {
        on: 400,
        kind: "crawlParamsPreview400Error1",
        decode: { kind: "json", schema: crawlParamsPreview400Error1Schema },
      },
      {
        on: 401,
        kind: "crawlParamsPreview401Error1",
        decode: { kind: "json", schema: crawlParamsPreview401Error1Schema },
      },
      {
        on: 500,
        kind: "crawlParamsPreview500Error1",
        decode: { kind: "json", schema: crawlParamsPreview500Error1Schema },
      },
    ];
  }

  export type CrawlUrlsRequest = {
    body: CrawlRequest;
  };

  export class CrawlUrlsError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"crawl402Error1", Crawl402Error1>
      | Declared<"crawl429Error1", Crawl429Error1>
      | Declared<"crawl500Error1", Crawl500Error1>
    >;

    static readonly errors: ErrorDecoders<CrawlUrlsError> = [
      { on: 402, kind: "crawl402Error1", decode: { kind: "json", schema: crawl402Error1Schema } },
      { on: 429, kind: "crawl429Error1", decode: { kind: "json", schema: crawl429Error1Schema } },
      { on: 500, kind: "crawl500Error1", decode: { kind: "json", schema: crawl500Error1Schema } },
    ];
  }

  export class GetActiveCrawlsError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"crawlActive402Error1", CrawlActive402Error1>
      | Declared<"crawlActive429Error1", CrawlActive429Error1>
      | Declared<"crawlActive500Error1", CrawlActive500Error1>
    >;

    static readonly errors: ErrorDecoders<GetActiveCrawlsError> = [
      { on: 402, kind: "crawlActive402Error1", decode: { kind: "json", schema: crawlActive402Error1Schema } },
      { on: 429, kind: "crawlActive429Error1", decode: { kind: "json", schema: crawlActive429Error1Schema } },
      { on: 500, kind: "crawlActive500Error1", decode: { kind: "json", schema: crawlActive500Error1Schema } },
    ];
  }

  export type GetCrawlErrorsRequest = {
    /** The ID of the crawl job */
    id: string;
  };

  export class GetCrawlErrorsError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"crawlErrors402Error1", CrawlErrors402Error1>
      | Declared<"crawlErrors429Error1", CrawlErrors429Error1>
      | Declared<"crawlErrors500Error1", CrawlErrors500Error1>
    >;

    static readonly errors: ErrorDecoders<GetCrawlErrorsError> = [
      { on: 402, kind: "crawlErrors402Error1", decode: { kind: "json", schema: crawlErrors402Error1Schema } },
      { on: 429, kind: "crawlErrors429Error1", decode: { kind: "json", schema: crawlErrors429Error1Schema } },
      { on: 500, kind: "crawlErrors500Error1", decode: { kind: "json", schema: crawlErrors500Error1Schema } },
    ];
  }

  export type GetCrawlStatusRequest = {
    /** The ID of the crawl job */
    id: string;
  };

  export class GetCrawlStatusError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"crawl402Error1", Crawl402Error1>
      | Declared<"crawl429Error1", Crawl429Error1>
      | Declared<"crawl500Error1", Crawl500Error1>
    >;

    static readonly errors: ErrorDecoders<GetCrawlStatusError> = [
      { on: 402, kind: "crawl402Error1", decode: { kind: "json", schema: crawl402Error1Schema } },
      { on: 429, kind: "crawl429Error1", decode: { kind: "json", schema: crawl429Error1Schema } },
      { on: 500, kind: "crawl500Error1", decode: { kind: "json", schema: crawl500Error1Schema } },
    ];
  }
}
