import { s, type Schema } from "../core/index.js";

export type CrawlActive429Error = {
  success?: boolean;
  error?: string;
};

export const crawlActive429ErrorSchema: Schema<CrawlActive429Error> = s.object<CrawlActive429Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
