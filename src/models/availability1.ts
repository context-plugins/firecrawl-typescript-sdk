import { s, type Schema } from "../core/index.js";

export type Availability1 = {
  inStock: boolean;
  text?: string | null;
};

export const availability1Schema: Schema<Availability1> = s.object<Availability1>({
  inStock: s.boolean(),
  text: s.optionalNullable(s.string()),
});
