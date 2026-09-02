import { s, type Schema } from "../core/index.js";

export type Scrape500Error21 = {
  success?: boolean;
  error?: string;
};

export const scrape500Error21Schema: Schema<Scrape500Error21> = s.object<Scrape500Error21>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
