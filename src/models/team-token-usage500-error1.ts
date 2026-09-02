import { s, type Schema } from "../core/index.js";

export type TeamTokenUsage500Error1 = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage500Error1Schema: Schema<TeamTokenUsage500Error1> =
  s.object<TeamTokenUsage500Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
