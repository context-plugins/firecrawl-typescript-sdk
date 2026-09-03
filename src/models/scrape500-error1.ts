import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape500Error1 = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const scrape500Error1Schema: Schema<Scrape500Error1> = s.object<Scrape500Error1>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
