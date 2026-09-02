import { s, type Schema } from "../core/index.js";

export type CrawlErrors500Error = {
  error?: string;
};

export const crawlErrors500ErrorSchema: Schema<CrawlErrors500Error> = s.object<CrawlErrors500Error>({
  error: s.optional(s.string()),
});
