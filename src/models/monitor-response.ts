import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorInternalSchema, monitorSchema, type Monitor } from "./monitor.js";

export type MonitorResponse = {
  success?: boolean;
  data?: Monitor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorResponseProperties: s.Shape<MonitorResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => monitorInternalSchema)),
};

export const monitorResponseInternalSchema: Schema<MonitorResponse> = s.object<MonitorResponse>(
  monitorResponseProperties,
  { additionalProperties: s.json() },
);

export const monitorResponseSchema: Schema<MonitorResponse> = s.lazySchema(() =>
  s.object<MonitorResponse>(
    {
      ...monitorResponseProperties,
      data: s.optional(s.lazy(() => monitorSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
