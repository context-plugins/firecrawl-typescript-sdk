import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Agent402Error1 = {
  error?: string;
};

export const agent402Error1Schema: Schema<Agent402Error1> = s.object<Agent402Error1>({
  error: s.optional(s.string()),
});
