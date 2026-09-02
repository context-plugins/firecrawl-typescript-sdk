import { s, type Schema } from "../core/index.js";
import { type25Schema, type Type25 } from "./type25.js";

export type Scrape = {
  type: Type25;
};

export const scrapeSchema: Schema<Scrape> = s.object<Scrape>({
  type: type25Schema,
});
