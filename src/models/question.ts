import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type15Schema, type Type15 } from "./type15.js";

/**
 * Ask a natural-language question about the page. Returns the answer in the response `answer`
 * field.
 */
export type Question = {
  type: Type15;
  /** The question to answer about the page. Maximum 10,000 characters. */
  question: string;
};

export const questionSchema: Schema<Question> = s.object<Question>({
  type: type15Schema,
  question: s.string(),
});
