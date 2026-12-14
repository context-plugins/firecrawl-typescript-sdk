import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Interact402Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interact402ErrorSchema: Schema<Interact402Error> = s.object<Interact402Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
