import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamCreditUsage404Error = {
  success?: boolean;
  error?: string;
};

export const teamCreditUsage404ErrorSchema: Schema<TeamCreditUsage404Error> =
  s.object<TeamCreditUsage404Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
