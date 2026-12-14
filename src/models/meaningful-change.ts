import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeMeaningfulChangeSchema, type TypeMeaningfulChange } from "./type-meaningful-change.js";

export type MeaningfulChange = {
  type?: TypeMeaningfulChange;
  before?: string | null;
  after?: string | null;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meaningfulChangeSchema: Schema<MeaningfulChange> = s.object<MeaningfulChange>(
  {
    type: s.optional(s.lazy(() => typeMeaningfulChangeSchema)),
    before: s.optionalNullable(s.string()),
    after: s.optionalNullable(s.string()),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
