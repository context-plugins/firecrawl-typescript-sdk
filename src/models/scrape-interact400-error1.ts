import { s, type Schema } from "../core/index.js";

export type ScrapeInteract400Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract400Error1Schema: Schema<ScrapeInteract400Error1> =
  s.object<ScrapeInteract400Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
