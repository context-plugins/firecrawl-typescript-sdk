import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl429Error = {
  error?: string;
};

export const crawl429ErrorSchema: Schema<Crawl429Error> = s.object<Crawl429Error>({
  error: s.optional(s.string()),
});
