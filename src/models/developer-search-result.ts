import { s, type Schema } from "../core/index.js";
import { passageSchema, type Passage } from "./passage.js";
import { type39Schema, type Type39 } from "./type39.js";

export type DeveloperSearchResult = {
  id?: string;
  type?: Type39;
  url?: string;
  title?: string;
  passages?: Passage[];
};

export const developerSearchResultSchema: Schema<DeveloperSearchResult> = s.object<DeveloperSearchResult>({
  id: s.optional(s.string()),
  type: s.optional(s.lazy(() => type39Schema)),
  url: s.optional(s.string()),
  title: s.optional(s.string()),
  passages: s.optional(s.array(s.lazy(() => passageSchema))),
});
