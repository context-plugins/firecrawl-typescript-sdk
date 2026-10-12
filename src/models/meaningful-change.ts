import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type30Schema, type Type30 } from "./type30.js";

export type MeaningfulChange = {
  type?: Type30;
  before?: string | null;
  after?: string | null;
  reason?: string;
};

export const meaningfulChangeSchema: Schema<MeaningfulChange> = s.object<MeaningfulChange>({
  type: s.optional(s.lazy(() => type30Schema)),
  before: s.optionalNullable(s.string()),
  after: s.optionalNullable(s.string()),
  reason: s.optional(s.string()),
});
