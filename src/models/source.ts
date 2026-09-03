import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Source = {
  source?: string;
  indexed?: boolean;
};

export const sourceSchema: Schema<Source> = s.object<Source>({
  source: s.optional(s.string()),
  indexed: s.optional(s.boolean()),
});
