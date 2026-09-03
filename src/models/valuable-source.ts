import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ValuableSource = {
  url: string;
  reason?: string;
};

export const valuableSourceSchema: Schema<ValuableSource> = s.object<ValuableSource>({
  url: s.string(),
  reason: s.optional(s.string()),
});
