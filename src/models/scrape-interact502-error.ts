import { s, type Schema } from "../core/index.js";

export type ScrapeInteract502Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract502ErrorSchema: Schema<ScrapeInteract502Error> = s.object<ScrapeInteract502Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
