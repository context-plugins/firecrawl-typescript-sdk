import { s, type Schema } from "../core/index.js";

export type BatchScrape429Error1 = {
  error?: string;
};

export const batchScrape429Error1Schema: Schema<BatchScrape429Error1> = s.object<BatchScrape429Error1>({
  error: s.optional(s.string()),
});
