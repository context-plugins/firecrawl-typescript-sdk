import { s, type Schema } from "../core/index.js";

export type Crawl429Error = {
  error?: string;
};

export const crawl429ErrorSchema: Schema<Crawl429Error> = s.object<Crawl429Error>({
  error: s.optional(s.string()),
});
