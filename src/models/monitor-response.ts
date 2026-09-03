import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorSchema, type Monitor } from "./monitor.js";

export type MonitorResponse = {
  success?: boolean;
  data?: Monitor;
};

export const monitorResponseSchema: Schema<MonitorResponse> = s.object<MonitorResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => monitorSchema)),
});
