import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { skills1Schema, type Skills1 } from "./skills1.js";
import { types1Schema, type Types1 } from "./types1.js";

export type SearchDeveloperRequest = {
  query: string;
  k?: number;
  types?: Types1[];
  repos?: string[];
  sources?: string[];
  skills?: Skills1;
  passages?: number;
  language?: string;
  topic?: string;
  license?: string;
  minStars?: number;
  maxStars?: number;
  archived?: boolean;
  fork?: boolean;
};

export const searchDeveloperRequestSchema: Schema<SearchDeveloperRequest> = s.object<SearchDeveloperRequest>({
  query: s.string(),
  k: s.optional(s.number()),
  types: s.optional(s.array(s.lazy(() => types1Schema))),
  repos: s.optional(s.array(s.string())),
  sources: s.optional(s.array(s.string())),
  skills: s.optional(s.lazy(() => skills1Schema)),
  passages: s.optional(s.number()),
  language: s.optional(s.string()),
  topic: s.optional(s.string()),
  license: s.optional(s.string()),
  minStars: s.optional(s.number()),
  maxStars: s.optional(s.number()),
  archived: s.optional(s.boolean()),
  fork: s.optional(s.boolean()),
  _keysMap: {
    minStars: "min_stars",
    maxStars: "max_stars",
  },
});
