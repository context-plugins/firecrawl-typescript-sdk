import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Crawl404Error = {
  error?: string;
};

export const crawl404ErrorSchema: Schema<Crawl404Error> = s.object<Crawl404Error>({
  error: s.optional(s.string()),
});
