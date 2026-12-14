import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Source = {
  source?: string;
  indexed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    source: s.optional(s.string()),
    indexed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
