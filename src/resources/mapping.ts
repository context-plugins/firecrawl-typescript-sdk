import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { mapRequestInternalSchema, type MapRequest } from "../models/map-request.js";
import { mapResponseInternalSchema, type MapResponse } from "../models/map-response.js";
import { map402ErrorMapUrlsSchema, type Map402ErrorMapUrls } from "../models/map402-error-map-urls.js";
import { map429ErrorMapUrlsSchema, type Map429ErrorMapUrls } from "../models/map429-error-map-urls.js";
import { map500ErrorMapUrlsSchema, type Map500ErrorMapUrls } from "../models/map500-error-map-urls.js";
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
        body: { kind: "json", value: request.body, schema: mapRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: mapResponseInternalSchema },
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
    declare readonly payload:
      | Declared<"map402ErrorMapUrls", Map402ErrorMapUrls>
      | Declared<"map429ErrorMapUrls", Map429ErrorMapUrls>
      | Declared<"map500ErrorMapUrls", Map500ErrorMapUrls>
      | Undeclared;

    static readonly errors: ErrorDecoders<MapUrlsError> = [
      { on: 402, kind: "map402ErrorMapUrls", decode: { kind: "json", schema: map402ErrorMapUrlsSchema } },
      { on: 429, kind: "map429ErrorMapUrls", decode: { kind: "json", schema: map429ErrorMapUrlsSchema } },
      { on: 500, kind: "map500ErrorMapUrls", decode: { kind: "json", schema: map500ErrorMapUrlsSchema } },
    ];
  }
}
