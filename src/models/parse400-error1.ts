import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Parse400Error1 = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const parse400Error1Schema: Schema<Parse400Error1> = s.object<Parse400Error1>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
