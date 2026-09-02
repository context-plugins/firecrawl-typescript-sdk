import { s, type Schema } from "../core/index.js";

export type ScrapeInteract409Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract409ErrorSchema: Schema<ScrapeInteract409Error> = s.object<ScrapeInteract409Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
