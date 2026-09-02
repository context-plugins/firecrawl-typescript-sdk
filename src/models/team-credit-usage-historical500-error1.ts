import { s, type Schema } from "../core/index.js";

export type TeamCreditUsageHistorical500Error1 = {
  success?: boolean;
  error?: string;
};

export const teamCreditUsageHistorical500Error1Schema: Schema<TeamCreditUsageHistorical500Error1> =
  s.object<TeamCreditUsageHistorical500Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
