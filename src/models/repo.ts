import { s, type Schema } from "../core/index.js";
import { typesSchema, type Types } from "./types.js";

export type Repo = {
  repo?: string;
  indexed?: boolean;
  types?: Types;
};

export const repoSchema: Schema<Repo> = s.object<Repo>({
  repo: s.optional(s.string()),
  indexed: s.optional(s.boolean()),
  types: s.optional(s.lazy(() => typesSchema)),
});
