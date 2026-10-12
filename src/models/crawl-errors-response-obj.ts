import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type CrawlErrorsResponseObj = {
  /** Errored scrape jobs and error details */
  errors?: Error[];
  /** List of URLs that were attempted in scraping but were blocked by robots.txt */
  robotsBlocked?: string[];
};

export const crawlErrorsResponseObjSchema: Schema<CrawlErrorsResponseObj> = s.object<CrawlErrorsResponseObj>({
  errors: s.optional(s.array(s.lazy(() => errorSchema))),
  robotsBlocked: s.optional(s.array(s.string())),
});
