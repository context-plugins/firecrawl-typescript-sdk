import { s, type Schema } from "../core/index.js";

export type Passage = {
  text?: string;
};

export const passageSchema: Schema<Passage> = s.object<Passage>({
  text: s.optional(s.string()),
});
