import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import {
  endpointFeedbackRequestSchema,
  type EndpointFeedbackRequest,
} from "../models/endpoint-feedback-request.js";
import {
  feedbackErrorResponseSchema,
  type FeedbackErrorResponse,
} from "../models/feedback-error-response.js";
import { feedbackResponseSchema, type FeedbackResponse } from "../models/feedback-response.js";
import {
  searchFeedbackRequestSchema,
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

  submitEndpointFeedback(
    request: Feedback.SubmitEndpointFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<FeedbackResponse, Feedback.SubmitEndpointFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/feedback"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: endpointFeedbackRequestSchema },
      },
      {
        success: { kind: "json", schema: feedbackResponseSchema },
        errorFactory: Feedback.SubmitEndpointFeedbackError,
      },
      options,
    );
  }

  submitSearchFeedback(
    request: Feedback.SubmitSearchFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<FeedbackResponse, Feedback.SubmitSearchFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/search/{jobId}/feedback"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: searchFeedbackRequestSchema },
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

  export class SubmitEndpointFeedbackError extends ResponseError<
    | Declared<"feedbackErrorResponse", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse2", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse3", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse4", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse5", FeedbackErrorResponse>
  > {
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
    jobId: string;
    body: SearchFeedbackRequest;
  };

  export class SubmitSearchFeedbackError extends ResponseError<
    | Declared<"feedbackErrorResponse", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse2", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse3", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse4", FeedbackErrorResponse>
    | Declared<"feedbackErrorResponse5", FeedbackErrorResponse>
  > {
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
