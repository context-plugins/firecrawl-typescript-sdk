import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Search408Error = {
  success?: boolean;
  error?: string;
};

export const search408ErrorSchema: Schema<Search408Error> = s.object<Search408Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
