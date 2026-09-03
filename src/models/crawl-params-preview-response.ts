import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data4Schema, type Data4 } from "./data4.js";

export type CrawlParamsPreviewResponse = {
  success?: boolean;
  data?: Data4;
};

export const crawlParamsPreviewResponseSchema: Schema<CrawlParamsPreviewResponse> =
  s.object<CrawlParamsPreviewResponse>({
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => data4Schema)),
  });
