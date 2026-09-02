import { s, type Schema } from "../core/index.js";

export type CrawlErrors429Error1 = {
  error?: string;
};

export const crawlErrors429Error1Schema: Schema<CrawlErrors429Error1> = s.object<CrawlErrors429Error1>({
  error: s.optional(s.string()),
});
