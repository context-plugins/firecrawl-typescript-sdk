import { s, type Schema } from "../core/index.js";

export type Crawl404Error1 = {
  error?: string;
};

export const crawl404Error1Schema: Schema<Crawl404Error1> = s.object<Crawl404Error1>({
  error: s.optional(s.string()),
});
