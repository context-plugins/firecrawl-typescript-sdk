import { s, type Schema } from "../core/index.js";
import { status7Schema, type Status7 } from "./status7.js";

export type BatchScrapeResponse = {
  status?: Status7;
};

export const batchScrapeResponseSchema: Schema<BatchScrapeResponse> = s.object<BatchScrapeResponse>({
  status: s.optional(s.lazy(() => status7Schema)),
});
