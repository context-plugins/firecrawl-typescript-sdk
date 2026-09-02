import { s, type Schema } from "../core/index.js";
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
