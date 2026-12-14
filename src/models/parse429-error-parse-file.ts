import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Parse429ErrorParseFile = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parse429ErrorParseFileSchema: Schema<Parse429ErrorParseFile> = s.object<Parse429ErrorParseFile>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
