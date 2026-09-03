import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlErrors500Error = {
  error?: string;
};

export const crawlErrors500ErrorSchema: Schema<CrawlErrors500Error> = s.object<CrawlErrors500Error>({
  error: s.optional(s.string()),
});
