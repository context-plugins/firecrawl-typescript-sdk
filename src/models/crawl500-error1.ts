import { s, type Schema } from "../core/index.js";

export type Crawl500Error1 = {
  error?: string;
};

export const crawl500Error1Schema: Schema<Crawl500Error1> = s.object<Crawl500Error1>({
  error: s.optional(s.string()),
});
