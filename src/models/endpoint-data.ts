import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The endpoint used for this job */
export const EndpointData = {
  Scrape: "scrape",
  Crawl: "crawl",
  BatchScrape: "batch_scrape",
  Search: "search",
  Extract: "extract",
  Llmstxt: "llmstxt",
  DeepResearch: "deep_research",
  Map: "map",
  Agent: "agent",
  Browser: "browser",
  Interact: "interact",
} as const;
export type EndpointData = (typeof EndpointData)[keyof typeof EndpointData] | (string & {});

export const endpointDataSchema: EnumSchema<EndpointData> = s.enumOf<EndpointData>(EndpointData);
