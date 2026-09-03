import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Json = {
  type: "json";
  schema?: Record<string, unknown>;
  prompt?: string;
};

export const jsonSchema: Schema<Json> = s.object<Json>({
  type: s.literal("json"),
  schema: s.optional(s.record(s.string(), s.unknown())),
  prompt: s.optional(s.string()),
});
