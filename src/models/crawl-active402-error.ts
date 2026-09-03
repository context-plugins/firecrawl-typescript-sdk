import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlActive402Error = {
  success?: boolean;
  error?: string;
};

export const crawlActive402ErrorSchema: Schema<CrawlActive402Error> = s.object<CrawlActive402Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
