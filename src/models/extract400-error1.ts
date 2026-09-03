import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Extract400Error1 = {
  error?: string;
};

export const extract400Error1Schema: Schema<Extract400Error1> = s.object<Extract400Error1>({
  error: s.optional(s.string()),
});
