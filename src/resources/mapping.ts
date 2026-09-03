import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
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

  mapUrls(
    request: Mapping.MapUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<MapResponse, Mapping.MapUrlsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/map"),
        auth: this.#auth.bearerAuth,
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

  export class MapUrlsError extends ResponseError<
    | Declared<"map402Error1", Map402Error1>
    | Declared<"map429Error1", Map429Error1>
    | Declared<"map500Error1", Map500Error1>
  > {
    static readonly errors: ErrorDecoders<MapUrlsError> = [
      { on: 402, kind: "map402Error1", decode: { kind: "json", schema: map402Error1Schema } },
      { on: 429, kind: "map429Error1", decode: { kind: "json", schema: map429Error1Schema } },
      { on: 500, kind: "map500Error1", decode: { kind: "json", schema: map500Error1Schema } },
    ];
  }
}
