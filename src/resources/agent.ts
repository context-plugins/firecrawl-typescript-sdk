import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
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

  cancelAgent(
    request: Agent.CancelAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, ResponseError> {
    return this.#rawClient.execute<SuccessResponse, ResponseError>(
      {
        method: "DELETE",
        url: this.#servers.default("/agent/{jobId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: ResponseError,
      },
      options,
    );
  }

  getAgentStatus(
    request: Agent.GetAgentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentResponse1, ResponseError> {
    return this.#rawClient.execute<AgentResponse1, ResponseError>(
      {
        method: "GET",
        url: this.#servers.default("/agent/{jobId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agentResponse1Schema },
        errorFactory: ResponseError,
      },
      options,
    );
  }

  startAgent(
    request: Agent.StartAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentResponse, Agent.StartAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/agent"),
        auth: this.#auth.bearerAuth,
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
    jobId: string;
  };

  export type GetAgentStatusRequest = {
    jobId: string;
  };

  export type StartAgentRequest = {
    body: AgentRequest;
  };

  export class StartAgentError extends ResponseError<
    Declared<"agent402Error1", Agent402Error1> | Declared<"agent429Error1", Agent429Error1>
  > {
    static readonly errors: ErrorDecoders<StartAgentError> = [
      { on: 402, kind: "agent402Error1", decode: { kind: "json", schema: agent402Error1Schema } },
      { on: 429, kind: "agent429Error1", decode: { kind: "json", schema: agent429Error1Schema } },
    ];
  }
}
