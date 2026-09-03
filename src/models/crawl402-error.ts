import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl402Error = {
  error?: string;
};

export const crawl402ErrorSchema: Schema<Crawl402Error> = s.object<Crawl402Error>({
  error: s.optional(s.string()),
});
