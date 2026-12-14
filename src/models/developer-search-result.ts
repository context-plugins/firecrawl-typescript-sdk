import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { passageSchema, type Passage } from "./passage.js";
import {
  typeDeveloperSearchResultSchema,
  type TypeDeveloperSearchResult,
} from "./type-developer-search-result.js";

export type DeveloperSearchResult = {
  /** Stable result id, such as `issue:owner/repo#123`. */
  id?: string;
  /** Result kind. */
  type?: TypeDeveloperSearchResult;
  url?: string;
  /**
   * Frequently absent on `doc` results, where the source page carries no usable title. Fall back to
   * `url`.
   */
  title?: string;
  /** Matched passages in markdown, so tables and code blocks survive. */
  passages?: Passage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const developerSearchResultProperties: s.Shape<DeveloperSearchResult> = {
  id: s.optional(s.string()),
  type: s.optional(s.lazy(() => typeDeveloperSearchResultSchema)),
  url: s.optional(s.string()),
  title: s.optional(s.string()),
  passages: s.optional(s.array(s.lazy(() => passageSchema))),
};

export const developerSearchResultInternalSchema: Schema<DeveloperSearchResult> =
  s.object<DeveloperSearchResult>(developerSearchResultProperties, { additionalProperties: s.json() });

export const developerSearchResultSchema: Schema<DeveloperSearchResult> = s.lazySchema(() =>
  s.object<DeveloperSearchResult>(
    {
      ...developerSearchResultProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
