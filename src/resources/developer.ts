import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  developerSearchResponseInternalSchema,
  type DeveloperSearchResponse,
} from "../models/developer-search-response.js";
import {
  searchDeveloperRequestInternalSchema,
  type SearchDeveloperRequest,
} from "../models/search-developer-request.js";
import { skillsSchema, type Skills } from "../models/skills.js";
import { typesDocSchema, type TypesDoc } from "../models/types-doc.js";
import type { Servers } from "../servers.js";

export class Developer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Search the developer index
   *
   * @returns Ranked developer results with matched passages.
   *
   * @throws {@link Developer.DeveloperSearchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  developerSearch(
    request: Developer.DeveloperSearchRequest,
    options?: RequestOptions,
  ): ApiPromise<DeveloperSearchResponse, Developer.DeveloperSearchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/search/developer"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "query", value: request.query, schema: s.string() },
          { name: "k", value: request.k, schema: s.defaulted(s.int(), 10) },
          { name: "types", value: request.types, schema: s.optional(s.array(s.lazy(() => typesDocSchema))) },
          { name: "repos", value: request.repos, schema: s.optional(s.array(s.string())) },
          { name: "sources", value: request.sources, schema: s.optional(s.array(s.string())) },
          { name: "skills", value: request.skills, schema: s.optional(s.lazy(() => skillsSchema)) },
          { name: "passages", value: request.passages, schema: s.defaulted(s.int(), 1) },
          { name: "language", value: request.language, schema: s.optional(s.string()) },
          { name: "topic", value: request.topic, schema: s.optional(s.string()) },
          { name: "license", value: request.license, schema: s.optional(s.string()) },
          { name: "min_stars", value: request.minStars, schema: s.optional(s.int()) },
          { name: "max_stars", value: request.maxStars, schema: s.optional(s.int()) },
          { name: "archived", value: request.archived, schema: s.optional(s.boolean()) },
          { name: "fork", value: request.fork, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: developerSearchResponseInternalSchema },
        errorFactory: Developer.DeveloperSearchError,
      },
      options,
    );
  }

  /**
   * Search the developer index
   *
   * @returns Ranked developer results with matched passages.
   *
   * @throws {@link Developer.DeveloperSearchPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  developerSearchPost(
    request: Developer.DeveloperSearchPostRequest,
    options?: RequestOptions,
  ): ApiPromise<DeveloperSearchResponse, Developer.DeveloperSearchPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search/developer"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: searchDeveloperRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: developerSearchResponseInternalSchema },
        errorFactory: Developer.DeveloperSearchPostError,
      },
      options,
    );
  }
}

export namespace Developer {
  export type DeveloperSearchRequest = {
    /** Natural-language question or search phrase. */
    query: string;
    /** Number of ranked results to return. @default 10 */
    k?: number;
    /**
     * Result kinds to search. Defaults to all four. Accepts a repeated parameter
     * (`types=issue&types=pull_request`) or one comma-separated value (`types=issue,pull_request`).
     */
    types?: TypesDoc[];
    /**
     * Repository slugs to scope the repository half of the index to, such as `firecrawl/firecrawl`.
     * Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with
     * `sources`, the two halves are combined rather than intersected, so matching results come back
     * from either. Returns 400 when no repository type is in `types`, reporting that `repos` cannot
     * match any requested type and that you should add repository types or drop `repos`.
     */
    repos?: string[];
    /**
     * Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc`
     * type only. Not a fixed enum: ids reflect the documentation sites in the index and the set
     * grows over time, so confirm an id resolves by sending it and reading the `sources` array on
     * the response. Returns 400 with `sources cannot match any requested type; add doc or drop
     * sources` when `doc` is not in `types`.
     */
    sources?: string[];
    /** Set to `only` to limit the search to indexed agent-skill files. */
    skills?: Skills;
    /** Matched passages to return per result. @default 1 */
    passages?: number;
    /**
     * Repository primary language, such as `Rust`. Applies to repository results only; sending it
     * with no `sources` scope returns no `doc` results. See [how the repository filters scope a
     * search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).
     */
    language?: string;
    /**
     * Repository topic, such as `async`. Applies to repository results only; sending it with no
     * `sources` scope returns no `doc` results.
     */
    topic?: string;
    /**
     * Repository license, such as `MIT`. Applies to repository results only; sending it with no
     * `sources` scope returns no `doc` results.
     */
    license?: string;
    /**
     * Lower bound on repository stars. Applies to repository results only; sending it with no
     * `sources` scope returns no `doc` results.
     */
    minStars?: number;
    /**
     * Upper bound on repository stars. Applies to repository results only; sending it with no
     * `sources` scope returns no `doc` results.
     */
    maxStars?: number;
    /**
     * Include or exclude archived repositories. Applies to repository results only; sending it with
     * no `sources` scope returns no `doc` results.
     */
    archived?: boolean;
    /**
     * Include or exclude forks. Applies to repository results only; sending it with no `sources`
     * scope returns no `doc` results.
     */
    fork?: boolean;
  };

  export const developerSearchRequestSchema: Schema<DeveloperSearchRequest> = s.lazySchema(() =>
    s.object<DeveloperSearchRequest>({
      query: s.string().check(s.minLength(1)),
      k: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      types: s.optional(s.array(s.lazy(() => typesDocSchema))),
      repos: s.optional(s.array(s.string())),
      sources: s.optional(s.array(s.string().check(s.minLength(1), s.maxLength(512))).check(s.maxLength(20))),
      skills: s.optional(s.lazy(() => skillsSchema)),
      passages: s.defaulted(s.int().check(s.gte(1), s.lte(5)), 1),
      language: s.optional(s.string()),
      topic: s.optional(s.string()),
      license: s.optional(s.string()),
      minStars: s.optional(s.int().check(s.gte(0))),
      maxStars: s.optional(s.int().check(s.gte(0))),
      archived: s.optional(s.boolean()),
      fork: s.optional(s.boolean()),
    }),
  );

  export class DeveloperSearchError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeveloperSearchError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeveloperSearchPostRequest = {
    body: SearchDeveloperRequest;
  };

  export class DeveloperSearchPostError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeveloperSearchPostError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
