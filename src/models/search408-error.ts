import { s, type Schema } from "../core/index.js";

export type Search408Error = {
  success?: boolean;
  error?: string;
};

export const search408ErrorSchema: Schema<Search408Error> = s.object<Search408Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
