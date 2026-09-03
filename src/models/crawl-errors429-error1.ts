import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlErrors429Error1 = {
  error?: string;
};

export const crawlErrors429Error1Schema: Schema<CrawlErrors429Error1> = s.object<CrawlErrors429Error1>({
  error: s.optional(s.string()),
});
