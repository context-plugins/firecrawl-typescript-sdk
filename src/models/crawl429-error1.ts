import { s, type Schema } from "../core/index.js";

export type Crawl429Error1 = {
  error?: string;
};

export const crawl429Error1Schema: Schema<Crawl429Error1> = s.object<Crawl429Error1>({
  error: s.optional(s.string()),
});
