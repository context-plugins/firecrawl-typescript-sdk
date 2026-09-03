import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape429Error1 = {
  error?: string;
};

export const scrape429Error1Schema: Schema<Scrape429Error1> = s.object<Scrape429Error1>({
  error: s.optional(s.string()),
});
