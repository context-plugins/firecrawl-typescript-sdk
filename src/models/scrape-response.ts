import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data1Schema, type Data1 } from "./data1.js";

export type ScrapeResponse = {
  success?: boolean;
  data?: Data1;
};

export const scrapeResponseSchema: Schema<ScrapeResponse> = s.object<ScrapeResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => data1Schema)),
});
