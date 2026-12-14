import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JavascriptReturn = {
  type?: string;
  value?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const javascriptReturnSchema: Schema<JavascriptReturn> = s.object<JavascriptReturn>(
  {
    type: s.optional(s.string()),
    value: s.optional(s.unknown()),
  },
  { additionalProperties: s.json() },
);
