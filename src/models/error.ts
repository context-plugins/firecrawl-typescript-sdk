import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Error = {
  id?: string;
  /** ISO timestamp of failure */
  timestamp?: string | null;
  /** Scraped URL */
  url?: string;
  /** Error message */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorSchema: Schema<Error> = s.object<Error>(
  {
    id: s.optional(s.string()),
    timestamp: s.optionalNullable(s.string()),
    url: s.optional(s.string()),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
