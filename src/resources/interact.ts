import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  interactExecuteRequestInternalSchema,
  type InteractExecuteRequest,
} from "../models/interact-execute-request.js";
import {
  interactExecuteResponseSchema,
  type InteractExecuteResponse,
} from "../models/interact-execute-response.js";
import {
  interactExecute402ErrorExecuteBrowserCodeSchema,
  type InteractExecute402ErrorExecuteBrowserCode,
} from "../models/interact-execute402-error-execute-browser-code.js";
import { interactRequestInternalSchema, type InteractRequest } from "../models/interact-request.js";
import {
  interactResponseDeleteBrowserSessionSchema,
  type InteractResponseDeleteBrowserSession,
} from "../models/interact-response-delete-browser-session.js";
import {
  interactResponseListBrowserSessionsSchema,
  type InteractResponseListBrowserSessions,
} from "../models/interact-response-list-browser-sessions.js";
import { interactResponseSchema, type InteractResponse } from "../models/interact-response.js";
import {
  interact402ErrorModelSchema,
  type Interact402ErrorModel,
} from "../models/interact402-error-model.js";
import { statusDestroyedSchema, type StatusDestroyed } from "../models/status-destroyed.js";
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
        body: { kind: "json", value: request.body, schema: interactRequestInternalSchema },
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
  ): ApiPromise<InteractResponseDeleteBrowserSession, Interact.DeleteBrowserSessionError> {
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
        success: { kind: "json", schema: interactResponseDeleteBrowserSessionSchema },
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
        body: { kind: "json", value: request.body, schema: interactExecuteRequestInternalSchema },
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
    request: Interact.ListBrowserSessionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<InteractResponseListBrowserSessions, Interact.ListBrowserSessionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/interact"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusDestroyedSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: interactResponseListBrowserSessionsSchema },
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
    declare readonly payload: Declared<"interact402ErrorModel", Interact402ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<CreateBrowserSessionError> = [
      {
        on: 402,
        kind: "interact402ErrorModel",
        decode: { kind: "json", schema: interact402ErrorModelSchema },
      },
    ];
  }

  export type DeleteBrowserSessionRequest = {
    /** The interact session ID */
    sessionId: string;
  };

  export class DeleteBrowserSessionError extends ApiError {
    declare readonly payload: Declared<"interact402ErrorModel", Interact402ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBrowserSessionError> = [
      {
        on: 402,
        kind: "interact402ErrorModel",
        decode: { kind: "json", schema: interact402ErrorModelSchema },
      },
    ];
  }

  export type ExecuteBrowserCodeRequest = {
    /** The interact session ID */
    sessionId: string;
    body: InteractExecuteRequest;
  };

  export class ExecuteBrowserCodeError extends ApiError {
    declare readonly payload:
      | Declared<"interactExecute402ErrorExecuteBrowserCode", InteractExecute402ErrorExecuteBrowserCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteBrowserCodeError> = [
      {
        on: 402,
        kind: "interactExecute402ErrorExecuteBrowserCode",
        decode: { kind: "json", schema: interactExecute402ErrorExecuteBrowserCodeSchema },
      },
    ];
  }

  export type ListBrowserSessionsRequest = {
    /** Filter sessions by status */
    status?: StatusDestroyed;
  };

  export class ListBrowserSessionsError extends ApiError {
    declare readonly payload: Declared<"interact402ErrorModel", Interact402ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<ListBrowserSessionsError> = [
      {
        on: 402,
        kind: "interact402ErrorModel",
        decode: { kind: "json", schema: interact402ErrorModelSchema },
      },
    ];
  }
}
