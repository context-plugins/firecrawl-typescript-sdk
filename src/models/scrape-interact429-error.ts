import { s, type Schema } from "../core/index.js";

export type ScrapeInteract429Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract429ErrorSchema: Schema<ScrapeInteract429Error> = s.object<ScrapeInteract429Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
