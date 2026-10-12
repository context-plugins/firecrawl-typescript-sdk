import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { passageSchema, type Passage } from "./passage.js";
import { type39Schema, type Type39 } from "./type39.js";

export type DeveloperSearchResult = {
  /** Stable result id, such as `issue:owner/repo#123`. */
  id?: string;
  /** Result kind. */
  type?: Type39;
  url?: string;
  /**
   * Frequently absent on `doc` results, where the source page carries no usable title. Fall back to
   * `url`.
   */
  title?: string;
  /** Matched passages in markdown, so tables and code blocks survive. */
  passages?: Passage[];
};

export const developerSearchResultSchema: Schema<DeveloperSearchResult> = s.object<DeveloperSearchResult>({
  id: s.optional(s.string()),
  type: s.optional(s.lazy(() => type39Schema)),
  url: s.optional(s.string()),
  title: s.optional(s.string()),
  passages: s.optional(s.array(s.lazy(() => passageSchema))),
});
