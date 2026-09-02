import { s, type Schema } from "../core/index.js";
import { monitorSchema, type Monitor } from "./monitor.js";

export type MonitorResponse = {
  success?: boolean;
  data?: Monitor;
};

export const monitorResponseSchema: Schema<MonitorResponse> = s.object<MonitorResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => monitorSchema)),
});
