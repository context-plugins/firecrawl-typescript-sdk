import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Parse500ErrorParseFile = {
  success?: boolean;
  code?: string;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parse500ErrorParseFileSchema: Schema<Parse500ErrorParseFile> = s.object<Parse500ErrorParseFile>(
  {
    success: s.optional(s.boolean()),
    code: s.optional(s.string()),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
