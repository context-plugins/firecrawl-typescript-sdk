import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { javascriptReturnSchema, type JavascriptReturn } from "./javascript-return.js";
import { scrapeActionsSchema, type ScrapeActions } from "./scrape-actions.js";

/**
 * Results of the actions specified in the `actions` parameter. Only present if the `actions`
 * parameter was provided in the request
 */
export type Actions = {
  /** Screenshot URLs, in the same order as the screenshot actions provided. */
  screenshots?: string[];
  /** Scrape contents, in the same order as the scrape actions provided. */
  scrapes?: ScrapeActions[];
  /** JavaScript return values, in the same order as the executeJavascript actions provided. */
  javascriptReturns?: JavascriptReturn[];
  /** PDFs generated, in the same order as the pdf actions provided. */
  pdfs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionsSchema: Schema<Actions> = s.object<Actions>(
  {
    screenshots: s.optional(s.array(s.string())),
    scrapes: s.optional(s.array(s.lazy(() => scrapeActionsSchema))),
    javascriptReturns: s.optional(s.array(s.lazy(() => javascriptReturnSchema))),
    pdfs: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
