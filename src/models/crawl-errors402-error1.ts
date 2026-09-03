import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlErrors402Error1 = {
  error?: string;
};

export const crawlErrors402Error1Schema: Schema<CrawlErrors402Error1> = s.object<CrawlErrors402Error1>({
  error: s.optional(s.string()),
});
