import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The availability of the variant. Always present on a variant. */
export type Availability = {
  /** Whether the variant is in stock. */
  inStock: boolean;
  /** Human-readable availability text (e.g. 'In Stock'). */
  text?: string;
};

export const availabilitySchema: Schema<Availability> = s.object<Availability>({
  inStock: s.boolean(),
  text: s.optional(s.string()),
});
