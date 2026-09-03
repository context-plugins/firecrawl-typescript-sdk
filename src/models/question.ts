import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type15Schema, type Type15 } from "./type15.js";

export type Question = {
  type: Type15;
  question: string;
};

export const questionSchema: Schema<Question> = s.object<Question>({
  type: type15Schema,
  question: s.string(),
});
