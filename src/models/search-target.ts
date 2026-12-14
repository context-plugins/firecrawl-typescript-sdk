import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { SearchWindow, searchWindowSchema } from "./search-window.js";
import { typeSearchTargetSchema, type TypeSearchTarget } from "./type-search-target.js";

/**
 * Runs web search queries on each check and alerts on new results that match the monitor's goal.
 * Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.
 */
export type SearchTarget = {
  /** Optional stable ID for this target. Generated if omitted. */
  id?: string;
  type: TypeSearchTarget;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchTargetProperties: s.Shape<SearchTarget> = {
  id: s.optional(s.string()),
  type: typeSearchTargetSchema,
  queries: s.array(s.string()),
  searchWindow: s.defaulted(searchWindowSchema, SearchWindow._24H),
  maxResults: s.defaulted(s.int(), 10),
  includeDomains: s.optional(s.array(s.string())),
  excludeDomains: s.optional(s.array(s.string())),
};

export const searchTargetInternalSchema: Schema<SearchTarget> = s.object<SearchTarget>(
  searchTargetProperties,
  { additionalProperties: s.json() },
);

export const searchTargetSchema: Schema<SearchTarget> = s.lazySchema(() =>
  s.object<SearchTarget>(
    {
      ...searchTargetProperties,
      queries: s
        .array(s.string().check(s.minLength(1), s.maxLength(256)))
        .check(s.minLength(1), s.maxLength(12)),
      maxResults: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 10),
      includeDomains: s.optional(s.array(s.string()).check(s.maxLength(50))),
      excludeDomains: s.optional(s.array(s.string()).check(s.maxLength(50))),
    },
    { additionalProperties: s.json() },
  ),
);
