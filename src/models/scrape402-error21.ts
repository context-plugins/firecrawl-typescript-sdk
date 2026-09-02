import { s, type Schema } from "../core/index.js";

export type Scrape402Error21 = {
  success?: boolean;
  error?: string;
};

export const scrape402Error21Schema: Schema<Scrape402Error21> = s.object<Scrape402Error21>({
  success: s.optional(s.boolean()),
  error: s.optional(s.string()),
});
