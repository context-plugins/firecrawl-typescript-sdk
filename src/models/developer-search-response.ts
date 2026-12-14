import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageSchema, type Coverage } from "./coverage.js";
import {
  developerSearchResultInternalSchema,
  developerSearchResultSchema,
  type DeveloperSearchResult,
} from "./developer-search-result.js";
import { repoSchema, type Repo } from "./repo.js";
import { sourceSchema, type Source } from "./source.js";

export type DeveloperSearchResponse = {
  success?: boolean;
  results?: DeveloperSearchResult[];
  /**
   * Outcome for each result type. Check this when an expected result type is missing: `skipped`
   * means your `types` value did not ask for that type, while `degraded` or `unavailable` means the
   * gap came from the index or from a filter, not from the query. A repository filter is one such
   * cause — see [how the repository filters scope a
   * search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).
   */
  coverage?: Coverage;
  /** Whether the ranked list went through the reranking stage. */
  reranked?: boolean;
  /**
   * Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a
   * per-type breakdown under `types`.
   */
  repos?: Repo[];
  /**
   * Present only when `sources` was sent. Reports each id exactly as requested along with whether
   * it is indexed. `indexed: true` means the source has a published generation, so documentation
   * evidence from it may appear; `indexed: false` means nothing from that id can match, which
   * distinguishes an id that is not in the index from a query that simply found nothing.
   */
  sources?: Source[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const developerSearchResponseProperties: s.Shape<DeveloperSearchResponse> = {
  success: s.optional(s.boolean()),
  results: s.optional(s.array(s.lazy(() => developerSearchResultInternalSchema))),
  coverage: s.optional(s.lazy(() => coverageSchema)),
  reranked: s.optional(s.boolean()),
  repos: s.optional(s.array(s.lazy(() => repoSchema))),
  sources: s.optional(s.array(s.lazy(() => sourceSchema))),
};

export const developerSearchResponseInternalSchema: Schema<DeveloperSearchResponse> =
  s.object<DeveloperSearchResponse>(developerSearchResponseProperties, { additionalProperties: s.json() });

export const developerSearchResponseSchema: Schema<DeveloperSearchResponse> = s.lazySchema(() =>
  s.object<DeveloperSearchResponse>(
    {
      ...developerSearchResponseProperties,
      results: s.optional(s.array(s.lazy(() => developerSearchResultSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
