import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract403Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract403Error1Schema: Schema<ScrapeInteract403Error1> =
  s.object<ScrapeInteract403Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
