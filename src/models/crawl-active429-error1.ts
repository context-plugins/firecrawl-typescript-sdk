import { s, type Schema } from "../core/index.js";

export type CrawlActive429Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlActive429Error1Schema: Schema<CrawlActive429Error1> = s.object<CrawlActive429Error1>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
