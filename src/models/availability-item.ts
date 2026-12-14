import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The availability of the item. */
export type AvailabilityItem = {
  /** Whether the item is available. */
  inStock: boolean;
  /** Human-readable availability text. */
  text?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityItemSchema: Schema<AvailabilityItem> = s.object<AvailabilityItem>(
  {
    inStock: s.boolean(),
    text: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
