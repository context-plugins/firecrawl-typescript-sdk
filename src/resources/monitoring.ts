import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  monitorCheckDetailResponseInternalSchema,
  type MonitorCheckDetailResponse,
} from "../models/monitor-check-detail-response.js";
import {
  monitorCheckListResponseSchema,
  type MonitorCheckListResponse,
} from "../models/monitor-check-list-response.js";
import {
  monitorCreateRequestInternalSchema,
  type MonitorCreateRequest,
} from "../models/monitor-create-request.js";
import {
  monitorListResponseInternalSchema,
  type MonitorListResponse,
} from "../models/monitor-list-response.js";
import { monitorResponseInternalSchema, type MonitorResponse } from "../models/monitor-response.js";
import { monitorRunResponseSchema, type MonitorRunResponse } from "../models/monitor-run-response.js";
import {
  monitorUpdateRequestInternalSchema,
  type MonitorUpdateRequest,
} from "../models/monitor-update-request.js";
import { statusQueuedSchema, type StatusQueued } from "../models/status-queued.js";
import { statusSameSchema, type StatusSame } from "../models/status-same.js";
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

  /**
   * Create a monitor
   *
   * @returns Monitor created
   *
   * @throws {@link Monitoring.CreateMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMonitor(
    request: Monitoring.CreateMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorResponse, Monitoring.CreateMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/monitor"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: monitorCreateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: monitorResponseInternalSchema },
        errorFactory: Monitoring.CreateMonitorError,
      },
      options,
    );
  }

  /**
   * Delete a monitor
   *
   * @returns Monitor deleted
   *
   * @throws {@link Monitoring.DeleteMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMonitor(
    request: Monitoring.DeleteMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<SuccessResponse, Monitoring.DeleteMonitorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/monitor/{monitorId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: successResponseSchema },
        errorFactory: Monitoring.DeleteMonitorError,
      },
      options,
    );
  }

  /**
   * Get a monitor
   *
   * @returns Monitor details
   *
   * @throws {@link Monitoring.GetMonitorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMonitor(
    request: Monitoring.GetMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorResponse, Monitoring.GetMonitorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/monitor/{monitorId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorResponseInternalSchema },
        errorFactory: Monitoring.GetMonitorError,
      },
      options,
    );
  }

  /**
   * Get a monitor check
   *
   * @returns Monitor check details
   *
   * @throws {@link Monitoring.GetMonitorCheckError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMonitorCheck(
    request: Monitoring.GetMonitorCheckRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorCheckDetailResponse, Monitoring.GetMonitorCheckError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/monitor/{monitorId}/checks/{checkId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "monitorId", value: request.monitorId, schema: s.string() },
          { name: "checkId", value: request.checkId, schema: s.string() },
        ],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "skip", value: request.skip, schema: s.defaulted(s.int(), 0) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusSameSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorCheckDetailResponseInternalSchema },
        errorFactory: Monitoring.GetMonitorCheckError,
      },
      options,
    );
  }

  /**
   * List monitor checks
   *
   * @returns Monitor checks
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMonitorChecks(
    request: Monitoring.ListMonitorChecksRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorCheckListResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/monitor/{monitorId}/checks"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusQueuedSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorCheckListResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List monitors
   *
   * @returns List of monitors
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMonitors(
    request: Monitoring.ListMonitorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<MonitorListResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/monitor"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 25) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorListResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Run a monitor
   *
   * @returns Monitor check queued
   *
   * @throws {@link Monitoring.RunMonitorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runMonitor(
    request: Monitoring.RunMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorRunResponse, Monitoring.RunMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/monitor/{monitorId}/run"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: monitorRunResponseSchema },
        errorFactory: Monitoring.RunMonitorError,
      },
      options,
    );
  }

  /**
   * Update a monitor
   *
   * @returns Monitor updated
   *
   * @throws {@link Monitoring.UpdateMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link FirecrawlApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMonitor(
    request: Monitoring.UpdateMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<MonitorResponse, Monitoring.UpdateMonitorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/monitor/{monitorId}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: monitorUpdateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: monitorResponseInternalSchema },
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

  export class CreateMonitorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateMonitorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMonitorRequest = {
    /** The monitor ID */
    monitorId: string;
  };

  export class DeleteMonitorError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMonitorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetMonitorRequest = {
    /** The monitor ID */
    monitorId: string;
  };

  export class GetMonitorError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMonitorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetMonitorCheckRequest = {
    /** The monitor ID */
    monitorId: string;
    /** The monitor check ID */
    checkId: string;
    /** @default 25 */
    limit?: number;
    /**
     * Number of page results to skip. Use the `next` URL from the previous response for pagination.
     *
     * @default 0
     */
    skip?: number;
    status?: StatusSame;
  };

  export const getMonitorCheckRequestSchema: Schema<GetMonitorCheckRequest> = s.lazySchema(() =>
    s.object<GetMonitorCheckRequest>({
      monitorId: s.string(),
      checkId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      skip: s.defaulted(s.int().check(s.gte(0)), 0),
      status: s.optional(s.lazy(() => statusSameSchema)),
    }),
  );

  export class GetMonitorCheckError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMonitorCheckError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListMonitorChecksRequest = {
    /** The monitor ID */
    monitorId: string;
    /** @default 25 */
    limit?: number;
    /** @default 0 */
    offset?: number;
    /** Filter checks by status. */
    status?: StatusQueued;
  };

  export const listMonitorChecksRequestSchema: Schema<ListMonitorChecksRequest> = s.lazySchema(() =>
    s.object<ListMonitorChecksRequest>({
      monitorId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
      status: s.optional(s.lazy(() => statusQueuedSchema)),
    }),
  );

  export type ListMonitorsRequest = {
    /** @default 25 */
    limit?: number;
    /** @default 0 */
    offset?: number;
  };

  export const listMonitorsRequestSchema: Schema<ListMonitorsRequest> = s.lazySchema(() =>
    s.object<ListMonitorsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 25),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export type RunMonitorRequest = {
    /** The monitor ID */
    monitorId: string;
  };

  export class RunMonitorError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RunMonitorError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type UpdateMonitorRequest = {
    /** The monitor ID */
    monitorId: string;
    body: MonitorUpdateRequest;
  };

  export class UpdateMonitorError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMonitorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
