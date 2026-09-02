import { s, type Schema } from "../core/index.js";

export type Crawl402Error1 = {
  error?: string;
};

export const crawl402Error1Schema: Schema<Crawl402Error1> = s.object<Crawl402Error1>({
  error: s.optional(s.string()),
});
