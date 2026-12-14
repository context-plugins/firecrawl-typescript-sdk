import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`. */
export type Types = {
  issue?: boolean;
  pullRequest?: boolean;
  readme?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typesSchema: Schema<Types> = s.object<Types>(
  {
    issue: s.optional(s.boolean()),
    pullRequest: s.optional(s.boolean()),
    readme: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
