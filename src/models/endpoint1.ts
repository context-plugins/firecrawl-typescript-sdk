import { s, type EnumSchema } from "../core/index.js";

export const Endpoint1 = {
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
export type Endpoint1 = (typeof Endpoint1)[keyof typeof Endpoint1] | (string & {});

export const endpoint1Schema: EnumSchema<Endpoint1> = s.enumOf<Endpoint1>(Endpoint1);
