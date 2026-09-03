import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { status7Schema, type Status7 } from "./status7.js";

export type CrawlResponse1 = {
  status?: Status7;
};

export const crawlResponse1Schema: Schema<CrawlResponse1> = s.object<CrawlResponse1>({
  status: s.optional(s.lazy(() => status7Schema)),
});
