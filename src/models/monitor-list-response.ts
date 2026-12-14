import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorInternalSchema, monitorSchema, type Monitor } from "./monitor.js";

export type MonitorListResponse = {
  success?: boolean;
  data?: Monitor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorListResponseProperties: s.Shape<MonitorListResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.array(s.lazy(() => monitorInternalSchema))),
};

export const monitorListResponseInternalSchema: Schema<MonitorListResponse> = s.object<MonitorListResponse>(
  monitorListResponseProperties,
  { additionalProperties: s.json() },
);

export const monitorListResponseSchema: Schema<MonitorListResponse> = s.lazySchema(() =>
  s.object<MonitorListResponse>(
    {
      ...monitorListResponseProperties,
      data: s.optional(s.array(s.lazy(() => monitorSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
