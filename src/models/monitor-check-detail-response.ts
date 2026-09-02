import { s, type Schema } from "../core/index.js";
import { dataSchema, type Data } from "./data.js";

export type MonitorCheckDetailResponse = {
  success?: boolean;
  next?: string | null;
  data?: Data;
};

export const monitorCheckDetailResponseSchema: Schema<MonitorCheckDetailResponse> =
  s.object<MonitorCheckDetailResponse>({
    success: s.optional(s.boolean()),
    next: s.optionalNullable(s.string()),
    data: s.optional(s.lazy(() => dataSchema)),
  });
