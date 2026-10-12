import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { optionsSchema, type Options } from "./options.js";

export type Crawl = {
  /** The unique identifier of the crawl */
  id: string;
  /** The ID of the team that owns the crawl */
  teamId: string;
  /** The origin URL of the crawl */
  url: string;
  /** The crawler options used for this crawl */
  options: Options;
};

export const crawlSchema: Schema<Crawl> = s.object<Crawl>({
  id: s.string(),
  teamId: s.string(),
  url: s.string(),
  options: optionsSchema,
});
