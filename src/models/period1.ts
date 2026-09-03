import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Period1 = {
  startDate?: Date;
  endDate?: Date;
  apiKey?: string | null;
  totalTokens?: number;
};

export const period1Schema: Schema<Period1> = s.object<Period1>({
  startDate: s.optional(s.dateTime()),
  endDate: s.optional(s.dateTime()),
  apiKey: s.optionalNullable(s.string()),
  totalTokens: s.optional(s.number()),
});
