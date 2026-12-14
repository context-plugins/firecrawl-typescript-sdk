import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EndpointGetActivity = {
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
export type EndpointGetActivity =
  | (typeof EndpointGetActivity)[keyof typeof EndpointGetActivity]
  | (string & {});

export const endpointGetActivitySchema: EnumSchema<EndpointGetActivity> =
  s.enumOf<EndpointGetActivity>(EndpointGetActivity);
