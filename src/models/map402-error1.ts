import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Map402Error1 = {
  error?: string;
};

export const map402Error1Schema: Schema<Map402Error1> = s.object<Map402Error1>({
  error: s.optional(s.string()),
});
