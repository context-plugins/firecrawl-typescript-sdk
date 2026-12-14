import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorCheckSchema, type MonitorCheck } from "./monitor-check.js";

export type MonitorCheckListResponse = {
  success?: boolean;
  data?: MonitorCheck[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorCheckListResponseSchema: Schema<MonitorCheckListResponse> =
  s.object<MonitorCheckListResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => monitorCheckSchema))),
    },
    { additionalProperties: s.json() },
  );
