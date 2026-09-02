import { s, type EnumSchema } from "../core/index.js";

export const Endpoint2 = {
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
export type Endpoint2 = (typeof Endpoint2)[keyof typeof Endpoint2] | (string & {});

export const endpoint2Schema: EnumSchema<Endpoint2> = s.enumOf<Endpoint2>(Endpoint2);
