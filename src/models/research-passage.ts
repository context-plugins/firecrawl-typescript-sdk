import { s, type Schema } from "../core/index.js";

export type ResearchPassage = {
  text: string;
  score: number;
};

export const researchPassageSchema: Schema<ResearchPassage> = s.object<ResearchPassage>({
  text: s.string(),
  score: s.number(),
});
