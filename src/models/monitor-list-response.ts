import { s, type Schema } from "../core/index.js";
import { monitorSchema, type Monitor } from "./monitor.js";

export type MonitorListResponse = {
  success?: boolean;
  data?: Monitor[];
};

export const monitorListResponseSchema: Schema<MonitorListResponse> = s.object<MonitorListResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.array(s.lazy(() => monitorSchema))),
});
