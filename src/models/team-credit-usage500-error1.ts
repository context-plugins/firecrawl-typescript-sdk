import { s, type Schema } from "../core/index.js";

export type TeamCreditUsage500Error1 = {
  success?: boolean;
  error?: string;
};

export const teamCreditUsage500Error1Schema: Schema<TeamCreditUsage500Error1> =
  s.object<TeamCreditUsage500Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
