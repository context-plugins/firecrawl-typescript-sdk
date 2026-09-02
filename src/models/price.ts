import { s, type Schema } from "../core/index.js";

export type Price = {
  amount: number;
  currency?: string;
  formatted?: string;
};

export const priceSchema: Schema<Price> = s.object<Price>({
  amount: s.number(),
  currency: s.optional(s.string()),
  formatted: s.optional(s.string()),
});
