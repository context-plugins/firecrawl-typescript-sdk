import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Extract500Error1 = {
  error?: string;
};

export const extract500Error1Schema: Schema<Extract500Error1> = s.object<Extract500Error1>({
  error: s.optional(s.string()),
});
