import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape429Error = {
  error?: string;
};

export const scrape429ErrorSchema: Schema<Scrape429Error> = s.object<Scrape429Error>({
  error: s.optional(s.string()),
});
