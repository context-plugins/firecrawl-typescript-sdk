import { s, type Schema } from "../core/index.js";
import { periodSchema, type Period } from "./period.js";

export type TeamCreditUsageHistoricalResponse = {
  success?: boolean;
  periods?: Period[];
};

export const teamCreditUsageHistoricalResponseSchema: Schema<TeamCreditUsageHistoricalResponse> =
  s.object<TeamCreditUsageHistoricalResponse>({
    success: s.optional(s.boolean()),
    periods: s.optional(s.array(s.lazy(() => periodSchema))),
  });
