import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { typesSchema, type Types } from "./types.js";

export type Repo = {
  repo?: string;
  indexed?: boolean;
  /** Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`. */
  types?: Types;
};

export const repoSchema: Schema<Repo> = s.object<Repo>({
  repo: s.optional(s.string()),
  indexed: s.optional(s.boolean()),
  types: s.optional(s.lazy(() => typesSchema)),
});
