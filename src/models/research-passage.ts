import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ResearchPassage = {
  text: string;
  score: number;
};

export const researchPassageSchema: Schema<ResearchPassage> = s.object<ResearchPassage>({
  text: s.string(),
  score: s.number(),
});
