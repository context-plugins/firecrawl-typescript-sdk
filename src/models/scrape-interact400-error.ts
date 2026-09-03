import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract400Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract400ErrorSchema: Schema<ScrapeInteract400Error> = s.object<ScrapeInteract400Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
