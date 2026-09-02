import { s, type Schema } from "../core/index.js";

export type ValuableSource = {
  url: string;
  reason?: string;
};

export const valuableSourceSchema: Schema<ValuableSource> = s.object<ValuableSource>({
  url: s.string(),
  reason: s.optional(s.string()),
});
