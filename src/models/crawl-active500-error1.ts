import { s, type Schema } from "../core/index.js";

export type CrawlActive500Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlActive500Error1Schema: Schema<CrawlActive500Error1> = s.object<CrawlActive500Error1>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
