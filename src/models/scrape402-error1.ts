import { s, type Schema } from "../core/index.js";

export type Scrape402Error1 = {
  error?: string;
};

export const scrape402Error1Schema: Schema<Scrape402Error1> = s.object<Scrape402Error1>({
  error: s.optional(s.string()),
});
