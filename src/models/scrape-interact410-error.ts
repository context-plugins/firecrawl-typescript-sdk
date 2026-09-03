import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract410Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract410ErrorSchema: Schema<ScrapeInteract410Error> = s.object<ScrapeInteract410Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
