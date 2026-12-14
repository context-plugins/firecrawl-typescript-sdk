import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  crawlActiveResponseInternalSchema,
  type CrawlActiveResponse,
} from "../models/crawl-active-response.js";
import {
  crawlActive402ErrorGetActiveCrawlsSchema,
  type CrawlActive402ErrorGetActiveCrawls,
} from "../models/crawl-active402-error-get-active-crawls.js";
import {
  crawlActive429ErrorGetActiveCrawlsSchema,
  type CrawlActive429ErrorGetActiveCrawls,
} from "../models/crawl-active429-error-get-active-crawls.js";
import {
  crawlActive500ErrorGetActiveCrawlsSchema,
  type CrawlActive500ErrorGetActiveCrawls,
} from "../models/crawl-active500-error-get-active-crawls.js";
import {
  crawlErrorsResponseObjSchema,
  type CrawlErrorsResponseObj,
} from "../models/crawl-errors-response-obj.js";
import {
  crawlErrors402ErrorGetCrawlErrorsSchema,
  type CrawlErrors402ErrorGetCrawlErrors,
} from "../models/crawl-errors402-error-get-crawl-errors.js";
import {
  crawlErrors429ErrorGetCrawlErrorsSchema,
  type CrawlErrors429ErrorGetCrawlErrors,
} from "../models/crawl-errors429-error-get-crawl-errors.js";
import {
  crawlErrors500ErrorGetCrawlErrorsSchema,
  type CrawlErrors500ErrorGetCrawlErrors,
} from "../models/crawl-errors500-error-get-crawl-errors.js";
import {
  crawlParamsPreviewRequestInternalSchema,
  type CrawlParamsPreviewRequest,
} from "../models/crawl-params-preview-request.js";
import {
  crawlParamsPreviewResponseInternalSchema,
  type CrawlParamsPreviewResponse,
} from "../models/crawl-params-preview-response.js";
import {
  crawlParamsPreview400ErrorCrawlParamsPreviewSchema,
  type CrawlParamsPreview400ErrorCrawlParamsPreview,
} from "../models/crawl-params-preview400-error-crawl-params-preview.js";
import {
  crawlParamsPreview401ErrorCrawlParamsPreviewSchema,
  type CrawlParamsPreview401ErrorCrawlParamsPreview,
} from "../models/crawl-params-preview401-error-crawl-params-preview.js";
import {
  crawlParamsPreview500ErrorCrawlParamsPreviewSchema,
  type CrawlParamsPreview500ErrorCrawlParamsPreview,
} from "../models/crawl-params-preview500-error-crawl-params-preview.js";
import { crawlRequestInternalSchema, type CrawlRequest } from "../models/crawl-request.js";
import {
  crawlResponseCancelCrawlSchema,
  type CrawlResponseCancelCrawl,
} from "../models/crawl-response-cancel-crawl.js";
import { crawlResponseInternalSchema, type CrawlResponse } from "../models/crawl-response.js";
import {
  crawlStatusResponseObjInternalSchema,
  type CrawlStatusResponseObj,
} from "../models/crawl-status-response-obj.js";
import { crawl402ErrorModelSchema, type Crawl402ErrorModel } from "../models/crawl402-error-model.js";
import {
  crawl404ErrorCancelCrawlSchema,
  type Crawl404ErrorCancelCrawl,
} from "../models/crawl404-error-cancel-crawl.js";
import { crawl429ErrorModelSchema, type Crawl429ErrorModel } from "../models/crawl429-error-model.js";
import { crawl500ErrorModelSchema, type Crawl500ErrorModel } from "../models/crawl500-error-model.js";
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
  ): ApiPromise<CrawlResponseCancelCrawl, Crawling.CancelCrawlError> {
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
        success: { kind: "json", schema: crawlResponseCancelCrawlSchema },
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
        body: { kind: "json", value: request.body, schema: crawlParamsPreviewRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: crawlParamsPreviewResponseInternalSchema },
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
        body: { kind: "json", value: request.body, schema: crawlRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: crawlResponseInternalSchema },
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
        success: { kind: "json", schema: crawlActiveResponseInternalSchema },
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
        success: { kind: "json", schema: crawlStatusResponseObjInternalSchema },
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
    declare readonly payload:
      | Declared<"crawl404ErrorCancelCrawl", Crawl404ErrorCancelCrawl>
      | Declared<"crawl500ErrorModel", Crawl500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelCrawlError> = [
      {
        on: 404,
        kind: "crawl404ErrorCancelCrawl",
        decode: { kind: "json", schema: crawl404ErrorCancelCrawlSchema },
      },
      { on: 500, kind: "crawl500ErrorModel", decode: { kind: "json", schema: crawl500ErrorModelSchema } },
    ];
  }

  export type CrawlParamsPreviewRequestParams = {
    body: CrawlParamsPreviewRequest;
  };

  export class CrawlParamsPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"crawlParamsPreview400ErrorCrawlParamsPreview", CrawlParamsPreview400ErrorCrawlParamsPreview>
      | Declared<"crawlParamsPreview401ErrorCrawlParamsPreview", CrawlParamsPreview401ErrorCrawlParamsPreview>
      | Declared<"crawlParamsPreview500ErrorCrawlParamsPreview", CrawlParamsPreview500ErrorCrawlParamsPreview>
      | Undeclared;

    static readonly errors: ErrorDecoders<CrawlParamsPreviewError> = [
      {
        on: 400,
        kind: "crawlParamsPreview400ErrorCrawlParamsPreview",
        decode: { kind: "json", schema: crawlParamsPreview400ErrorCrawlParamsPreviewSchema },
      },
      {
        on: 401,
        kind: "crawlParamsPreview401ErrorCrawlParamsPreview",
        decode: { kind: "json", schema: crawlParamsPreview401ErrorCrawlParamsPreviewSchema },
      },
      {
        on: 500,
        kind: "crawlParamsPreview500ErrorCrawlParamsPreview",
        decode: { kind: "json", schema: crawlParamsPreview500ErrorCrawlParamsPreviewSchema },
      },
    ];
  }

  export type CrawlUrlsRequest = {
    body: CrawlRequest;
  };

  export class CrawlUrlsError extends ApiError {
    declare readonly payload:
      | Declared<"crawl402ErrorModel", Crawl402ErrorModel>
      | Declared<"crawl429ErrorModel", Crawl429ErrorModel>
      | Declared<"crawl500ErrorModel", Crawl500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CrawlUrlsError> = [
      { on: 402, kind: "crawl402ErrorModel", decode: { kind: "json", schema: crawl402ErrorModelSchema } },
      { on: 429, kind: "crawl429ErrorModel", decode: { kind: "json", schema: crawl429ErrorModelSchema } },
      { on: 500, kind: "crawl500ErrorModel", decode: { kind: "json", schema: crawl500ErrorModelSchema } },
    ];
  }

  export class GetActiveCrawlsError extends ApiError {
    declare readonly payload:
      | Declared<"crawlActive402ErrorGetActiveCrawls", CrawlActive402ErrorGetActiveCrawls>
      | Declared<"crawlActive429ErrorGetActiveCrawls", CrawlActive429ErrorGetActiveCrawls>
      | Declared<"crawlActive500ErrorGetActiveCrawls", CrawlActive500ErrorGetActiveCrawls>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetActiveCrawlsError> = [
      {
        on: 402,
        kind: "crawlActive402ErrorGetActiveCrawls",
        decode: { kind: "json", schema: crawlActive402ErrorGetActiveCrawlsSchema },
      },
      {
        on: 429,
        kind: "crawlActive429ErrorGetActiveCrawls",
        decode: { kind: "json", schema: crawlActive429ErrorGetActiveCrawlsSchema },
      },
      {
        on: 500,
        kind: "crawlActive500ErrorGetActiveCrawls",
        decode: { kind: "json", schema: crawlActive500ErrorGetActiveCrawlsSchema },
      },
    ];
  }

  export type GetCrawlErrorsRequest = {
    /** The ID of the crawl job */
    id: string;
  };

  export class GetCrawlErrorsError extends ApiError {
    declare readonly payload:
      | Declared<"crawlErrors402ErrorGetCrawlErrors", CrawlErrors402ErrorGetCrawlErrors>
      | Declared<"crawlErrors429ErrorGetCrawlErrors", CrawlErrors429ErrorGetCrawlErrors>
      | Declared<"crawlErrors500ErrorGetCrawlErrors", CrawlErrors500ErrorGetCrawlErrors>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrawlErrorsError> = [
      {
        on: 402,
        kind: "crawlErrors402ErrorGetCrawlErrors",
        decode: { kind: "json", schema: crawlErrors402ErrorGetCrawlErrorsSchema },
      },
      {
        on: 429,
        kind: "crawlErrors429ErrorGetCrawlErrors",
        decode: { kind: "json", schema: crawlErrors429ErrorGetCrawlErrorsSchema },
      },
      {
        on: 500,
        kind: "crawlErrors500ErrorGetCrawlErrors",
        decode: { kind: "json", schema: crawlErrors500ErrorGetCrawlErrorsSchema },
      },
    ];
  }

  export type GetCrawlStatusRequest = {
    /** The ID of the crawl job */
    id: string;
  };

  export class GetCrawlStatusError extends ApiError {
    declare readonly payload:
      | Declared<"crawl402ErrorModel", Crawl402ErrorModel>
      | Declared<"crawl429ErrorModel", Crawl429ErrorModel>
      | Declared<"crawl500ErrorModel", Crawl500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrawlStatusError> = [
      { on: 402, kind: "crawl402ErrorModel", decode: { kind: "json", schema: crawl402ErrorModelSchema } },
      { on: 429, kind: "crawl429ErrorModel", decode: { kind: "json", schema: crawl429ErrorModelSchema } },
      { on: 500, kind: "crawl500ErrorModel", decode: { kind: "json", schema: crawl500ErrorModelSchema } },
    ];
  }
}
