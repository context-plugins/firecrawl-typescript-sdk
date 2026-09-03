import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { status7Schema, type Status7 } from "./status7.js";

export type BatchScrapeResponse = {
  status?: Status7;
};

export const batchScrapeResponseSchema: Schema<BatchScrapeResponse> = s.object<BatchScrapeResponse>({
  status: s.optional(s.lazy(() => status7Schema)),
});
