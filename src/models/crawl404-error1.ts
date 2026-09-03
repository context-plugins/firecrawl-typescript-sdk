import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl404Error1 = {
  error?: string;
};

export const crawl404Error1Schema: Schema<Crawl404Error1> = s.object<Crawl404Error1>({
  error: s.optional(s.string()),
});
