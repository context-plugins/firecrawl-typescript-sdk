import { s, type Schema } from "../core/index.js";

export type Availability = {
  inStock: boolean;
  text?: string;
};

export const availabilitySchema: Schema<Availability> = s.object<Availability>({
  inStock: s.boolean(),
  text: s.optional(s.string()),
});
