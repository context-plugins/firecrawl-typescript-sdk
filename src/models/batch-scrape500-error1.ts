import { s, type Schema } from "../core/index.js";

export type BatchScrape500Error1 = {
  error?: string;
};

export const batchScrape500Error1Schema: Schema<BatchScrape500Error1> = s.object<BatchScrape500Error1>({
  error: s.optional(s.string()),
});
