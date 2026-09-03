import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { Mode5, mode5Schema } from "../models/mode5.js";
import {
  researchSearchPapersResponseSchema,
  type ResearchSearchPapersResponse,
} from "../models/research-search-papers-response.js";
import {
  researchSimilarPapersResponseSchema,
  type ResearchSimilarPapersResponse,
} from "../models/research-similar-papers-response.js";
import {
  searchResearchPapersResponseSchema,
  type SearchResearchPapersResponse,
} from "../models/unions/search-research-papers-response.js";
import type { Servers } from "../servers.js";

export class ResearchApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  researchGetPaper(
    request: ResearchApi.ResearchGetPaperRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchResearchPapersResponse, ResearchApi.ResearchGetPaperError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/search/research/papers/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "query", value: request.query, schema: s.optional(s.string()) },
          { name: "k", value: request.k, schema: s.defaulted(s.number(), 4) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: searchResearchPapersResponseSchema },
        errorFactory: ResearchApi.ResearchGetPaperError,
      },
      options,
    );
  }

  researchRelatedPapers(
    request: ResearchApi.ResearchRelatedPapersRequest,
    options?: RequestOptions,
  ): ApiPromise<ResearchSimilarPapersResponse, ResearchApi.ResearchRelatedPapersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/search/research/papers/{id}/similar"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "intent", value: request.intent, schema: s.string() },
          { name: "mode", value: request.mode, schema: s.defaulted(mode5Schema, Mode5.Similar) },
          { name: "k", value: request.k, schema: s.defaulted(s.number(), 40) },
          { name: "rerank", value: request.rerank, schema: s.optional(s.boolean()) },
          { name: "anchor", value: request.anchor, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: researchSimilarPapersResponseSchema },
        errorFactory: ResearchApi.ResearchRelatedPapersError,
      },
      options,
    );
  }

  researchSearchPapers(
    request: ResearchApi.ResearchSearchPapersRequest,
    options?: RequestOptions,
  ): ApiPromise<ResearchSearchPapersResponse, ResearchApi.ResearchSearchPapersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/search/research/papers"),
        auth: this.#auth.bearerAuth,
        query: [
          { name: "query", value: request.query, schema: s.string() },
          { name: "k", value: request.k, schema: s.defaulted(s.number(), 40) },
          { name: "authors", value: request.authors, schema: s.optional(s.string()) },
          { name: "categories", value: request.categories, schema: s.optional(s.string()) },
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: researchSearchPapersResponseSchema },
        errorFactory: ResearchApi.ResearchSearchPapersError,
      },
      options,
    );
  }
}

export namespace ResearchApi {
  export type ResearchGetPaperRequest = {
    id: string;
    query?: string;
    k?: number;
  };

  export class ResearchGetPaperError extends ResponseError<
    | Declared<"error400", undefined>
    | Declared<"error401", undefined>
    | Declared<"error404", undefined>
    | Declared<"error429", undefined>
    | Declared<"error500", undefined>
  > {
    static readonly errors: ErrorDecoders<ResearchGetPaperError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResearchRelatedPapersRequest = {
    id: string;
    intent: string;
    mode?: Mode5;
    k?: number;
    rerank?: boolean;
    anchor?: string;
  };

  export class ResearchRelatedPapersError extends ResponseError<
    | Declared<"error400", undefined>
    | Declared<"error401", undefined>
    | Declared<"error429", undefined>
    | Declared<"error500", undefined>
  > {
    static readonly errors: ErrorDecoders<ResearchRelatedPapersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResearchSearchPapersRequest = {
    query: string;
    k?: number;
    authors?: string;
    categories?: string;
    from?: string;
    to?: string;
  };

  export class ResearchSearchPapersError extends ResponseError<
    | Declared<"error400", undefined>
    | Declared<"error401", undefined>
    | Declared<"error429", undefined>
    | Declared<"error500", undefined>
  > {
    static readonly errors: ErrorDecoders<ResearchSearchPapersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
