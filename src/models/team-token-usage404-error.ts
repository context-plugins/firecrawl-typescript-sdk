import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamTokenUsage404Error = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage404ErrorSchema: Schema<TeamTokenUsage404Error> = s.object<TeamTokenUsage404Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
