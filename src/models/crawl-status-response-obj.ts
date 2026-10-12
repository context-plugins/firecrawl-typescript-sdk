import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data2Schema, type Data2 } from "./data2.js";

export type CrawlStatusResponseObj = {
  /** The current status of the crawl. Can be `scraping`, `completed`, or `failed`. */
  status?: string;
  /** The total number of pages that were attempted to be crawled. */
  total?: number;
  /** The number of pages that have been successfully crawled. */
  completed?: number;
  /** The number of credits used for the crawl. */
  creditsUsed?: number;
  /** The date and time when the crawl will expire. */
  expiresAt?: Date;
  /** The date and time when the crawl was started. */
  createdAt?: Date;
  /**
   * The date and time when the crawl finished. Present only when the crawl is in a terminal state
   * (`completed`, `failed`, or `cancelled`).
   */
  completedAt?: Date;
  /**
   * Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to
   * `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.
   */
  duration?: number;
  /**
   * The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the
   * response is larger than 10MB.
   */
  next?: string | null;
  /** The data of the crawl. */
  data?: Data2[];
};

export const crawlStatusResponseObjSchema: Schema<CrawlStatusResponseObj> = s.object<CrawlStatusResponseObj>({
  status: s.optional(s.string()),
  total: s.optional(s.int()),
  completed: s.optional(s.int()),
  creditsUsed: s.optional(s.int()),
  expiresAt: s.optional(s.dateTime()),
  createdAt: s.optional(s.dateTime()),
  completedAt: s.optional(s.dateTime()),
  duration: s.optional(s.float64()),
  next: s.optionalNullable(s.string()),
  data: s.optional(s.array(s.lazy(() => data2Schema))),
});
