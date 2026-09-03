import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Parse402Error1 = {
  error?: string;
};

export const parse402Error1Schema: Schema<Parse402Error1> = s.object<Parse402Error1>({
  error: s.optional(s.string()),
});
