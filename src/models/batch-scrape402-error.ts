import { s, type Schema } from "../core/index.js";

export type BatchScrape402Error = {
  error?: string;
};

export const batchScrape402ErrorSchema: Schema<BatchScrape402Error> = s.object<BatchScrape402Error>({
  error: s.optional(s.string()),
});
