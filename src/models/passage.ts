import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Passage = {
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passageSchema: Schema<Passage> = s.object<Passage>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
