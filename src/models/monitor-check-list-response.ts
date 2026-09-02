import { s, type Schema } from "../core/index.js";
import { monitorCheckSchema, type MonitorCheck } from "./monitor-check.js";

export type MonitorCheckListResponse = {
  success?: boolean;
  data?: MonitorCheck[];
};

export const monitorCheckListResponseSchema: Schema<MonitorCheckListResponse> =
  s.object<MonitorCheckListResponse>({
    success: s.optional(s.boolean()),
    data: s.optional(s.array(s.lazy(() => monitorCheckSchema))),
  });
