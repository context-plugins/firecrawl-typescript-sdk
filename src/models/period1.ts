import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Period1 = {
  /** Start date of the billing period */
  startDate?: Date;
  /** End date of the billing period */
  endDate?: Date;
  /** Name of the API key used for the billing period. null if byApiKey is false (default) */
  apiKey?: string | null;
  /** Total number of tokens used in the billing period */
  totalTokens?: number;
};

export const period1Schema: Schema<Period1> = s.object<Period1>({
  startDate: s.optional(s.dateTime()),
  endDate: s.optional(s.dateTime()),
  apiKey: s.optionalNullable(s.string()),
  totalTokens: s.optional(s.int()),
});
