import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlActive500Error = {
  success?: boolean;
  error?: string;
};

export const crawlActive500ErrorSchema: Schema<CrawlActive500Error> = s.object<CrawlActive500Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
