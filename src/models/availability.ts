import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The availability of the variant. Always present on a variant. */
export type Availability = {
  /** Whether the variant is in stock. */
  inStock: boolean;
  /** Human-readable availability text (e.g. 'In Stock'). */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilitySchema: Schema<Availability> = s.object<Availability>(
  {
    inStock: s.boolean(),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
