import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import {
  teamThreatProtectionRequestSchema,
  type TeamThreatProtectionRequest,
} from "../models/team-threat-protection-request.js";
import {
  teamThreatProtectionResponseSchema,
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

  getThreatProtection(
    options?: RequestOptions,
  ): ApiPromise<TeamThreatProtectionResponse, ThreatProtection.GetThreatProtectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/team/threat-protection"),
        auth: this.#auth.bearerAuth,
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamThreatProtectionResponseSchema },
        errorFactory: ThreatProtection.GetThreatProtectionError,
      },
      options,
    );
  }

  updateThreatProtection(
    request: ThreatProtection.UpdateThreatProtectionRequest,
    options?: RequestOptions,
  ): ApiPromise<TeamThreatProtectionResponse, ThreatProtection.UpdateThreatProtectionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        url: this.#servers.default("/team/threat-protection"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: teamThreatProtectionRequestSchema },
      },
      {
        success: { kind: "json", schema: teamThreatProtectionResponseSchema },
        errorFactory: ThreatProtection.UpdateThreatProtectionError,
      },
      options,
    );
  }
}

export namespace ThreatProtection {
  export class GetThreatProtectionError extends ResponseError<Declared<"error403", undefined>> {
    static readonly errors: ErrorDecoders<GetThreatProtectionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type UpdateThreatProtectionRequest = {
    body: TeamThreatProtectionRequest;
  };

  export class UpdateThreatProtectionError extends ResponseError<
    Declared<"error400", undefined> | Declared<"error403", undefined>
  > {
    static readonly errors: ErrorDecoders<UpdateThreatProtectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
