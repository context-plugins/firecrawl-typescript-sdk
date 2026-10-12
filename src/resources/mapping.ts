import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type ErrorDecoders, type ErrorPayload } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { mapRequestSchema, type MapRequest } from "../models/map-request.js";
import { mapResponseSchema, type MapResponse } from "../models/map-response.js";
import { map402Error1Schema, type Map402Error1 } from "../models/map402-error1.js";
import { map429Error1Schema, type Map429Error1 } from "../models/map429-error1.js";
import { map500Error1Schema, type Map500Error1 } from "../models/map500-error1.js";
import type { Servers } from "../servers.js";

export class Mapping {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Map multiple URLs based on options
   *
   * @returns Successful response
   *
   * @throws {@link Mapping.MapUrlsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mapUrls(
    request: Mapping.MapUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<MapResponse, Mapping.MapUrlsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/map"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: mapRequestSchema },
      },
      {
        success: { kind: "json", schema: mapResponseSchema },
        errorFactory: Mapping.MapUrlsError,
      },
      options,
    );
  }
}

export namespace Mapping {
  export type MapUrlsRequest = {
    body: MapRequest;
  };

  export class MapUrlsError extends ApiError {
    declare readonly payload: ErrorPayload<
      | Declared<"map402Error1", Map402Error1>
      | Declared<"map429Error1", Map429Error1>
      | Declared<"map500Error1", Map500Error1>
    >;

    static readonly errors: ErrorDecoders<MapUrlsError> = [
      { on: 402, kind: "map402Error1", decode: { kind: "json", schema: map402Error1Schema } },
      { on: 429, kind: "map429Error1", decode: { kind: "json", schema: map429Error1Schema } },
      { on: 500, kind: "map500Error1", decode: { kind: "json", schema: map500Error1Schema } },
    ];
  }
}
