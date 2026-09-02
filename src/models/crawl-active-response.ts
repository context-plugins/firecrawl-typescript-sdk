import { s, type Schema } from "../core/index.js";
import { crawlSchema, type Crawl } from "./crawl.js";

export type CrawlActiveResponse = {
  success: boolean;
  crawls?: Crawl[];
};

export const crawlActiveResponseSchema: Schema<CrawlActiveResponse> = s.object<CrawlActiveResponse>({
  success: s.boolean(),
  crawls: s.optional(s.array(s.lazy(() => crawlSchema))),
});
