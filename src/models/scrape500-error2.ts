import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scrape500Error2 = {
  success?: boolean;
  error?: string;
};

export const scrape500Error2Schema: Schema<Scrape500Error2> = s.object<Scrape500Error2>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
