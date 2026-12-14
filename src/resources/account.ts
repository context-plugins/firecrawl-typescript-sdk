import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { endpointGetActivitySchema, type EndpointGetActivity } from "../models/endpoint-get-activity.js";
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

  /**
   * List recent API activity
   *
   * @remarks
   * Lists your team's recent API activity from the last 24 hours. Returns metadata about each job
   * including the job ID, which can be used with the corresponding GET endpoint (e.g. GET
   * /crawl/{id}) to retrieve full results. Supports cursor-based pagination and filtering by
   * endpoint.
   *
   * @returns Successful response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getActivity(
    request: Account.GetActivityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TeamActivityResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/team/activity"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          {
            name: "endpoint",
            value: request.endpoint,
            schema: s.optional(s.lazy(() => endpointGetActivitySchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamActivityResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Account {
  export type GetActivityRequest = {
    /** Filter by endpoint */
    endpoint?: EndpointGetActivity;
    /** Maximum number of results per page @default 50 */
    limit?: number;
    /** Cursor for pagination. Use the cursor value from the previous response. */
    cursor?: string;
  };

  export const getActivityRequestSchema: Schema<GetActivityRequest> = s.lazySchema(() =>
    s.object<GetActivityRequest>({
      endpoint: s.optional(s.lazy(() => endpointGetActivitySchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      cursor: s.optional(s.string()),
    }),
  );
}
