import { s, type Schema } from "../core/index.js";

export type CrawlErrors429Error = {
  error?: string;
};

export const crawlErrors429ErrorSchema: Schema<CrawlErrors429Error> = s.object<CrawlErrors429Error>({
  error: s.optional(s.string()),
});
