import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeResponseObj = {
  success?: boolean;
  id?: string;
  url?: string;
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
