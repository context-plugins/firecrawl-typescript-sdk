import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlParamsPreviewRequest = {
  /** The URL to crawl */
  url: string;
  /** Natural language prompt describing what you want to crawl */
  prompt: string;
};

export const crawlParamsPreviewRequestSchema: Schema<CrawlParamsPreviewRequest> =
  s.object<CrawlParamsPreviewRequest>({
    url: s.string(),
    prompt: s.string(),
  });
