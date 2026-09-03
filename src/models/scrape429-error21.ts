import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape429Error21 = {
  success?: boolean;
  error?: string;
};

export const scrape429Error21Schema: Schema<Scrape429Error21> = s.object<Scrape429Error21>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
