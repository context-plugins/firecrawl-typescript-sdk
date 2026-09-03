import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";

export type ScrapeInteractRequest = {
  code: string;
  language?: Language;
  timeout?: number;
  origin?: string;
};

export const scrapeInteractRequestSchema: Schema<ScrapeInteractRequest> = s.object<ScrapeInteractRequest>({
  code: s.string(),
  language: s.optional(s.lazy(() => languageSchema)),
  timeout: s.optional(s.number()),
  origin: s.optional(s.string()),
});
