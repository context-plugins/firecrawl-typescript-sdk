import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract409Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract409ErrorSchema: Schema<ScrapeInteract409Error> = s.object<ScrapeInteract409Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
