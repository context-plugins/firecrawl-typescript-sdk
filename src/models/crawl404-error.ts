import { s, type Schema } from "../core/index.js";

export type Crawl404Error = {
  error?: string;
};

export const crawl404ErrorSchema: Schema<Crawl404Error> = s.object<Crawl404Error>({
  error: s.optional(s.string()),
});
