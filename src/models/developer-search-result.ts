import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { passageSchema, type Passage } from "./passage.js";
import { type1Schema, type Type1 } from "./type1.js";

export type DeveloperSearchResult = {
  id?: string;
  type?: Type1;
  url?: string;
  title?: string;
  passages?: Passage[];
};

export const developerSearchResultSchema: Schema<DeveloperSearchResult> = s.object<DeveloperSearchResult>({
  id: s.optional(s.string()),
  type: s.optional(s.lazy(() => type1Schema)),
  url: s.optional(s.string()),
  title: s.optional(s.string()),
  passages: s.optional(s.array(s.lazy(() => passageSchema))),
});
