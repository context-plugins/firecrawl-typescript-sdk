import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract502Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract502Error1Schema: Schema<ScrapeInteract502Error1> =
  s.object<ScrapeInteract502Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
