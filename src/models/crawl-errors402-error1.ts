import { s, type Schema } from "../core/index.js";

export type CrawlErrors402Error1 = {
  error?: string;
};

export const crawlErrors402Error1Schema: Schema<CrawlErrors402Error1> = s.object<CrawlErrors402Error1>({
  error: s.optional(s.string()),
});
