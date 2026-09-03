import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl500Error = {
  error?: string;
};

export const crawl500ErrorSchema: Schema<Crawl500Error> = s.object<Crawl500Error>({
  error: s.optional(s.string()),
});
