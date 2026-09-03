import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError } from "../core/response-error.js";
import {
  teamQueueStatusResponseSchema,
  type TeamQueueStatusResponse,
} from "../models/team-queue-status-response.js";
import type { Servers } from "../servers.js";

export class Miscellaneous {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getQueueStatus(options?: RequestOptions): ApiPromise<TeamQueueStatusResponse, ResponseError> {
    return this.#rawClient.execute<TeamQueueStatusResponse, ResponseError>(
      {
        method: "GET",
        url: this.#servers.default("/team/queue-status"),
        auth: this.#auth.bearerAuth,
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamQueueStatusResponseSchema },
        errorFactory: ResponseError,
      },
      options,
    );
  }
}
