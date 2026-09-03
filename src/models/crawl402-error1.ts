import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl402Error1 = {
  error?: string;
};

export const crawl402Error1Schema: Schema<Crawl402Error1> = s.object<Crawl402Error1>({
  error: s.optional(s.string()),
});
