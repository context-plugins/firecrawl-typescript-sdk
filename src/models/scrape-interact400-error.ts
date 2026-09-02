import { s, type Schema } from "../core/index.js";

export type ScrapeInteract400Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract400ErrorSchema: Schema<ScrapeInteract400Error> = s.object<ScrapeInteract400Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
