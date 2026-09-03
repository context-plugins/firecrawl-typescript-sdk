import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamTokenUsage500Error = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage500ErrorSchema: Schema<TeamTokenUsage500Error> = s.object<TeamTokenUsage500Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
