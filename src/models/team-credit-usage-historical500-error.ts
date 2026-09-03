import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamCreditUsageHistorical500Error = {
  success?: boolean;
  error?: string;
};

export const teamCreditUsageHistorical500ErrorSchema: Schema<TeamCreditUsageHistorical500Error> =
  s.object<TeamCreditUsageHistorical500Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
