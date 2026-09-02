import { s, type Schema } from "../core/index.js";

export type TeamCreditUsage500Error = {
  success?: boolean;
  error?: string;
};

export const teamCreditUsage500ErrorSchema: Schema<TeamCreditUsage500Error> =
  s.object<TeamCreditUsage500Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
