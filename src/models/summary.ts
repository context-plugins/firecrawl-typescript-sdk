import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSummarySchema, type TypeSummary } from "./type-summary.js";

export type Summary = {
  type: TypeSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summarySchema: Schema<Summary> = s.object<Summary>(
  {
    type: typeSummarySchema,
  },
  { additionalProperties: s.json() },
);
