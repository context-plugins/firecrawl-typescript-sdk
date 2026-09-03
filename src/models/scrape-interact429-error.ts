import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract429Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract429ErrorSchema: Schema<ScrapeInteract429Error> = s.object<ScrapeInteract429Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
