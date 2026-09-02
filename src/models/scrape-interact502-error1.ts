import { s, type Schema } from "../core/index.js";

export type ScrapeInteract502Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract502Error1Schema: Schema<ScrapeInteract502Error1> =
  s.object<ScrapeInteract502Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
