import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { supportAskRequestSchema, type SupportAskRequest } from "../models/support-ask-request.js";
import { supportAskResponseSchema, type SupportAskResponse } from "../models/support-ask-response.js";
import {
  supportDocsSearchRequestSchema,
  type SupportDocsSearchRequest,
} from "../models/support-docs-search-request.js";
import {
  supportDocsSearchResponseSchema,
  type SupportDocsSearchResponse,
} from "../models/support-docs-search-response.js";
import {
  supportProxyErrorResponseSchema,
  type SupportProxyErrorResponse,
} from "../models/support-proxy-error-response.js";
import type { Servers } from "../servers.js";

export class Support {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Ask the Firecrawl support agent
   *
   * @remarks
   * Diagnose Firecrawl job, account, and API usage issues with an AI support agent.
   *
   * @returns Support agent answer
   *
   * @throws {@link Support.AskSupportAgentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  askSupportAgent(
    request: Support.AskSupportAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<SupportAskResponse, Support.AskSupportAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/support/ask"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: supportAskRequestSchema },
      },
      {
        success: { kind: "json", schema: supportAskResponseSchema },
        errorFactory: Support.AskSupportAgentError,
      },
      options,
    );
  }

  /**
   * Search Firecrawl docs with citations
   *
   * @remarks
   * Answer Firecrawl documentation questions using the public docs corpus.
   *
   * @returns Docs-grounded answer
   *
   * @throws {@link Support.SearchSupportDocsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchSupportDocs(
    request: Support.SearchSupportDocsRequest,
    options?: RequestOptions,
  ): ApiPromise<SupportDocsSearchResponse, Support.SearchSupportDocsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/support/docs-search"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: supportDocsSearchRequestSchema },
      },
      {
        success: { kind: "json", schema: supportDocsSearchResponseSchema },
        errorFactory: Support.SearchSupportDocsError,
      },
      options,
    );
  }
}

export namespace Support {
  export type AskSupportAgentRequest = {
    body: SupportAskRequest;
  };

  export class AskSupportAgentError extends ApiError {
    declare readonly payload:
      | Declared<"supportProxyErrorResponse", SupportProxyErrorResponse>
      | Declared<"supportProxyErrorResponse2", SupportProxyErrorResponse>
      | Declared<"supportProxyErrorResponse3", SupportProxyErrorResponse>
      | Declared<"supportProxyErrorResponse4", SupportProxyErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<AskSupportAgentError> = [
      {
        on: 400,
        kind: "supportProxyErrorResponse",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
      {
        on: 401,
        kind: "supportProxyErrorResponse2",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
      {
        on: 503,
        kind: "supportProxyErrorResponse3",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
      {
        on: 504,
        kind: "supportProxyErrorResponse4",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
    ];
  }

  export type SearchSupportDocsRequest = {
    body: SupportDocsSearchRequest;
  };

  export class SearchSupportDocsError extends ApiError {
    declare readonly payload:
      | Declared<"supportProxyErrorResponse", SupportProxyErrorResponse>
      | Declared<"supportProxyErrorResponse2", SupportProxyErrorResponse>
      | Declared<"supportProxyErrorResponse3", SupportProxyErrorResponse>
      | Declared<"supportProxyErrorResponse4", SupportProxyErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchSupportDocsError> = [
      {
        on: 400,
        kind: "supportProxyErrorResponse",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
      {
        on: 401,
        kind: "supportProxyErrorResponse2",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
      {
        on: 503,
        kind: "supportProxyErrorResponse3",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
      {
        on: 504,
        kind: "supportProxyErrorResponse4",
        decode: { kind: "json", schema: supportProxyErrorResponseSchema },
      },
    ];
  }
}
