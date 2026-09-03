import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { searchWindowSchema, type SearchWindow } from "./search-window.js";

export type SearchTarget = {
  id?: string;
  type: "search";
  queries: string[];
  searchWindow?: SearchWindow;
  maxResults?: number;
  includeDomains?: string[];
  excludeDomains?: string[];
};

export const searchTargetSchema: Schema<SearchTarget> = s.object<SearchTarget>({
  id: s.optional(s.string()),
  type: s.literal("search"),
  queries: s.array(s.string()),
  searchWindow: s.optional(s.lazy(() => searchWindowSchema)),
  maxResults: s.optional(s.number()),
  includeDomains: s.optional(s.array(s.string())),
  excludeDomains: s.optional(s.array(s.string())),
});
