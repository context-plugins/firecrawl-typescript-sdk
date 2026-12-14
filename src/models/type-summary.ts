import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeSummary = {
  Summary: "summary",
} as const;
export type TypeSummary = (typeof TypeSummary)[keyof typeof TypeSummary] | (string & {});

export const typeSummarySchema: EnumSchema<TypeSummary> = s.enumOf<TypeSummary>(TypeSummary);
