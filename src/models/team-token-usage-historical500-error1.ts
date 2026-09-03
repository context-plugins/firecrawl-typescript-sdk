import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamTokenUsageHistorical500Error1 = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsageHistorical500Error1Schema: Schema<TeamTokenUsageHistorical500Error1> =
  s.object<TeamTokenUsageHistorical500Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
