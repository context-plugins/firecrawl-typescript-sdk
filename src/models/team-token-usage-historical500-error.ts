import { s, type Schema } from "../core/index.js";

export type TeamTokenUsageHistorical500Error = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsageHistorical500ErrorSchema: Schema<TeamTokenUsageHistorical500Error> =
  s.object<TeamTokenUsageHistorical500Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
