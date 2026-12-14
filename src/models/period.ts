import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Period = {
  /** Start date of the billing period */
  startDate?: Date;
  /** End date of the billing period */
  endDate?: Date;
  /** Name of the API key used for the billing period. null if byApiKey is false (default) */
  apiKey?: string | null;
  /** Total number of credits used in the billing period */
  totalCredits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const periodSchema: Schema<Period> = s.object<Period>(
  {
    startDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    apiKey: s.optionalNullable(s.string()),
    totalCredits: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
