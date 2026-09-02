import { s, type Schema } from "../core/index.js";

export type TeamCreditUsage404Error1 = {
  success?: boolean;
  error?: string;
};

export const teamCreditUsage404Error1Schema: Schema<TeamCreditUsage404Error1> =
  s.object<TeamCreditUsage404Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
