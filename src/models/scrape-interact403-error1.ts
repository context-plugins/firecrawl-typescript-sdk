import { s, type Schema } from "../core/index.js";

export type ScrapeInteract403Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract403Error1Schema: Schema<ScrapeInteract403Error1> =
  s.object<ScrapeInteract403Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
