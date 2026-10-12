import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeResponseObj = {
  success?: boolean;
  id?: string;
  url?: string;
  /**
   * If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified
   * in the request. If there were no invalid URLs, this will be an empty array. If
   * ignoreInvalidURLs is false, this field will be undefined.
   */
  invalidUrLs?: string[] | null;
};

export const batchScrapeResponseObjSchema: Schema<BatchScrapeResponseObj> = s.object<BatchScrapeResponseObj>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
  url: s.optional(s.string()),
  invalidUrLs: s.optionalNullable(s.array(s.string())),
  _keysMap: {
    invalidUrLs: "invalidURLs",
  },
});
