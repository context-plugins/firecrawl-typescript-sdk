import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Parse429Error1 = {
  error?: string;
};

export const parse429Error1Schema: Schema<Parse429Error1> = s.object<Parse429Error1>({
  error: s.optional(s.string()),
});
