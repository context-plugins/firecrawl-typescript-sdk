import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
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

  createBrowserSession(
    request: Interact.CreateBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractResponse, Interact.CreateBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/interact"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: interactRequestSchema },
      },
      {
        success: { kind: "json", schema: interactResponseSchema },
        errorFactory: Interact.CreateBrowserSessionError,
      },
      options,
    );
  }

  deleteBrowserSession(
    request: Interact.DeleteBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractResponse2, Interact.DeleteBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        url: this.#servers.default("/interact/{sessionId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: interactResponse2Schema },
        errorFactory: Interact.DeleteBrowserSessionError,
      },
      options,
    );
  }

  executeBrowserCode(
    request: Interact.ExecuteBrowserCodeRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractExecuteResponse, Interact.ExecuteBrowserCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/interact/{sessionId}/execute"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: interactExecuteRequestSchema },
      },
      {
        success: { kind: "json", schema: interactExecuteResponseSchema },
        errorFactory: Interact.ExecuteBrowserCodeError,
      },
      options,
    );
  }

  listBrowserSessions(
    request: Interact.ListBrowserSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<InteractResponse1, Interact.ListBrowserSessionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/interact"),
        auth: this.#auth.bearerAuth,
        query: [{ name: "status", value: request.status, schema: s.optional(s.lazy(() => status10Schema)) }],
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

  export class CreateBrowserSessionError extends ResponseError<
    Declared<"interact402Error1", Interact402Error1>
  > {
    static readonly errors: ErrorDecoders<CreateBrowserSessionError> = [
      { on: 402, kind: "interact402Error1", decode: { kind: "json", schema: interact402Error1Schema } },
    ];
  }

  export type DeleteBrowserSessionRequest = {
    sessionId: string;
  };

  export class DeleteBrowserSessionError extends ResponseError<
    Declared<"interact402Error1", Interact402Error1>
  > {
    static readonly errors: ErrorDecoders<DeleteBrowserSessionError> = [
      { on: 402, kind: "interact402Error1", decode: { kind: "json", schema: interact402Error1Schema } },
    ];
  }

  export type ExecuteBrowserCodeRequest = {
    sessionId: string;
    body: InteractExecuteRequest;
  };

  export class ExecuteBrowserCodeError extends ResponseError<
    Declared<"interactExecute402Error1", InteractExecute402Error1>
  > {
    static readonly errors: ErrorDecoders<ExecuteBrowserCodeError> = [
      {
        on: 402,
        kind: "interactExecute402Error1",
        decode: { kind: "json", schema: interactExecute402Error1Schema },
      },
    ];
  }

  export type ListBrowserSessionsRequest = {
    status?: Status10;
  };

  export class ListBrowserSessionsError extends ResponseError<
    Declared<"interact402Error1", Interact402Error1>
  > {
    static readonly errors: ErrorDecoders<ListBrowserSessionsError> = [
      { on: 402, kind: "interact402Error1", decode: { kind: "json", schema: interact402Error1Schema } },
    ];
  }
}
