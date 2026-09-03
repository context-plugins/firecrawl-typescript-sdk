import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import {
  teamCreditUsageHistoricalResponseSchema,
  type TeamCreditUsageHistoricalResponse,
} from "../models/team-credit-usage-historical-response.js";
import {
  teamCreditUsageHistorical500Error1Schema,
  type TeamCreditUsageHistorical500Error1,
} from "../models/team-credit-usage-historical500-error1.js";
import {
  teamCreditUsageResponseSchema,
  type TeamCreditUsageResponse,
} from "../models/team-credit-usage-response.js";
import {
  teamCreditUsage404Error1Schema,
  type TeamCreditUsage404Error1,
} from "../models/team-credit-usage404-error1.js";
import {
  teamCreditUsage500Error1Schema,
  type TeamCreditUsage500Error1,
} from "../models/team-credit-usage500-error1.js";
import {
  teamTokenUsageHistoricalResponseSchema,
  type TeamTokenUsageHistoricalResponse,
} from "../models/team-token-usage-historical-response.js";
import {
  teamTokenUsageHistorical500Error1Schema,
  type TeamTokenUsageHistorical500Error1,
} from "../models/team-token-usage-historical500-error1.js";
import {
  teamTokenUsageResponseSchema,
  type TeamTokenUsageResponse,
} from "../models/team-token-usage-response.js";
import {
  teamTokenUsage404Error1Schema,
  type TeamTokenUsage404Error1,
} from "../models/team-token-usage404-error1.js";
import {
  teamTokenUsage500Error1Schema,
  type TeamTokenUsage500Error1,
} from "../models/team-token-usage500-error1.js";
import type { Servers } from "../servers.js";

export class Billing {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  getCreditUsage(options?: RequestOptions): ApiPromise<TeamCreditUsageResponse, Billing.GetCreditUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/team/credit-usage"),
        auth: this.#auth.bearerAuth,
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamCreditUsageResponseSchema },
        errorFactory: Billing.GetCreditUsageError,
      },
      options,
    );
  }

  getHistoricalCreditUsage(
    request: Billing.GetHistoricalCreditUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<TeamCreditUsageHistoricalResponse, Billing.GetHistoricalCreditUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/team/credit-usage/historical"),
        auth: this.#auth.bearerAuth,
        query: [{ name: "byApiKey", value: request.byApiKey, schema: s.defaulted(s.boolean(), false) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamCreditUsageHistoricalResponseSchema },
        errorFactory: Billing.GetHistoricalCreditUsageError,
      },
      options,
    );
  }

  getHistoricalTokenUsage(
    request: Billing.GetHistoricalTokenUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<TeamTokenUsageHistoricalResponse, Billing.GetHistoricalTokenUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/team/token-usage/historical"),
        auth: this.#auth.bearerAuth,
        query: [{ name: "byApiKey", value: request.byApiKey, schema: s.defaulted(s.boolean(), false) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamTokenUsageHistoricalResponseSchema },
        errorFactory: Billing.GetHistoricalTokenUsageError,
      },
      options,
    );
  }

  getTokenUsage(options?: RequestOptions): ApiPromise<TeamTokenUsageResponse, Billing.GetTokenUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/team/token-usage"),
        auth: this.#auth.bearerAuth,
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: teamTokenUsageResponseSchema },
        errorFactory: Billing.GetTokenUsageError,
      },
      options,
    );
  }
}

export namespace Billing {
  export class GetCreditUsageError extends ResponseError<
    | Declared<"teamCreditUsage404Error1", TeamCreditUsage404Error1>
    | Declared<"teamCreditUsage500Error1", TeamCreditUsage500Error1>
  > {
    static readonly errors: ErrorDecoders<GetCreditUsageError> = [
      {
        on: 404,
        kind: "teamCreditUsage404Error1",
        decode: { kind: "json", schema: teamCreditUsage404Error1Schema },
      },
      {
        on: 500,
        kind: "teamCreditUsage500Error1",
        decode: { kind: "json", schema: teamCreditUsage500Error1Schema },
      },
    ];
  }

  export type GetHistoricalCreditUsageRequest = {
    byApiKey?: boolean;
  };

  export class GetHistoricalCreditUsageError extends ResponseError<
    Declared<"teamCreditUsageHistorical500Error1", TeamCreditUsageHistorical500Error1>
  > {
    static readonly errors: ErrorDecoders<GetHistoricalCreditUsageError> = [
      {
        on: 500,
        kind: "teamCreditUsageHistorical500Error1",
        decode: { kind: "json", schema: teamCreditUsageHistorical500Error1Schema },
      },
    ];
  }

  export type GetHistoricalTokenUsageRequest = {
    byApiKey?: boolean;
  };

  export class GetHistoricalTokenUsageError extends ResponseError<
    Declared<"teamTokenUsageHistorical500Error1", TeamTokenUsageHistorical500Error1>
  > {
    static readonly errors: ErrorDecoders<GetHistoricalTokenUsageError> = [
      {
        on: 500,
        kind: "teamTokenUsageHistorical500Error1",
        decode: { kind: "json", schema: teamTokenUsageHistorical500Error1Schema },
      },
    ];
  }

  export class GetTokenUsageError extends ResponseError<
    | Declared<"teamTokenUsage404Error1", TeamTokenUsage404Error1>
    | Declared<"teamTokenUsage500Error1", TeamTokenUsage500Error1>
  > {
    static readonly errors: ErrorDecoders<GetTokenUsageError> = [
      {
        on: 404,
        kind: "teamTokenUsage404Error1",
        decode: { kind: "json", schema: teamTokenUsage404Error1Schema },
      },
      {
        on: 500,
        kind: "teamTokenUsage500Error1",
        decode: { kind: "json", schema: teamTokenUsage500Error1Schema },
      },
    ];
  }
}
