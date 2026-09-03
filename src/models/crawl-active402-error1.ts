import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlActive402Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlActive402Error1Schema: Schema<CrawlActive402Error1> = s.object<CrawlActive402Error1>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
