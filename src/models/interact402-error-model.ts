import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Interact402ErrorModel = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interact402ErrorModelSchema: Schema<Interact402ErrorModel> = s.object<Interact402ErrorModel>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
