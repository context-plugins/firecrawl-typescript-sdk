import { s, type Schema } from "../core/index.js";
import { type15Schema, type Type15 } from "./type15.js";

export type Question = {
  type: Type15;
  question: string;
};

export const questionSchema: Schema<Question> = s.object<Question>({
  type: type15Schema,
  question: s.string(),
});
