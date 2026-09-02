import { s, type Schema } from "../core/index.js";

export type Search408Error1 = {
  success?: boolean;
  error?: string;
};

export const search408Error1Schema: Schema<Search408Error1> = s.object<Search408Error1>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
