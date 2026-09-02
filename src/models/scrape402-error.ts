import { s, type Schema } from "../core/index.js";

export type Scrape402Error = {
  error?: string;
};

export const scrape402ErrorSchema: Schema<Scrape402Error> = s.object<Scrape402Error>({
  error: s.optional(s.string()),
});
