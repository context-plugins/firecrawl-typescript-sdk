import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape402Error = {
  error?: string;
};

export const scrape402ErrorSchema: Schema<Scrape402Error> = s.object<Scrape402Error>({
  error: s.optional(s.string()),
});
