import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  interactExecuteRequestSchema,
  type InteractExecuteRequest,
} from "../models/interact-execute-request.js";
import {
  interactExecuteResponseSchema,
  type InteractExecuteResponse,
} from "../models/interact-execute-response.js";
import {
  interactExecute402Error1Schema,
  type InteractExecute402Error1,
} from "../models/interact-execute402-error1.js";
import { interactRequestSchema, type InteractRequest } from "../models/interact-request.js";
import { interactResponseSchema, type InteractResponse } from "../models/interact-response.js";
import { interactResponse1Schema, type InteractResponse1 } from "../models/interact-response1.js";
import { interactResponse2Schema, type InteractResponse2 } from "../models/interact-response2.js";
import { interact402Error1Schema, type Interact402Error1 } from "../models/interact402-error1.js";
import { status10Schema, type Status10 } from "../models/status10.js";
import type { Servers } from "../servers.js";

export class Interact {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create an interact session
   *
   * @returns Interact session created successfully
   *
   * @throws {@link Interact.CreateBrowserSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBrowserSession(
    request: Interact.CreateBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractResponse, Interact.CreateBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: interactRequestSchema },
      },
      {
        success: { kind: "json", schema: interactResponseSchema },
        errorFactory: Interact.CreateBrowserSessionError,
      },
      options,
    );
  }

  /**
   * Delete an interact session
   *
   * @returns Interact session deleted successfully
   *
   * @throws {@link Interact.DeleteBrowserSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBrowserSession(
    request: Interact.DeleteBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractResponse2, Interact.DeleteBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/interact/{sessionId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: interactResponse2Schema },
        errorFactory: Interact.DeleteBrowserSessionError,
      },
      options,
    );
  }

  /**
   * Execute code in an interact session
   *
   * @returns Code executed successfully
   *
   * @throws {@link Interact.ExecuteBrowserCodeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeBrowserCode(
    request: Interact.ExecuteBrowserCodeRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractExecuteResponse, Interact.ExecuteBrowserCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/interact/{sessionId}/execute"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: interactExecuteRequestSchema },
      },
      {
        success: { kind: "json", schema: interactExecuteResponseSchema },
        errorFactory: Interact.ExecuteBrowserCodeError,
      },
      options,
    );
  }

  /**
   * List interact sessions
   *
   * @returns List of interact sessions
   *
   * @throws {@link Interact.ListBrowserSessionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBrowserSessions(
    request: Interact.ListBrowserSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractResponse1, Interact.ListBrowserSessionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [{ name: "status", value: request.status, schema: s.optional(s.lazy(() => status10Schema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: interactResponse1Schema },
        errorFactory: Interact.ListBrowserSessionsError,
      },
      options,
    );
  }
}

export namespace Interact {
  export type CreateBrowserSessionRequest = {
    body: InteractRequest;
  };

  export class CreateBrowserSessionError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"interact402Error1", Interact402Error1>>;

    static readonly errors: ErrorDecoders<CreateBrowserSessionError> = [
      { on: 402, kind: "interact402Error1", decode: { kind: "json", schema: interact402Error1Schema } },
    ];
  }

  export type DeleteBrowserSessionRequest = {
    /** The interact session ID */
    sessionId: string;
  };

  export class DeleteBrowserSessionError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"interact402Error1", Interact402Error1>>;

    static readonly errors: ErrorDecoders<DeleteBrowserSessionError> = [
      { on: 402, kind: "interact402Error1", decode: { kind: "json", schema: interact402Error1Schema } },
    ];
  }

  export type ExecuteBrowserCodeRequest = {
    /** The interact session ID */
    sessionId: string;
    body: InteractExecuteRequest;
  };

  export class ExecuteBrowserCodeError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"interactExecute402Error1", InteractExecute402Error1>>;

    static readonly errors: ErrorDecoders<ExecuteBrowserCodeError> = [
      {
        on: 402,
        kind: "interactExecute402Error1",
        decode: { kind: "json", schema: interactExecute402Error1Schema },
      },
    ];
  }

  export type ListBrowserSessionsRequest = {
    /** Filter sessions by status */
    status?: Status10;
  };

  export class ListBrowserSessionsError extends ApiError {
    declare readonly payload: ErrorPayload<Declared<"interact402Error1", Interact402Error1>>;

    static readonly errors: ErrorDecoders<ListBrowserSessionsError> = [
      { on: 402, kind: "interact402Error1", decode: { kind: "json", schema: interact402Error1Schema } },
    ];
  }
}
