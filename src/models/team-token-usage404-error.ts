import { s, type Schema } from "../core/index.js";

export type TeamTokenUsage404Error = {
  success?: boolean;
  error?: string;
};

export const teamTokenUsage404ErrorSchema: Schema<TeamTokenUsage404Error> = s.object<TeamTokenUsage404Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
