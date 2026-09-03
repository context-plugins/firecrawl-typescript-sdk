import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import {
  developerSearchResponseSchema,
  type DeveloperSearchResponse,
} from "../models/developer-search-response.js";
import {
  searchDeveloperRequestSchema,
  type SearchDeveloperRequest,
} from "../models/search-developer-request.js";
import { skillsSchema, type Skills } from "../models/skills.js";
import { types1Schema, type Types1 } from "../models/types1.js";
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

  developerSearch(
    request: Developer.DeveloperSearchRequest,
    options?: RequestOptions,
  ): ApiPromise<DeveloperSearchResponse, Developer.DeveloperSearchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/search/developer"),
        auth: this.#auth.bearerAuth,
        query: [
          { name: "query", value: request.query, schema: s.string() },
          { name: "k", value: request.k, schema: s.defaulted(s.number(), 10) },
          { name: "types", value: request.types, schema: s.optional(s.array(s.lazy(() => types1Schema))) },
          { name: "repos", value: request.repos, schema: s.optional(s.array(s.string())) },
          { name: "sources", value: request.sources, schema: s.optional(s.array(s.string())) },
          { name: "skills", value: request.skills, schema: s.optional(s.lazy(() => skillsSchema)) },
          { name: "passages", value: request.passages, schema: s.defaulted(s.number(), 1) },
          { name: "language", value: request.language, schema: s.optional(s.string()) },
          { name: "topic", value: request.topic, schema: s.optional(s.string()) },
          { name: "license", value: request.license, schema: s.optional(s.string()) },
          { name: "min_stars", value: request.minStars, schema: s.optional(s.number()) },
          { name: "max_stars", value: request.maxStars, schema: s.optional(s.number()) },
          { name: "archived", value: request.archived, schema: s.optional(s.boolean()) },
          { name: "fork", value: request.fork, schema: s.optional(s.boolean()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: developerSearchResponseSchema },
        errorFactory: Developer.DeveloperSearchError,
      },
      options,
    );
  }

  developerSearchPost(
    request: Developer.DeveloperSearchPostRequest,
    options?: RequestOptions,
  ): ApiPromise<DeveloperSearchResponse, Developer.DeveloperSearchPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/search/developer"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: searchDeveloperRequestSchema },
      },
      {
        success: { kind: "json", schema: developerSearchResponseSchema },
        errorFactory: Developer.DeveloperSearchPostError,
      },
      options,
    );
  }
}

export namespace Developer {
  export type DeveloperSearchRequest = {
    query: string;
    k?: number;
    types?: Types1[];
    repos?: string[];
    sources?: string[];
    skills?: Skills;
    passages?: number;
    language?: string;
    topic?: string;
    license?: string;
    minStars?: number;
    maxStars?: number;
    archived?: boolean;
    fork?: boolean;
  };

  export class DeveloperSearchError extends ResponseError<
    | Declared<"error400", undefined>
    | Declared<"error401", undefined>
    | Declared<"error429", undefined>
    | Declared<"error500", undefined>
  > {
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

  export class DeveloperSearchPostError extends ResponseError<
    | Declared<"error400", undefined>
    | Declared<"error401", undefined>
    | Declared<"error429", undefined>
    | Declared<"error500", undefined>
  > {
    static readonly errors: ErrorDecoders<DeveloperSearchPostError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
