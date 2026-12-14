import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResearchPassage = {
  /** In-body passage text. May include markdown tables. */
  text: string;
  /** Dense similarity score for the passage. */
  score: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const researchPassageSchema: Schema<ResearchPassage> = s.object<ResearchPassage>(
  {
    text: s.string(),
    score: s.float64(),
  },
  { additionalProperties: s.json() },
);
