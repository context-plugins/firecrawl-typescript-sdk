import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type MeaningfulChange = {
  type?: Type;
  before?: string | null;
  after?: string | null;
  reason?: string;
};

export const meaningfulChangeSchema: Schema<MeaningfulChange> = s.object<MeaningfulChange>({
  type: s.optional(s.lazy(() => typeSchema)),
  before: s.optionalNullable(s.string()),
  after: s.optionalNullable(s.string()),
  reason: s.optional(s.string()),
});
