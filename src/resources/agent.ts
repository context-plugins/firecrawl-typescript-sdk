import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { agentRequestSchema, type AgentRequest } from "../models/agent-request.js";
import { agentResponseSchema, type AgentResponse } from "../models/agent-response.js";
import { agentResponse1Schema, type AgentResponse1 } from "../models/agent-response1.js";
import { agent402Error1Schema, type Agent402Error1 } from "../models/agent402-error1.js";
import { agent429Error1Schema, type Agent429Error1 } from "../models/agent429-error1.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import type { Servers } from "../servers.js";

export class Agent {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel an agent job
   *
   * @returns Agent job cancelled successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelAgent(
    request: Agent.CancelAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/agent/{jobId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get the status of an agent job
   *
   * @returns Successful response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentStatus(
    request: Agent.GetAgentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentResponse1, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/agent/{jobId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agentResponse1Schema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Start an agent task for agentic data extraction
   *
   * @returns Agent task started successfully
   *
   * @throws {@link Agent.StartAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAgent(
    request: Agent.StartAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentResponse, Agent.StartAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/agent"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: agentRequestSchema },
      },
      {
        success: { kind: "json", schema: agentResponseSchema },
        errorFactory: Agent.StartAgentError,
      },
      options,
    );
  }
}

export namespace Agent {
  export type CancelAgentRequest = {
    /** The ID of the agent job */
    jobId: string;
  };

  export type GetAgentStatusRequest = {
    /** The ID of the agent job */
    jobId: string;
  };

  export type StartAgentRequest = {
    body: AgentRequest;
  };

  export class StartAgentError extends ApiError {
    declare readonly payload: ErrorPayload<
      Declared<"agent402Error1", Agent402Error1> | Declared<"agent429Error1", Agent429Error1>
    >;

    static readonly errors: ErrorDecoders<StartAgentError> = [
      { on: 402, kind: "agent402Error1", decode: { kind: "json", schema: agent402Error1Schema } },
      { on: 429, kind: "agent429Error1", decode: { kind: "json", schema: agent429Error1Schema } },
    ];
  }
}
