import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  ModeResearchRelatedPapers,
  modeResearchRelatedPapersSchema,
} from "../models/mode-research-related-papers.js";
import {
  researchSearchPapersResponseInternalSchema,
  type ResearchSearchPapersResponse,
} from "../models/research-search-papers-response.js";
import {
  researchSimilarPapersResponseInternalSchema,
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

  /**
   * Inspect or read a paper
   *
   * @returns Paper metadata or read-mode passages.
   *
   * @throws {@link ResearchApi.ResearchGetPaperError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  researchGetPaper(
    request: ResearchApi.ResearchGetPaperRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchResearchPapersResponse, ResearchApi.ResearchGetPaperError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/search/research/papers/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "query", value: request.query, schema: s.optional(s.string()) },
          { name: "k", value: request.k, schema: s.defaulted(s.int(), 4) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: searchResearchPapersResponseSchema },
        errorFactory: ResearchApi.ResearchGetPaperError,
      },
      options,
    );
  }

  /**
   * Find related papers
   *
   * @returns Ranked related papers.
   *
   * @throws {@link ResearchApi.ResearchRelatedPapersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  researchRelatedPapers(
    request: ResearchApi.ResearchRelatedPapersRequest,
    options?: RequestOptions,
  ): ApiPromise<ResearchSimilarPapersResponse, ResearchApi.ResearchRelatedPapersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/search/research/papers/{id}/similar"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "intent", value: request.intent, schema: s.string() },
          {
            name: "mode",
            value: request.mode,
            schema: s.defaulted(modeResearchRelatedPapersSchema, ModeResearchRelatedPapers.Similar),
          },
          { name: "k", value: request.k, schema: s.defaulted(s.int(), 40) },
          { name: "rerank", value: request.rerank, schema: s.optional(s.boolean()) },
          { name: "anchor", value: request.anchor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: researchSimilarPapersResponseInternalSchema },
        errorFactory: ResearchApi.ResearchRelatedPapersError,
      },
      options,
    );
  }

  /**
   * Search papers
   *
   * @returns Ranked paper results.
   *
   * @throws {@link ResearchApi.ResearchSearchPapersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  researchSearchPapers(
    request: ResearchApi.ResearchSearchPapersRequest,
    options?: RequestOptions,
  ): ApiPromise<ResearchSearchPapersResponse, ResearchApi.ResearchSearchPapersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/search/research/papers"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "query", value: request.query, schema: s.string() },
          { name: "k", value: request.k, schema: s.defaulted(s.int(), 40) },
          { name: "authors", value: request.authors, schema: s.optional(s.string()) },
          { name: "categories", value: request.categories, schema: s.optional(s.string()) },
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: researchSearchPapersResponseInternalSchema },
        errorFactory: ResearchApi.ResearchSearchPapersError,
      },
      options,
    );
  }
}

export namespace ResearchApi {
  export type ResearchGetPaperRequest = {
    /** Paper reference: a canonical paperId or source-specific primaryId. */
    id: string;
    /**
     * When present, returns the top matching full-text passages for this question. Omit it to
     * inspect metadata only.
     */
    query?: string;
    /** Passage count for read mode. Only valid when query is present. @default 4 */
    k?: number;
  };

  export const researchGetPaperRequestSchema: Schema<ResearchGetPaperRequest> = s.lazySchema(() =>
    s.object<ResearchGetPaperRequest>({
      id: s.string(),
      query: s.optional(s.string().check(s.minLength(1))),
      k: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 4),
    }),
  );

  export class ResearchGetPaperError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResearchGetPaperError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResearchRelatedPapersRequest = {
    /** Primary seed paper reference. */
    id: string;
    /** Natural-language ranking/filtering intent used for semantic ranking. */
    intent: string;
    /** Structural expansion mode. @default ModeResearchRelatedPapers.Similar */
    mode?: ModeResearchRelatedPapers;
    /** Maximum number of related papers to return. @default 40 */
    k?: number;
    /** Apply an additional rerank over fused candidates. */
    rerank?: boolean;
    /** Additional seed paper reference. Repeat this parameter for multiple anchors. */
    anchor?: string;
  };

  export const researchRelatedPapersRequestSchema: Schema<ResearchRelatedPapersRequest> = s.lazySchema(() =>
    s.object<ResearchRelatedPapersRequest>({
      id: s.string(),
      intent: s.string().check(s.minLength(1)),
      mode: s.defaulted(modeResearchRelatedPapersSchema, ModeResearchRelatedPapers.Similar),
      k: s.defaulted(s.int().check(s.gte(1), s.lte(500)), 40),
      rerank: s.optional(s.boolean()),
      anchor: s.optional(s.string()),
    }),
  );

  export class ResearchRelatedPapersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResearchRelatedPapersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResearchSearchPapersRequest = {
    /** Natural-language paper search query. */
    query: string;
    /** Maximum number of ranked papers to return. @default 40 */
    k?: number;
    /** Author substring filter. Repeat or pass a comma-separated value; all filters must match. */
    authors?: string;
    /** Paper category filter. Repeat or pass a comma-separated value; all filters must match. */
    categories?: string;
    /** Inclusive lower bound on created/updated date. */
    from?: string;
    /** Inclusive upper bound on created/updated date. */
    to?: string;
  };

  export const researchSearchPapersRequestSchema: Schema<ResearchSearchPapersRequest> = s.lazySchema(() =>
    s.object<ResearchSearchPapersRequest>({
      query: s.string().check(s.minLength(1)),
      k: s.defaulted(s.int().check(s.gte(1), s.lte(500)), 40),
      authors: s.optional(s.string()),
      categories: s.optional(s.string()),
      from: s.optional(s.dateOnly()),
      to: s.optional(s.dateOnly()),
    }),
  );

  export class ResearchSearchPapersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResearchSearchPapersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
