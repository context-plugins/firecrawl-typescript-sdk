import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlErrors429Error = {
  error?: string;
};

export const crawlErrors429ErrorSchema: Schema<CrawlErrors429Error> = s.object<CrawlErrors429Error>({
  error: s.optional(s.string()),
});
