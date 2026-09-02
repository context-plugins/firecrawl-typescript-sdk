import { s, type Schema } from "../core/index.js";

export type ScrapeInteract410Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract410ErrorSchema: Schema<ScrapeInteract410Error> = s.object<ScrapeInteract410Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
