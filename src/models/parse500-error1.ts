import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Parse500Error1 = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const parse500Error1Schema: Schema<Parse500Error1> = s.object<Parse500Error1>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
