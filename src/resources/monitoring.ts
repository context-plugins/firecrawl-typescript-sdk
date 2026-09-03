import type { AuthSchemes } from "../auth-schemes.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "../core/response-error.js";
import * as s from "../core/validation/index.js";
import {
  monitorCheckDetailResponseSchema,
  type MonitorCheckDetailResponse,
} from "../models/monitor-check-detail-response.js";
import {
  monitorCheckListResponseSchema,
  type MonitorCheckListResponse,
} from "../models/monitor-check-list-response.js";
import { monitorCreateRequestSchema, type MonitorCreateRequest } from "../models/monitor-create-request.js";
import { monitorListResponseSchema, type MonitorListResponse } from "../models/monitor-list-response.js";
import { monitorResponseSchema, type MonitorResponse } from "../models/monitor-response.js";
import { monitorRunResponseSchema, type MonitorRunResponse } from "../models/monitor-run-response.js";
import { monitorUpdateRequestSchema, type MonitorUpdateRequest } from "../models/monitor-update-request.js";
import { status2Schema, type Status2 } from "../models/status2.js";
import { status3Schema, type Status3 } from "../models/status3.js";
import { successResponseSchema, type SuccessResponse } from "../models/success-response.js";
import type { Servers } from "../servers.js";

export class Monitoring {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  createMonitor(
    request: Monitoring.CreateMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorResponse, Monitoring.CreateMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/monitor"),
        auth: this.#auth.bearerAuth,
        body: { kind: "json", value: request.body, schema: monitorCreateRequestSchema },
      },
      {
        success: { kind: "json", schema: monitorResponseSchema },
        errorFactory: Monitoring.CreateMonitorError,
      },
      options,
    );
  }

  deleteMonitor(
    request: Monitoring.DeleteMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Monitoring.DeleteMonitorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        url: this.#servers.default("/monitor/{monitorId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Monitoring.DeleteMonitorError,
      },
      options,
    );
  }

  getMonitor(
    request: Monitoring.GetMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorResponse, Monitoring.GetMonitorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/monitor/{monitorId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorResponseSchema },
        errorFactory: Monitoring.GetMonitorError,
      },
      options,
    );
  }

  getMonitorCheck(
    request: Monitoring.GetMonitorCheckRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorCheckDetailResponse, Monitoring.GetMonitorCheckError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/monitor/{monitorId}/checks/{checkId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "monitorId", value: request.monitorId, schema: s.string() },
          { name: "checkId", value: request.checkId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.number(), 25) },
          { name: "skip", value: request.skip, schema: s.defaulted(s.number(), 0) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => status3Schema)) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorCheckDetailResponseSchema },
        errorFactory: Monitoring.GetMonitorCheckError,
      },
      options,
    );
  }

  listMonitorChecks(
    request: Monitoring.ListMonitorChecksRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorCheckListResponse, ResponseError> {
    return this.#rawClient.execute<MonitorCheckListResponse, ResponseError>(
      {
        method: "GET",
        url: this.#servers.default("/monitor/{monitorId}/checks"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.number(), 25) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.number(), 0) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => status2Schema)) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorCheckListResponseSchema },
        errorFactory: ResponseError,
      },
      options,
    );
  }

  listMonitors(
    request: Monitoring.ListMonitorsRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorListResponse, ResponseError> {
    return this.#rawClient.execute<MonitorListResponse, ResponseError>(
      {
        method: "GET",
        url: this.#servers.default("/monitor"),
        auth: this.#auth.bearerAuth,
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.number(), 25) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.number(), 0) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorListResponseSchema },
        errorFactory: ResponseError,
      },
      options,
    );
  }

  runMonitor(
    request: Monitoring.RunMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorRunResponse, Monitoring.RunMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        url: this.#servers.default("/monitor/{monitorId}/run"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorRunResponseSchema },
        errorFactory: Monitoring.RunMonitorError,
      },
      options,
    );
  }

  updateMonitor(
    request: Monitoring.UpdateMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorResponse, Monitoring.UpdateMonitorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        url: this.#servers.default("/monitor/{monitorId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        body: { kind: "json", value: request.body, schema: monitorUpdateRequestSchema },
      },
      {
        success: { kind: "json", schema: monitorResponseSchema },
        errorFactory: Monitoring.UpdateMonitorError,
      },
      options,
    );
  }
}

export namespace Monitoring {
  export type CreateMonitorRequest = {
    body: MonitorCreateRequest;
  };

  export class CreateMonitorError extends ResponseError<Declared<"error400", undefined>> {
    static readonly errors: ErrorDecoders<CreateMonitorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMonitorRequest = {
    monitorId: string;
  };

  export class DeleteMonitorError extends ResponseError<Declared<"error404", undefined>> {
    static readonly errors: ErrorDecoders<DeleteMonitorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetMonitorRequest = {
    monitorId: string;
  };

  export class GetMonitorError extends ResponseError<Declared<"error404", undefined>> {
    static readonly errors: ErrorDecoders<GetMonitorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetMonitorCheckRequest = {
    monitorId: string;
    checkId: string;
    limit?: number;
    skip?: number;
    status?: Status3;
  };

  export class GetMonitorCheckError extends ResponseError<Declared<"error404", undefined>> {
    static readonly errors: ErrorDecoders<GetMonitorCheckError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListMonitorChecksRequest = {
    monitorId: string;
    limit?: number;
    offset?: number;
    status?: Status2;
  };

  export type ListMonitorsRequest = {
    limit?: number;
    offset?: number;
  };

  export type RunMonitorRequest = {
    monitorId: string;
  };

  export class RunMonitorError extends ResponseError<Declared<"error409", undefined>> {
    static readonly errors: ErrorDecoders<RunMonitorError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type UpdateMonitorRequest = {
    monitorId: string;
    body: MonitorUpdateRequest;
  };

  export class UpdateMonitorError extends ResponseError<Declared<"error404", undefined>> {
    static readonly errors: ErrorDecoders<UpdateMonitorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
