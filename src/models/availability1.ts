import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Availability1 = {
  inStock: boolean;
  text?: string | null;
};

export const availability1Schema: Schema<Availability1> = s.object<Availability1>({
  inStock: s.boolean(),
  text: s.optionalNullable(s.string()),
});
