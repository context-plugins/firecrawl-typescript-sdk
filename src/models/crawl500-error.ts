import { s, type Schema } from "../core/index.js";

export type Crawl500Error = {
  error?: string;
};

export const crawl500ErrorSchema: Schema<Crawl500Error> = s.object<Crawl500Error>({
  error: s.optional(s.string()),
});
