import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { skills1Schema, type Skills1 } from "./skills1.js";
import { types1Schema, type Types1 } from "./types1.js";

export type SearchDeveloperRequest = {
  query: string;
  /** @default 10 */
  k?: number;
  types?: Types1[];
  /**
   * Repository slugs to scope the repository half of the index to. Applies to the `issue`,
   * `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are
   * combined rather than intersected. Returns 400 when no repository type is in `types`, reporting
   * that `repos` cannot match any requested type and that you should add repository types or drop
   * `repos`.
   */
  repos?: string[];
  /**
   * Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc`
   * type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows
   * over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources`
   * when `doc` is not in `types`.
   */
  sources?: string[];
  /** Set to `only` to limit the search to indexed agent-skill files. */
  skills?: Skills1;
  /** @default 1 */
  passages?: number;
  /**
   * Repository primary language, such as `Rust`. Applies to repository results only; sending it
   * with no `sources` scope returns no `doc` results. See [how the repository filters scope a
   * search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).
   */
  language?: string;
  /**
   * Repository topic, such as `async`. Applies to repository results only; sending it with no
   * `sources` scope returns no `doc` results.
   */
  topic?: string;
  /**
   * Repository license, such as `MIT`. Applies to repository results only; sending it with no
   * `sources` scope returns no `doc` results.
   */
  license?: string;
  /**
   * Lower bound on repository stars. Applies to repository results only; sending it with no
   * `sources` scope returns no `doc` results.
   */
  minStars?: number;
  /**
   * Upper bound on repository stars. Applies to repository results only; sending it with no
   * `sources` scope returns no `doc` results.
   */
  maxStars?: number;
  /**
   * Include or exclude archived repositories. Applies to repository results only; sending it with
   * no `sources` scope returns no `doc` results.
   */
  archived?: boolean;
  /**
   * Include or exclude forks. Applies to repository results only; sending it with no `sources`
   * scope returns no `doc` results.
   */
  fork?: boolean;
};

export const searchDeveloperRequestSchema: Schema<SearchDeveloperRequest> = s.object<SearchDeveloperRequest>({
  query: s.string(),
  k: s.defaulted(s.int(), 10),
  types: s.optional(s.array(s.lazy(() => types1Schema))),
  repos: s.optional(s.array(s.string())),
  sources: s.optional(s.array(s.string())),
  skills: s.optional(s.lazy(() => skills1Schema)),
  passages: s.defaulted(s.int(), 1),
  language: s.optional(s.string()),
  topic: s.optional(s.string()),
  license: s.optional(s.string()),
  minStars: s.optional(s.int()),
  maxStars: s.optional(s.int()),
  archived: s.optional(s.boolean()),
  fork: s.optional(s.boolean()),
  _keysMap: {
    minStars: "min_stars",
    maxStars: "max_stars",
  },
});
