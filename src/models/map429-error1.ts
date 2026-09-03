import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Map429Error1 = {
  error?: string;
};

export const map429Error1Schema: Schema<Map429Error1> = s.object<Map429Error1>({
  error: s.optional(s.string()),
});
