import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Question = {
  type: "question";
  question: string;
};

export const questionSchema: Schema<Question> = s.object<Question>({
  type: s.literal("question"),
  question: s.string(),
});
