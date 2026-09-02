import { s, type Schema } from "../core/index.js";

export type Scrape500Error = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const scrape500ErrorSchema: Schema<Scrape500Error> = s.object<Scrape500Error>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
