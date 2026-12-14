import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { extractRequestInternalSchema, type ExtractRequest } from "../models/extract-request.js";
import { extractResponseSchema, type ExtractResponse } from "../models/extract-response.js";
import {
  extractStatusResponseSchema,
  type ExtractStatusResponse,
} from "../models/extract-status-response.js";
import {
  extract400ErrorExtractDataSchema,
  type Extract400ErrorExtractData,
} from "../models/extract400-error-extract-data.js";
import {
  extract500ErrorExtractDataSchema,
  type Extract500ErrorExtractData,
} from "../models/extract500-error-extract-data.js";
import type { Servers } from "../servers.js";

export class Extraction {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Extract structured data from pages using LLMs
   *
   * @returns Successful extraction
   *
   * @throws {@link Extraction.ExtractDataError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extractData(
    request: Extraction.ExtractDataRequest,
    options?: RequestOptions,
  ): ApiPromise<ExtractResponse, Extraction.ExtractDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/extract"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: extractRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: extractResponseSchema },
        errorFactory: Extraction.ExtractDataError,
      },
      options,
    );
  }

  /**
   * Get the status of an extract job
   *
   * @returns Successful response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getExtractStatus(
    request: Extraction.GetExtractStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<ExtractStatusResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/extract/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: extractStatusResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Extraction {
  export type ExtractDataRequest = {
    body: ExtractRequest;
  };

  export class ExtractDataError extends ApiError {
    declare readonly payload:
      | Declared<"extract400ErrorExtractData", Extract400ErrorExtractData>
      | Declared<"extract500ErrorExtractData", Extract500ErrorExtractData>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtractDataError> = [
      {
        on: 400,
        kind: "extract400ErrorExtractData",
        decode: { kind: "json", schema: extract400ErrorExtractDataSchema },
      },
      {
        on: 500,
        kind: "extract500ErrorExtractData",
        decode: { kind: "json", schema: extract500ErrorExtractDataSchema },
      },
    ];
  }

  export type GetExtractStatusRequest = {
    /** The ID of the extract job */
    id: string;
  };
}
