import { s, type Schema } from "../core/index.js";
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
