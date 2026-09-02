import { s, type Schema } from "../core/index.js";
import { data5Schema, type Data5 } from "./data5.js";

export type TeamCreditUsageResponse = {
  success?: boolean;
  data?: Data5;
};

export const teamCreditUsageResponseSchema: Schema<TeamCreditUsageResponse> =
  s.object<TeamCreditUsageResponse>({
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => data5Schema)),
  });
