import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl429Error1 = {
  error?: string;
};

export const crawl429Error1Schema: Schema<Crawl429Error1> = s.object<Crawl429Error1>({
  error: s.optional(s.string()),
});
