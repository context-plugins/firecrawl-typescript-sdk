import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract403Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract403ErrorSchema: Schema<ScrapeInteract403Error> = s.object<ScrapeInteract403Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
