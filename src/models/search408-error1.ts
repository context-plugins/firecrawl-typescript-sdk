import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Search408Error1 = {
  success?: boolean;
  error?: string;
};

export const search408Error1Schema: Schema<Search408Error1> = s.object<Search408Error1>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
