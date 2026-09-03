import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape402Error2 = {
  success?: boolean;
  error?: string;
};

export const scrape402Error2Schema: Schema<Scrape402Error2> = s.object<Scrape402Error2>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
