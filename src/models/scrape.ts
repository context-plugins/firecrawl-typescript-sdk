import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape = {
  type: "scrape";
};

export const scrapeSchema: Schema<Scrape> = s.object<Scrape>({
  type: s.literal("scrape"),
});
