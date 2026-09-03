import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { coverageSchema, type Coverage } from "./coverage.js";
import { developerSearchResultSchema, type DeveloperSearchResult } from "./developer-search-result.js";
import { repoSchema, type Repo } from "./repo.js";
import { sourceSchema, type Source } from "./source.js";

export type DeveloperSearchResponse = {
  success?: boolean;
  results?: DeveloperSearchResult[];
  coverage?: Coverage;
  reranked?: boolean;
  repos?: Repo[];
  sources?: Source[];
};

export const developerSearchResponseSchema: Schema<DeveloperSearchResponse> =
  s.object<DeveloperSearchResponse>({
    success: s.optional(s.boolean()),
    results: s.optional(s.array(s.lazy(() => developerSearchResultSchema))),
    coverage: s.optional(s.lazy(() => coverageSchema)),
    reranked: s.optional(s.boolean()),
    repos: s.optional(s.array(s.lazy(() => repoSchema))),
    sources: s.optional(s.array(s.lazy(() => sourceSchema))),
  });
