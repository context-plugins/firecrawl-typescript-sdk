import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorCheckSchema, type MonitorCheck } from "./monitor-check.js";

export type MonitorRunResponse = {
  success?: boolean;
  id?: string;
  data?: MonitorCheck;
};

export const monitorRunResponseSchema: Schema<MonitorRunResponse> = s.object<MonitorRunResponse>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
  data: s.optional(s.lazy(() => monitorCheckSchema)),
});
