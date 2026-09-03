import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Agent402Error = {
  error?: string;
};

export const agent402ErrorSchema: Schema<Agent402Error> = s.object<Agent402Error>({
  error: s.optional(s.string()),
});
