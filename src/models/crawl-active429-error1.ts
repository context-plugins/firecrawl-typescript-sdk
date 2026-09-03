import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlActive429Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlActive429Error1Schema: Schema<CrawlActive429Error1> = s.object<CrawlActive429Error1>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
