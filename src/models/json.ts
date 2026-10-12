import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type8Schema, type Type8 } from "./type8.js";

export type Json = {
  type: Type8;
  /**
   * The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).
   */
  schema?: Record<string, unknown>;
  /** The prompt to use for the JSON output */
  prompt?: string;
};

export const jsonSchema: Schema<Json> = s.object<Json>({
  type: type8Schema,
  schema: s.optional(s.record(s.string(), s.unknown())),
  prompt: s.optional(s.string()),
});
