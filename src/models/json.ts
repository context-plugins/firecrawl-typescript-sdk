import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeJsonSchema, type TypeJson } from "./type-json.js";

export type Json = {
  type: TypeJson;
  /**
   * The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).
   */
  schema?: Record<string, unknown>;
  /** The prompt to use for the JSON output */
  prompt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jsonSchema: Schema<Json> = s.object<Json>(
  {
    type: typeJsonSchema,
    schema: s.optional(s.record(s.string(), s.unknown())),
    prompt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
