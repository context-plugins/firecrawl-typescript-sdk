import { s, type Schema } from "../core/index.js";

export type CrawlParamsPreviewRequest = {
  url: string;
  prompt: string;
};

export const crawlParamsPreviewRequestSchema: Schema<CrawlParamsPreviewRequest> =
  s.object<CrawlParamsPreviewRequest>({
    url: s.string(),
    prompt: s.string(),
  });
