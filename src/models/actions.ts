import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { javascriptReturnSchema, type JavascriptReturn } from "./javascript-return.js";
import { scrape1Schema, type Scrape1 } from "./scrape1.js";

/**
 * Results of the actions specified in the `actions` parameter. Only present if the `actions`
 * parameter was provided in the request
 */
export type Actions = {
  /** Screenshot URLs, in the same order as the screenshot actions provided. */
  screenshots?: string[];
  /** Scrape contents, in the same order as the scrape actions provided. */
  scrapes?: Scrape1[];
  /** JavaScript return values, in the same order as the executeJavascript actions provided. */
  javascriptReturns?: JavascriptReturn[];
  /** PDFs generated, in the same order as the pdf actions provided. */
  pdfs?: string[];
};

export const actionsSchema: Schema<Actions> = s.object<Actions>({
  screenshots: s.optional(s.array(s.string())),
  scrapes: s.optional(s.array(s.lazy(() => scrape1Schema))),
  javascriptReturns: s.optional(s.array(s.lazy(() => javascriptReturnSchema))),
  pdfs: s.optional(s.array(s.string())),
});
