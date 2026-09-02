import { s, type Schema } from "../core/index.js";

export type BatchScrape404Error = {
  error?: string;
};

export const batchScrape404ErrorSchema: Schema<BatchScrape404Error> = s.object<BatchScrape404Error>({
  error: s.optional(s.string()),
});
