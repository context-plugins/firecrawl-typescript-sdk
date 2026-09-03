import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Agent429Error1 = {
  error?: string;
};

export const agent429Error1Schema: Schema<Agent429Error1> = s.object<Agent429Error1>({
  error: s.optional(s.string()),
});
