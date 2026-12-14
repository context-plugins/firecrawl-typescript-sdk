import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typesSchema, type Types } from "./types.js";

export type Repo = {
  repo?: string;
  indexed?: boolean;
  /** Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`. */
  types?: Types;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repoSchema: Schema<Repo> = s.object<Repo>(
  {
    repo: s.optional(s.string()),
    indexed: s.optional(s.boolean()),
    types: s.optional(s.lazy(() => typesSchema)),
  },
  { additionalProperties: s.json() },
);
