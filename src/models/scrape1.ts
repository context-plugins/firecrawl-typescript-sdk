import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape1 = {
  url?: string;
  html?: string;
};

export const scrape1Schema: Schema<Scrape1> = s.object<Scrape1>({
  url: s.optional(s.string()),
  html: s.optional(s.string()),
});
