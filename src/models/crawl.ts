import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { optionsSchema, type Options } from "./options.js";

export type Crawl = {
  id: string;
  teamId: string;
  url: string;
  options: Options;
};

export const crawlSchema: Schema<Crawl> = s.object<Crawl>({
  id: s.string(),
  teamId: s.string(),
  url: s.string(),
  options: optionsSchema,
});
