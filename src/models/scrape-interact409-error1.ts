import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract409Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract409Error1Schema: Schema<ScrapeInteract409Error1> =
  s.object<ScrapeInteract409Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
