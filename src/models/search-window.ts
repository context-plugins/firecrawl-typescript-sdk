import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Recency filter — only consider results published within this window. */
export const SearchWindow = {
  _5M: "5m",
  _15M: "15m",
  _1H: "1h",
  _6H: "6h",
  _24H: "24h",
  _7D: "7d",
} as const;
export type SearchWindow = (typeof SearchWindow)[keyof typeof SearchWindow] | (string & {});

export const searchWindowSchema: EnumSchema<SearchWindow> = s.enumOf<SearchWindow>(SearchWindow);
