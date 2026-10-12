import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type25Schema, type Type25 } from "./type25.js";

export type Scrape = {
  /** Scrape the current page content, returns the url and the html. */
  type: Type25;
};

export const scrapeSchema: Schema<Scrape> = s.object<Scrape>({
  type: type25Schema,
});
