import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract429Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract429Error1Schema: Schema<ScrapeInteract429Error1> =
  s.object<ScrapeInteract429Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
