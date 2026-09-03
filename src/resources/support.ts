import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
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

  askSupportAgent(
    request: Support.AskSupportAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<SupportAskResponse, Support.AskSupportAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/support/ask"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: supportAskRequestSchema },
      },
      {
        success: { kind: "json", schema: supportAskResponseSchema },
        errorFactory: Support.AskSupportAgentError,
      },
      options,
    );
  }

  searchSupportDocs(
    request: Support.SearchSupportDocsRequest,
    options?: RequestOptions,
  ): ApiPromise<SupportDocsSearchResponse, Support.SearchSupportDocsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/support/docs-search"),
        auth: this.#auth.bearerAuth,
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

  export class AskSupportAgentError extends ResponseError<
    | Declared<"supportProxyErrorResponse", SupportProxyErrorResponse>
    | Declared<"supportProxyErrorResponse2", SupportProxyErrorResponse>
    | Declared<"supportProxyErrorResponse3", SupportProxyErrorResponse>
    | Declared<"supportProxyErrorResponse4", SupportProxyErrorResponse>
  > {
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

  export class SearchSupportDocsError extends ResponseError<
    | Declared<"supportProxyErrorResponse", SupportProxyErrorResponse>
    | Declared<"supportProxyErrorResponse2", SupportProxyErrorResponse>
    | Declared<"supportProxyErrorResponse3", SupportProxyErrorResponse>
    | Declared<"supportProxyErrorResponse4", SupportProxyErrorResponse>
  > {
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
