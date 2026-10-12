import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { SearchWindow, searchWindowSchema } from "./search-window.js";
import { type29Schema, type Type29 } from "./type29.js";

/**
 * Runs web search queries on each check and alerts on new results that match the monitor's goal.
 * Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.
 */
export type SearchTarget = {
  /** Optional stable ID for this target. Generated if omitted. */
  id?: string;
  type: Type29;
  /** Search queries to run on each check (1-12). */
  queries: string[];
  /**
   * Recency filter — only consider results published within this window.
   *
   * @default SearchWindow._24H
   */
  searchWindow?: SearchWindow;
  /**
   * Total results to evaluate per check, merged and deduped across all queries (a combined cap, not
   * per-query).
   *
   * @default 10
   */
  maxResults?: number;
  /** Optional. Restrict results to these domains. */
  includeDomains?: string[];
  /** Optional. Drop results from these domains. */
  excludeDomains?: string[];
};

export const searchTargetSchema: Schema<SearchTarget> = s.object<SearchTarget>({
  id: s.optional(s.string()),
  type: type29Schema,
  queries: s.array(s.string()),
  searchWindow: s.defaulted(searchWindowSchema, SearchWindow._24H),
  maxResults: s.defaulted(s.int(), 10),
  includeDomains: s.optional(s.array(s.string())),
  excludeDomains: s.optional(s.array(s.string())),
});
