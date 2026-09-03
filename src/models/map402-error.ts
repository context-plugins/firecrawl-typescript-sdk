import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Map402Error = {
  error?: string;
};

export const map402ErrorSchema: Schema<Map402Error> = s.object<Map402Error>({
  error: s.optional(s.string()),
});
