import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Period = {
  startDate?: Date;
  endDate?: Date;
  apiKey?: string | null;
  totalCredits?: number;
};

export const periodSchema: Schema<Period> = s.object<Period>({
  startDate: s.optional(s.dateTime()),
  endDate: s.optional(s.dateTime()),
  apiKey: s.optionalNullable(s.string()),
  totalCredits: s.optional(s.number()),
});
