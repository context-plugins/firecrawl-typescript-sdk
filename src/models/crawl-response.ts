import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlResponse = {
  success?: boolean;
  id?: string;
  url?: string;
};

export const crawlResponseSchema: Schema<CrawlResponse> = s.object<CrawlResponse>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
  url: s.optional(s.string()),
});
