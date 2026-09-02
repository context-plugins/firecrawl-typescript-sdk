import { s, type Schema } from "../core/index.js";

export type ScrapeInteract410Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract410Error1Schema: Schema<ScrapeInteract410Error1> =
  s.object<ScrapeInteract410Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
