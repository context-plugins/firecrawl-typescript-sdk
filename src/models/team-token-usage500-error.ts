import { s, type Schema } from "../core/index.js";

export type TeamTokenUsage500Error = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage500ErrorSchema: Schema<TeamTokenUsage500Error> = s.object<TeamTokenUsage500Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
