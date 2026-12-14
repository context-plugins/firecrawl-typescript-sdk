import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeCrawlTarget = {
  Crawl: "crawl",
} as const;
export type TypeCrawlTarget = (typeof TypeCrawlTarget)[keyof typeof TypeCrawlTarget] | (string & {});

export const typeCrawlTargetSchema: EnumSchema<TypeCrawlTarget> = s.enumOf<TypeCrawlTarget>(TypeCrawlTarget);
