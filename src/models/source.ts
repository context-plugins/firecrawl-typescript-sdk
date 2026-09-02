import { s, type Schema } from "../core/index.js";

export type Source = {
  source?: string;
  indexed?: boolean;
};

export const sourceSchema: Schema<Source> = s.object<Source>({
  source: s.optional(s.string()),
  indexed: s.optional(s.boolean()),
});
