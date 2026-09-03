import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { javascriptReturnSchema, type JavascriptReturn } from "./javascript-return.js";
import { scrape1Schema, type Scrape1 } from "./scrape1.js";

export type Actions = {
  screenshots?: string[];
  scrapes?: Scrape1[];
  javascriptReturns?: JavascriptReturn[];
  pdfs?: string[];
};

export const actionsSchema: Schema<Actions> = s.object<Actions>({
  screenshots: s.optional(s.array(s.string())),
  scrapes: s.optional(s.array(s.lazy(() => scrape1Schema))),
  javascriptReturns: s.optional(s.array(s.lazy(() => javascriptReturnSchema))),
  pdfs: s.optional(s.array(s.string())),
});
