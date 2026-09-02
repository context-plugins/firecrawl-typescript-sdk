import { s, type Schema } from "../core/index.js";

export type Crawl402Error = {
  error?: string;
};

export const crawl402ErrorSchema: Schema<Crawl402Error> = s.object<Crawl402Error>({
  error: s.optional(s.string()),
});
