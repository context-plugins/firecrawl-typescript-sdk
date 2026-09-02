import { s, type Schema } from "../core/index.js";

export type BatchScrape500Error = {
  error?: string;
};

export const batchScrape500ErrorSchema: Schema<BatchScrape500Error> = s.object<BatchScrape500Error>({
  error: s.optional(s.string()),
});
