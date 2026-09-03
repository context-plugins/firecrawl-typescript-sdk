import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlParamsPreviewRequest = {
  url: string;
  prompt: string;
};

export const crawlParamsPreviewRequestSchema: Schema<CrawlParamsPreviewRequest> =
  s.object<CrawlParamsPreviewRequest>({
    url: s.string(),
    prompt: s.string(),
  });
