import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Search500Error1 = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const search500Error1Schema: Schema<Search500Error1> = s.object<Search500Error1>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
