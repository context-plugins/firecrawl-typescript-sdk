import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  feedbackErrorResponseSchema,
  type FeedbackErrorResponse,
} from "../models/feedback-error-response.js";
import { feedbackResponseSchema, type FeedbackResponse } from "../models/feedback-response.js";
import {
  searchFeedbackRequestSchema,
  type SearchFeedbackRequest,
} from "../models/search-feedback-request.js";
import { searchRequestSchema, type SearchRequest } from "../models/search-request.js";
import { searchResponseSchema, type SearchResponse } from "../models/search-response.js";
import { search408Error1Schema, type Search408Error1 } from "../models/search408-error1.js";
import { search500Error1Schema, type Search500Error1 } from "../models/search500-error1.js";
import type { Servers } from "../servers.js";

export class Search {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Search and optionally scrape search results
   *
   * @returns Successful response
   *
   * @throws {@link Search.SearchAndScrapeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchAndScrape(
    request: Search.SearchAndScrapeRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchResponse, Search.SearchAndScrapeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: searchRequestSchema },
      },
      {
        success: { kind: "json", schema: searchResponseSchema },
        errorFactory: Search.SearchAndScrapeError,
      },
      options,
    );
  }

  /**
   * Submit feedback for a search job
   *
   * @returns Feedback recorded
   *
   * @throws {@link Search.SubmitSearchFeedbackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitSearchFeedback(
    request: Search.SubmitSearchFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<FeedbackResponse, Search.SubmitSearchFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search/{jobId}/feedback"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: searchFeedbackRequestSchema },
      },
      {
        success: { kind: "json", schema: feedbackResponseSchema },
        errorFactory: Search.SubmitSearchFeedbackError,
      },
      options,
    );
  }
}

export namespace Search {
  export type SearchAndScrapeRequest = {
    body: SearchRequest;
  };

  export class SearchAndScrapeError extends ApiError {
    declare readonly payload: ErrorPayload<
      Declared<"search408Error1", Search408Error1> | Declared<"search500Error1", Search500Error1>
    >;

    static readonly errors: ErrorDecoders<SearchAndScrapeError> = [
      { on: 408, kind: "search408Error1", decode: { kind: "json", schema: search408Error1Schema } },
      { on: 500, kind: "search500Error1", decode: { kind: "json", schema: search500Error1Schema } },
    ];
  }

  export type SubmitSearchFeedbackRequest = {
    /** Search job id returned by /search. */
    jobId: string;
    body: SearchFeedbackRequest;
  };

  export class SubmitSearchFeedbackError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"feedbackErrorResponse", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse2", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse3", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse4", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse5", FeedbackErrorResponse>
    >;

    static readonly errors: ErrorDecoders<SubmitSearchFeedbackError> = [
      {
        on: 400,
        kind: "feedbackErrorResponse",
        decode: { kind: "json", schema: feedbackErrorResponseSchema },
      },
      {
        on: 403,
        kind: "feedbackErrorResponse2",
        decode: { kind: "json", schema: feedbackErrorResponseSchema },
      },
      {
        on: 404,
        kind: "feedbackErrorResponse3",
        decode: { kind: "json", schema: feedbackErrorResponseSchema },
      },
      {
        on: 409,
        kind: "feedbackErrorResponse4",
        decode: { kind: "json", schema: feedbackErrorResponseSchema },
      },
      {
        on: 500,
        kind: "feedbackErrorResponse5",
        decode: { kind: "json", schema: feedbackErrorResponseSchema },
      },
    ];
  }
}
