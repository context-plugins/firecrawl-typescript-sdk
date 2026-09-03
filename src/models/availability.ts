import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Availability = {
  inStock: boolean;
  text?: string;
};

export const availabilitySchema: Schema<Availability> = s.object<Availability>({
  inStock: s.boolean(),
  text: s.optional(s.string()),
});
