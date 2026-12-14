import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  teamThreatProtectionRequestInternalSchema,
  type TeamThreatProtectionRequest,
} from "../models/team-threat-protection-request.js";
import {
  teamThreatProtectionResponseInternalSchema,
  type TeamThreatProtectionResponse,
} from "../models/team-threat-protection-response.js";
import type { Servers } from "../servers.js";

export class ThreatProtection {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get the team's threat protection policy
   *
   * @returns Effective threat protection policy for the team's organization.
   *
   * @throws {@link ThreatProtection.GetThreatProtectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getThreatProtection(
    options?: RequestOptions,
  ): ApiPromise<TeamThreatProtectionResponse, ThreatProtection.GetThreatProtectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/team/threat-protection"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamThreatProtectionResponseInternalSchema },
        errorFactory: ThreatProtection.GetThreatProtectionError,
      },
      options,
    );
  }

  /**
   * Update the team's threat protection policy
   *
   * @remarks
   * Full-document update. Unspecified fields reset to defaults. Enterprise feature, team admins
   * only.
   *
   * @returns Effective threat protection policy for the team's organization.
   *
   * @throws {@link ThreatProtection.UpdateThreatProtectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateThreatProtection(
    request: ThreatProtection.UpdateThreatProtectionRequest,
    options?: RequestOptions,
  ): ApiPromise<TeamThreatProtectionResponse, ThreatProtection.UpdateThreatProtectionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/team/threat-protection"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: teamThreatProtectionRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: teamThreatProtectionResponseInternalSchema },
        errorFactory: ThreatProtection.UpdateThreatProtectionError,
      },
      options,
    );
  }
}

export namespace ThreatProtection {
  export class GetThreatProtectionError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetThreatProtectionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type UpdateThreatProtectionRequest = {
    body: TeamThreatProtectionRequest;
  };

  export class UpdateThreatProtectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThreatProtectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
