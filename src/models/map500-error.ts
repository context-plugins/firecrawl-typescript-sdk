import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Map500Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const map500ErrorSchema: Schema<Map500Error> = s.object<Map500Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
