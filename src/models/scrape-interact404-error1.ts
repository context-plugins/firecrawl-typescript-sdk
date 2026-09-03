import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract404Error1 = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract404Error1Schema: Schema<ScrapeInteract404Error1> =
  s.object<ScrapeInteract404Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
