import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteract404Error = {
  success?: boolean;
  error?: string;
};

export const scrapeInteract404ErrorSchema: Schema<ScrapeInteract404Error> = s.object<ScrapeInteract404Error>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
