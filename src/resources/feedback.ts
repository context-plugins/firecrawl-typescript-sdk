import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  endpointFeedbackRequestInternalSchema,
  type EndpointFeedbackRequest,
} from "../models/endpoint-feedback-request.js";
import {
  feedbackErrorResponseSchema,
  type FeedbackErrorResponse,
} from "../models/feedback-error-response.js";
import { feedbackResponseSchema, type FeedbackResponse } from "../models/feedback-response.js";
import {
  searchFeedbackRequestInternalSchema,
  type SearchFeedbackRequest,
} from "../models/search-feedback-request.js";
import type { Servers } from "../servers.js";

export class Feedback {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Submit feedback for a v2 job
   *
   * @returns Feedback recorded
   *
   * @throws {@link Feedback.SubmitEndpointFeedbackError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitEndpointFeedback(
    request: Feedback.SubmitEndpointFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<FeedbackResponse, Feedback.SubmitEndpointFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/feedback"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: endpointFeedbackRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: feedbackResponseSchema },
        errorFactory: Feedback.SubmitEndpointFeedbackError,
      },
      options,
    );
  }

  /**
   * Submit feedback for a search job
   *
   * @returns Feedback recorded
   *
   * @throws {@link Feedback.SubmitSearchFeedbackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitSearchFeedback(
    request: Feedback.SubmitSearchFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<FeedbackResponse, Feedback.SubmitSearchFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search/{jobId}/feedback"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: searchFeedbackRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: feedbackResponseSchema },
        errorFactory: Feedback.SubmitSearchFeedbackError,
      },
      options,
    );
  }
}

export namespace Feedback {
  export type SubmitEndpointFeedbackRequest = {
    body: EndpointFeedbackRequest;
  };

  export class SubmitEndpointFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"feedbackErrorResponse", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse2", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse3", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse4", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse5", FeedbackErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitEndpointFeedbackError> = [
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

  export type SubmitSearchFeedbackRequest = {
    /** Search job id returned by /search. */
    jobId: string;
    body: SearchFeedbackRequest;
  };

  export class SubmitSearchFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"feedbackErrorResponse", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse2", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse3", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse4", FeedbackErrorResponse>
      | Declared<"feedbackErrorResponse5", FeedbackErrorResponse>
      | Undeclared;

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
