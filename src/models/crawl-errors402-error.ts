import { s, type Schema } from "../core/index.js";

export type CrawlErrors402Error = {
  error?: string;
};

export const crawlErrors402ErrorSchema: Schema<CrawlErrors402Error> = s.object<CrawlErrors402Error>({
  error: s.optional(s.string()),
});
