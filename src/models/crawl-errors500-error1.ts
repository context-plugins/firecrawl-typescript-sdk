import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlErrors500Error1 = {
  error?: string;
};

export const crawlErrors500Error1Schema: Schema<CrawlErrors500Error1> = s.object<CrawlErrors500Error1>({
  error: s.optional(s.string()),
});
