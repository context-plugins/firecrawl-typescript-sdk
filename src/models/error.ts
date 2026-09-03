import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Error = {
  id?: string;
  timestamp?: string | null;
  url?: string;
  error?: string;
};

export const errorSchema: Schema<Error> = s.object<Error>({
  id: s.optional(s.string()),
  timestamp: s.optionalNullable(s.string()),
  url: s.optional(s.string()),
  error: s.optional(s.string()),
});
