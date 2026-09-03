import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamTokenUsage500Error1 = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage500Error1Schema: Schema<TeamTokenUsage500Error1> =
  s.object<TeamTokenUsage500Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
