import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Parse402ErrorParseFile = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parse402ErrorParseFileSchema: Schema<Parse402ErrorParseFile> = s.object<Parse402ErrorParseFile>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
