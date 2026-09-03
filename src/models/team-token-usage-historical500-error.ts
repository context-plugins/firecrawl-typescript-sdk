import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamTokenUsageHistorical500Error = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsageHistorical500ErrorSchema: Schema<TeamTokenUsageHistorical500Error> =
  s.object<TeamTokenUsageHistorical500Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
