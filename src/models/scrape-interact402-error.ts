import { s, type Schema } from "../core/index.js";

export type ScrapeInteract402Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract402ErrorSchema: Schema<ScrapeInteract402Error> = s.object<ScrapeInteract402Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
