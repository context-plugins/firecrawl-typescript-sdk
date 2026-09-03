import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape500Error = {
  error?: string;
};

export const batchScrape500ErrorSchema: Schema<BatchScrape500Error> = s.object<BatchScrape500Error>({
  error: s.optional(s.string()),
});
