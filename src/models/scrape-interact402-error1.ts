import { s, type Schema } from "../core/index.js";

export type ScrapeInteract402Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract402Error1Schema: Schema<ScrapeInteract402Error1> =
  s.object<ScrapeInteract402Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
