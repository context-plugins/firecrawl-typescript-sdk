import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Passage = {
  text?: string;
};

export const passageSchema: Schema<Passage> = s.object<Passage>({
  text: s.optional(s.string()),
});
