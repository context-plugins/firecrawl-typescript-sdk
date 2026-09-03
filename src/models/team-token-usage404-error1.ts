import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamTokenUsage404Error1 = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage404Error1Schema: Schema<TeamTokenUsage404Error1> =
  s.object<TeamTokenUsage404Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
