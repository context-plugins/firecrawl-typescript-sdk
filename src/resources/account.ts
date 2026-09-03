import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import { endpoint1Schema, type Endpoint1 } from "../models/endpoint1.js";
import { teamActivityResponseSchema, type TeamActivityResponse } from "../models/team-activity-response.js";
import type { Servers } from "../servers.js";

export class Account {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getActivity(
    request: Account.GetActivityRequest,
    options?: RequestOptions,
  ): ApiPromise<TeamActivityResponse, ResponseError> {
    return this.#rawClient.execute<TeamActivityResponse, ResponseError>(
      {
        method: "GET",
        url: this.#servers.default("/team/activity"),
        auth: this.#auth.bearerAuth,
        query: [
          { name: "endpoint", value: request.endpoint, schema: s.optional(s.lazy(() => endpoint1Schema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.number(), 50) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamActivityResponseSchema },
        errorFactory: ResponseError,
      },
      options,
    );
  }
}

export namespace Account {
  export type GetActivityRequest = {
    endpoint?: Endpoint1;
    limit?: number;
    cursor?: string;
  };
}
