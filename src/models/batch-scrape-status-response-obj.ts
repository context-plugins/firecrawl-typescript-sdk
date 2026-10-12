import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data2Schema, type Data2 } from "./data2.js";

export type BatchScrapeStatusResponseObj = {
  /** The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`. */
  status?: string;
  /** The total number of pages that were attempted to be scraped. */
  total?: number;
  /** The number of pages that have been successfully scraped. */
  completed?: number;
  /** The number of credits used for the batch scrape. */
  creditsUsed?: number;
  /** The date and time when the batch scrape will expire. */
  expiresAt?: Date;
  /** The date and time when the batch scrape was started. */
  createdAt?: Date;
  /**
   * The date and time when the batch scrape finished. Present only when the batch scrape is in a
   * terminal state (`completed`, `failed`, or `cancelled`).
   */
  completedAt?: Date;
  /**
   * Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from
   * `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from
   * `createdAt` to now.
   */
  duration?: number;
  /**
   * The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if
   * the response is larger than 10MB.
   */
  next?: string | null;
  /** The data of the batch scrape. */
  data?: Data2[];
};

export const batchScrapeStatusResponseObjSchema: Schema<BatchScrapeStatusResponseObj> =
  s.object<BatchScrapeStatusResponseObj>({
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
