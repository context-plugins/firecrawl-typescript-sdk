import { s, type Schema } from "../core/index.js";

export type Scrape429Error = {
  error?: string;
};

export const scrape429ErrorSchema: Schema<Scrape429Error> = s.object<Scrape429Error>({
  error: s.optional(s.string()),
});
