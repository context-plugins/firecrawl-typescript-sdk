import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Endpoint = {
  Search: "search",
  Scrape: "scrape",
  Parse: "parse",
  Map: "map",
} as const;
export type Endpoint = (typeof Endpoint)[keyof typeof Endpoint] | (string & {});

export const endpointSchema: EnumSchema<Endpoint> = s.enumOf<Endpoint>(Endpoint);
