import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { FileInput } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  batchScrapeErrors402ErrorGetBatchScrapeErrorsSchema,
  type BatchScrapeErrors402ErrorGetBatchScrapeErrors,
} from "../models/batch-scrape-errors402-error-get-batch-scrape-errors.js";
import {
  batchScrapeErrors429ErrorGetBatchScrapeErrorsSchema,
  type BatchScrapeErrors429ErrorGetBatchScrapeErrors,
} from "../models/batch-scrape-errors429-error-get-batch-scrape-errors.js";
import {
  batchScrapeErrors500ErrorGetBatchScrapeErrorsSchema,
  type BatchScrapeErrors500ErrorGetBatchScrapeErrors,
} from "../models/batch-scrape-errors500-error-get-batch-scrape-errors.js";
import { batchScrapeRequestInternalSchema, type BatchScrapeRequest } from "../models/batch-scrape-request.js";
import {
  batchScrapeResponseObjInternalSchema,
  type BatchScrapeResponseObj,
} from "../models/batch-scrape-response-obj.js";
import { batchScrapeResponseSchema, type BatchScrapeResponse } from "../models/batch-scrape-response.js";
import {
  batchScrapeStatusResponseObjInternalSchema,
  type BatchScrapeStatusResponseObj,
} from "../models/batch-scrape-status-response-obj.js";
import {
  batchScrape402ErrorModelSchema,
  type BatchScrape402ErrorModel,
} from "../models/batch-scrape402-error-model.js";
import {
  batchScrape404ErrorCancelBatchScrapeSchema,
  type BatchScrape404ErrorCancelBatchScrape,
} from "../models/batch-scrape404-error-cancel-batch-scrape.js";
import {
  batchScrape429ErrorModelSchema,
  type BatchScrape429ErrorModel,
} from "../models/batch-scrape429-error-model.js";
import {
  batchScrape500ErrorModelSchema,
  type BatchScrape500ErrorModel,
} from "../models/batch-scrape500-error-model.js";
import {
  crawlErrorsResponseObjSchema,
  type CrawlErrorsResponseObj,
} from "../models/crawl-errors-response-obj.js";
import { parseOptionsInternalSchema, type ParseOptions } from "../models/parse-options.js";
import {
  parse400ErrorParseFileSchema,
  type Parse400ErrorParseFile,
} from "../models/parse400-error-parse-file.js";
import {
  parse402ErrorParseFileSchema,
  type Parse402ErrorParseFile,
} from "../models/parse402-error-parse-file.js";
import {
  parse429ErrorParseFileSchema,
  type Parse429ErrorParseFile,
} from "../models/parse429-error-parse-file.js";
import {
  parse500ErrorParseFileSchema,
  type Parse500ErrorParseFile,
} from "../models/parse500-error-parse-file.js";
import {
  scrapeInteractRequestInternalSchema,
  type ScrapeInteractRequest,
} from "../models/scrape-interact-request.js";
import {
  scrapeInteractResponseSchema,
  type ScrapeInteractResponse,
} from "../models/scrape-interact-response.js";
import {
  scrapeInteract400ErrorInteractWithScrapeBrowserSessionSchema,
  type ScrapeInteract400ErrorInteractWithScrapeBrowserSession,
} from "../models/scrape-interact400-error-interact-with-scrape-browser-session.js";
import {
  scrapeInteract402ErrorInteractWithScrapeBrowserSessionSchema,
  type ScrapeInteract402ErrorInteractWithScrapeBrowserSession,
} from "../models/scrape-interact402-error-interact-with-scrape-browser-session.js";
import {
  scrapeInteract403ErrorModelSchema,
  type ScrapeInteract403ErrorModel,
} from "../models/scrape-interact403-error-model.js";
import {
  scrapeInteract404ErrorModelSchema,
  type ScrapeInteract404ErrorModel,
} from "../models/scrape-interact404-error-model.js";
import {
  scrapeInteract409ErrorInteractWithScrapeBrowserSessionSchema,
  type ScrapeInteract409ErrorInteractWithScrapeBrowserSession,
} from "../models/scrape-interact409-error-interact-with-scrape-browser-session.js";
import {
  scrapeInteract410ErrorInteractWithScrapeBrowserSessionSchema,
  type ScrapeInteract410ErrorInteractWithScrapeBrowserSession,
} from "../models/scrape-interact410-error-interact-with-scrape-browser-session.js";
import {
  scrapeInteract429ErrorInteractWithScrapeBrowserSessionSchema,
  type ScrapeInteract429ErrorInteractWithScrapeBrowserSession,
} from "../models/scrape-interact429-error-interact-with-scrape-browser-session.js";
import {
  scrapeInteract502ErrorInteractWithScrapeBrowserSessionSchema,
  type ScrapeInteract502ErrorInteractWithScrapeBrowserSession,
} from "../models/scrape-interact502-error-interact-with-scrape-browser-session.js";
import { scrapeRequestInternalSchema, type ScrapeRequest } from "../models/scrape-request.js";
import { scrapeResponseInternalSchema, type ScrapeResponse } from "../models/scrape-response.js";
import {
  scrape402ErrorGetScrapeStatusModelSchema,
  type Scrape402ErrorGetScrapeStatusModel,
} from "../models/scrape402-error-get-scrape-status-model.js";
import {
  scrape402ErrorScrapeAndExtractFromUrlSchema,
  type Scrape402ErrorScrapeAndExtractFromUrl,
} from "../models/scrape402-error-scrape-and-extract-from-url.js";
import {
  scrape429ErrorGetScrapeStatusModelSchema,
  type Scrape429ErrorGetScrapeStatusModel,
} from "../models/scrape429-error-get-scrape-status-model.js";
import {
  scrape429ErrorScrapeAndExtractFromUrlSchema,
  type Scrape429ErrorScrapeAndExtractFromUrl,
} from "../models/scrape429-error-scrape-and-extract-from-url.js";
import {
  scrape500ErrorGetScrapeStatusModelSchema,
  type Scrape500ErrorGetScrapeStatusModel,
} from "../models/scrape500-error-get-scrape-status-model.js";
import {
  scrape500ErrorScrapeAndExtractFromUrlSchema,
  type Scrape500ErrorScrapeAndExtractFromUrl,
} from "../models/scrape500-error-scrape-and-extract-from-url.js";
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

  /**
   * Cancel a batch scrape job
   *
   * @returns Successful cancellation
   *
   * @throws {@link Scraping.CancelBatchScrapeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelBatchScrape(
    request: Scraping.CancelBatchScrapeRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchScrapeResponse, Scraping.CancelBatchScrapeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/batch/scrape/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchScrapeResponseSchema },
        errorFactory: Scraping.CancelBatchScrapeError,
      },
      options,
    );
  }

  /**
   * Get the errors of a batch scrape job
   *
   * @returns Successful response
   *
   * @throws {@link Scraping.GetBatchScrapeErrorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBatchScrapeErrors(
    request: Scraping.GetBatchScrapeErrorsRequest,
    options?: RequestOptions,
  ): ApiPromise<CrawlErrorsResponseObj, Scraping.GetBatchScrapeErrorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/batch/scrape/{id}/errors"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crawlErrorsResponseObjSchema },
        errorFactory: Scraping.GetBatchScrapeErrorsError,
      },
      options,
    );
  }

  /**
   * Get the status of a batch scrape job
   *
   * @returns Successful response
   *
   * @throws {@link Scraping.GetBatchScrapeStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBatchScrapeStatus(
    request: Scraping.GetBatchScrapeStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchScrapeStatusResponseObj, Scraping.GetBatchScrapeStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/batch/scrape/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchScrapeStatusResponseObjInternalSchema },
        errorFactory: Scraping.GetBatchScrapeStatusError,
      },
      options,
    );
  }

  /**
   * Get the status of a scrape job
   *
   * @returns Scrape job status
   *
   * @throws {@link Scraping.GetScrapeStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getScrapeStatus(
    request: Scraping.GetScrapeStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeResponse, Scraping.GetScrapeStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/scrape/{jobId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scrapeResponseInternalSchema },
        errorFactory: Scraping.GetScrapeStatusError,
      },
      options,
    );
  }

  /**
   * Interact with the browser session associated with a scrape job
   *
   * @returns Code executed successfully
   *
   * @throws {@link Scraping.InteractWithScrapeBrowserSessionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  interactWithScrapeBrowserSession(
    request: Scraping.InteractWithScrapeBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeInteractResponse, Scraping.InteractWithScrapeBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/scrape/{jobId}/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scrapeInteractRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: scrapeInteractResponseSchema },
        errorFactory: Scraping.InteractWithScrapeBrowserSessionError,
      },
      options,
    );
  }

  /**
   * Upload and parse a file
   *
   * @returns Successful response
   *
   * @throws {@link Scraping.ParseFileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  parseFile(
    request: Scraping.ParseFileRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeResponse, Scraping.ParseFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/parse"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "file", name: "file", value: request.file },
            {
              kind: "json",
              name: "options",
              value: request.options,
              schema: s.optional(s.lazy(() => parseOptionsInternalSchema)),
              contentType: "application/json",
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: scrapeResponseInternalSchema },
        errorFactory: Scraping.ParseFileError,
      },
      options,
    );
  }

  /**
   * Scrape a single URL and optionally extract information using an LLM
   *
   * @returns Successful response
   *
   * @throws {@link Scraping.ScrapeAndExtractFromUrlError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scrapeAndExtractFromUrl(
    request: Scraping.ScrapeAndExtractFromUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<ScrapeResponse, Scraping.ScrapeAndExtractFromUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/scrape"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scrapeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: scrapeResponseInternalSchema },
        errorFactory: Scraping.ScrapeAndExtractFromUrlError,
      },
      options,
    );
  }

  /**
   * Scrape multiple URLs and optionally extract information using an LLM
   *
   * @returns Successful response
   *
   * @throws {@link Scraping.ScrapeAndExtractFromUrlsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scrapeAndExtractFromUrls(
    request: Scraping.ScrapeAndExtractFromUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchScrapeResponseObj, Scraping.ScrapeAndExtractFromUrlsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/batch/scrape"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: batchScrapeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: batchScrapeResponseObjInternalSchema },
        errorFactory: Scraping.ScrapeAndExtractFromUrlsError,
      },
      options,
    );
  }

  /**
   * Stop the interactive browser session associated with a scrape job
   *
   * @returns Interactive scrape browser session stopped successfully
   *
   * @throws {@link Scraping.StopInteractiveScrapeBrowserSessionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopInteractiveScrapeBrowserSession(
    request: Scraping.StopInteractiveScrapeBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Scraping.StopInteractiveScrapeBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/scrape/{jobId}/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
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
    /** The ID of the batch scrape job */
    id: string;
  };

  export class CancelBatchScrapeError extends ApiError {
    declare readonly payload:
      | Declared<"batchScrape404ErrorCancelBatchScrape", BatchScrape404ErrorCancelBatchScrape>
      | Declared<"batchScrape500ErrorModel", BatchScrape500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelBatchScrapeError> = [
      {
        on: 404,
        kind: "batchScrape404ErrorCancelBatchScrape",
        decode: { kind: "json", schema: batchScrape404ErrorCancelBatchScrapeSchema },
      },
      {
        on: 500,
        kind: "batchScrape500ErrorModel",
        decode: { kind: "json", schema: batchScrape500ErrorModelSchema },
      },
    ];
  }

  export type GetBatchScrapeErrorsRequest = {
    /** The ID of the batch scrape job */
    id: string;
  };

  export class GetBatchScrapeErrorsError extends ApiError {
    declare readonly payload:
      | Declared<
          "batchScrapeErrors402ErrorGetBatchScrapeErrors",
          BatchScrapeErrors402ErrorGetBatchScrapeErrors
        >
      | Declared<
          "batchScrapeErrors429ErrorGetBatchScrapeErrors",
          BatchScrapeErrors429ErrorGetBatchScrapeErrors
        >
      | Declared<
          "batchScrapeErrors500ErrorGetBatchScrapeErrors",
          BatchScrapeErrors500ErrorGetBatchScrapeErrors
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchScrapeErrorsError> = [
      {
        on: 402,
        kind: "batchScrapeErrors402ErrorGetBatchScrapeErrors",
        decode: { kind: "json", schema: batchScrapeErrors402ErrorGetBatchScrapeErrorsSchema },
      },
      {
        on: 429,
        kind: "batchScrapeErrors429ErrorGetBatchScrapeErrors",
        decode: { kind: "json", schema: batchScrapeErrors429ErrorGetBatchScrapeErrorsSchema },
      },
      {
        on: 500,
        kind: "batchScrapeErrors500ErrorGetBatchScrapeErrors",
        decode: { kind: "json", schema: batchScrapeErrors500ErrorGetBatchScrapeErrorsSchema },
      },
    ];
  }

  export type GetBatchScrapeStatusRequest = {
    /** The ID of the batch scrape job */
    id: string;
  };

  export class GetBatchScrapeStatusError extends ApiError {
    declare readonly payload:
      | Declared<"batchScrape402ErrorModel", BatchScrape402ErrorModel>
      | Declared<"batchScrape429ErrorModel", BatchScrape429ErrorModel>
      | Declared<"batchScrape500ErrorModel", BatchScrape500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchScrapeStatusError> = [
      {
        on: 402,
        kind: "batchScrape402ErrorModel",
        decode: { kind: "json", schema: batchScrape402ErrorModelSchema },
      },
      {
        on: 429,
        kind: "batchScrape429ErrorModel",
        decode: { kind: "json", schema: batchScrape429ErrorModelSchema },
      },
      {
        on: 500,
        kind: "batchScrape500ErrorModel",
        decode: { kind: "json", schema: batchScrape500ErrorModelSchema },
      },
    ];
  }

  export type GetScrapeStatusRequest = {
    /** The ID of the job */
    jobId: string;
  };

  export class GetScrapeStatusError extends ApiError {
    declare readonly payload:
      | Declared<"scrape402ErrorGetScrapeStatusModel", Scrape402ErrorGetScrapeStatusModel>
      | Declared<"scrape429ErrorGetScrapeStatusModel", Scrape429ErrorGetScrapeStatusModel>
      | Declared<"scrape500ErrorGetScrapeStatusModel", Scrape500ErrorGetScrapeStatusModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetScrapeStatusError> = [
      {
        on: 402,
        kind: "scrape402ErrorGetScrapeStatusModel",
        decode: { kind: "json", schema: scrape402ErrorGetScrapeStatusModelSchema },
      },
      {
        on: 429,
        kind: "scrape429ErrorGetScrapeStatusModel",
        decode: { kind: "json", schema: scrape429ErrorGetScrapeStatusModelSchema },
      },
      {
        on: 500,
        kind: "scrape500ErrorGetScrapeStatusModel",
        decode: { kind: "json", schema: scrape500ErrorGetScrapeStatusModelSchema },
      },
    ];
  }

  export type InteractWithScrapeBrowserSessionRequest = {
    /** The scrape job ID */
    jobId: string;
    body: ScrapeInteractRequest;
  };

  export class InteractWithScrapeBrowserSessionError extends ApiError {
    declare readonly payload:
      | Declared<
          "scrapeInteract400ErrorInteractWithScrapeBrowserSession",
          ScrapeInteract400ErrorInteractWithScrapeBrowserSession
        >
      | Declared<
          "scrapeInteract402ErrorInteractWithScrapeBrowserSession",
          ScrapeInteract402ErrorInteractWithScrapeBrowserSession
        >
      | Declared<"scrapeInteract403ErrorModel", ScrapeInteract403ErrorModel>
      | Declared<"scrapeInteract404ErrorModel", ScrapeInteract404ErrorModel>
      | Declared<
          "scrapeInteract409ErrorInteractWithScrapeBrowserSession",
          ScrapeInteract409ErrorInteractWithScrapeBrowserSession
        >
      | Declared<
          "scrapeInteract410ErrorInteractWithScrapeBrowserSession",
          ScrapeInteract410ErrorInteractWithScrapeBrowserSession
        >
      | Declared<
          "scrapeInteract429ErrorInteractWithScrapeBrowserSession",
          ScrapeInteract429ErrorInteractWithScrapeBrowserSession
        >
      | Declared<
          "scrapeInteract502ErrorInteractWithScrapeBrowserSession",
          ScrapeInteract502ErrorInteractWithScrapeBrowserSession
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<InteractWithScrapeBrowserSessionError> = [
      {
        on: 400,
        kind: "scrapeInteract400ErrorInteractWithScrapeBrowserSession",
        decode: { kind: "json", schema: scrapeInteract400ErrorInteractWithScrapeBrowserSessionSchema },
      },
      {
        on: 402,
        kind: "scrapeInteract402ErrorInteractWithScrapeBrowserSession",
        decode: { kind: "json", schema: scrapeInteract402ErrorInteractWithScrapeBrowserSessionSchema },
      },
      {
        on: 403,
        kind: "scrapeInteract403ErrorModel",
        decode: { kind: "json", schema: scrapeInteract403ErrorModelSchema },
      },
      {
        on: 404,
        kind: "scrapeInteract404ErrorModel",
        decode: { kind: "json", schema: scrapeInteract404ErrorModelSchema },
      },
      {
        on: 409,
        kind: "scrapeInteract409ErrorInteractWithScrapeBrowserSession",
        decode: { kind: "json", schema: scrapeInteract409ErrorInteractWithScrapeBrowserSessionSchema },
      },
      {
        on: 410,
        kind: "scrapeInteract410ErrorInteractWithScrapeBrowserSession",
        decode: { kind: "json", schema: scrapeInteract410ErrorInteractWithScrapeBrowserSessionSchema },
      },
      {
        on: 429,
        kind: "scrapeInteract429ErrorInteractWithScrapeBrowserSession",
        decode: { kind: "json", schema: scrapeInteract429ErrorInteractWithScrapeBrowserSessionSchema },
      },
      {
        on: 502,
        kind: "scrapeInteract502ErrorInteractWithScrapeBrowserSession",
        decode: { kind: "json", schema: scrapeInteract502ErrorInteractWithScrapeBrowserSessionSchema },
      },
    ];
  }

  export type ParseFileRequest = {
    /**
     * The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm,
     * .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.
     */
    file: FileInput;
    /** Optional parse options sent as JSON in the multipart `options` field. */
    options?: ParseOptions;
  };

  export class ParseFileError extends ApiError {
    declare readonly payload:
      | Declared<"parse400ErrorParseFile", Parse400ErrorParseFile>
      | Declared<"parse402ErrorParseFile", Parse402ErrorParseFile>
      | Declared<"parse429ErrorParseFile", Parse429ErrorParseFile>
      | Declared<"parse500ErrorParseFile", Parse500ErrorParseFile>
      | Undeclared;

    static readonly errors: ErrorDecoders<ParseFileError> = [
      {
        on: 400,
        kind: "parse400ErrorParseFile",
        decode: { kind: "json", schema: parse400ErrorParseFileSchema },
      },
      {
        on: 402,
        kind: "parse402ErrorParseFile",
        decode: { kind: "json", schema: parse402ErrorParseFileSchema },
      },
      {
        on: 429,
        kind: "parse429ErrorParseFile",
        decode: { kind: "json", schema: parse429ErrorParseFileSchema },
      },
      {
        on: 500,
        kind: "parse500ErrorParseFile",
        decode: { kind: "json", schema: parse500ErrorParseFileSchema },
      },
    ];
  }

  export type ScrapeAndExtractFromUrlRequest = {
    body: ScrapeRequest;
  };

  export class ScrapeAndExtractFromUrlError extends ApiError {
    declare readonly payload:
      | Declared<"scrape402ErrorScrapeAndExtractFromUrl", Scrape402ErrorScrapeAndExtractFromUrl>
      | Declared<"scrape429ErrorScrapeAndExtractFromUrl", Scrape429ErrorScrapeAndExtractFromUrl>
      | Declared<"scrape500ErrorScrapeAndExtractFromUrl", Scrape500ErrorScrapeAndExtractFromUrl>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScrapeAndExtractFromUrlError> = [
      {
        on: 402,
        kind: "scrape402ErrorScrapeAndExtractFromUrl",
        decode: { kind: "json", schema: scrape402ErrorScrapeAndExtractFromUrlSchema },
      },
      {
        on: 429,
        kind: "scrape429ErrorScrapeAndExtractFromUrl",
        decode: { kind: "json", schema: scrape429ErrorScrapeAndExtractFromUrlSchema },
      },
      {
        on: 500,
        kind: "scrape500ErrorScrapeAndExtractFromUrl",
        decode: { kind: "json", schema: scrape500ErrorScrapeAndExtractFromUrlSchema },
      },
    ];
  }

  export type ScrapeAndExtractFromUrlsRequest = {
    body: BatchScrapeRequest;
  };

  export class ScrapeAndExtractFromUrlsError extends ApiError {
    declare readonly payload:
      | Declared<"batchScrape402ErrorModel", BatchScrape402ErrorModel>
      | Declared<"batchScrape429ErrorModel", BatchScrape429ErrorModel>
      | Declared<"batchScrape500ErrorModel", BatchScrape500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScrapeAndExtractFromUrlsError> = [
      {
        on: 402,
        kind: "batchScrape402ErrorModel",
        decode: { kind: "json", schema: batchScrape402ErrorModelSchema },
      },
      {
        on: 429,
        kind: "batchScrape429ErrorModel",
        decode: { kind: "json", schema: batchScrape429ErrorModelSchema },
      },
      {
        on: 500,
        kind: "batchScrape500ErrorModel",
        decode: { kind: "json", schema: batchScrape500ErrorModelSchema },
      },
    ];
  }

  export type StopInteractiveScrapeBrowserSessionRequest = {
    /** The scrape job ID */
    jobId: string;
  };

  export class StopInteractiveScrapeBrowserSessionError extends ApiError {
    declare readonly payload:
      | Declared<"scrapeInteract403ErrorModel", ScrapeInteract403ErrorModel>
      | Declared<"scrapeInteract404ErrorModel", ScrapeInteract404ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopInteractiveScrapeBrowserSessionError> = [
      {
        on: 403,
        kind: "scrapeInteract403ErrorModel",
        decode: { kind: "json", schema: scrapeInteract403ErrorModelSchema },
      },
      {
        on: 404,
        kind: "scrapeInteract404ErrorModel",
        decode: { kind: "json", schema: scrapeInteract404ErrorModelSchema },
      },
    ];
  }
}
