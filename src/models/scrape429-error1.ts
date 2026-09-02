import { s, type Schema } from "../core/index.js";

export type Scrape429Error1 = {
  error?: string;
};

export const scrape429Error1Schema: Schema<Scrape429Error1> = s.object<Scrape429Error1>({
  error: s.optional(s.string()),
});
