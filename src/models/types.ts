import { s, type Schema } from "../core/index.js";

export type Types = {
  issue?: boolean;
  pullRequest?: boolean;
  readme?: boolean;
};

export const typesSchema: Schema<Types> = s.object<Types>({
  issue: s.optional(s.boolean()),
  pullRequest: s.optional(s.boolean()),
  readme: s.optional(s.boolean()),
});
