import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeQuestionSchema, type TypeQuestion } from "./type-question.js";

/**
 * Ask a natural-language question about the page. Returns the answer in the response `answer`
 * field.
 */
export type Question = {
  type: TypeQuestion;
  /** The question to answer about the page. Maximum 10,000 characters. */
  question: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const questionProperties: s.Shape<Question> = {
  type: typeQuestionSchema,
  question: s.string(),
};

export const questionInternalSchema: Schema<Question> = s.object<Question>(questionProperties, {
  additionalProperties: s.json(),
});

export const questionSchema: Schema<Question> = s.lazySchema(() =>
  s.object<Question>(
    {
      ...questionProperties,
      question: s.string().check(s.maxLength(10000)),
    },
    { additionalProperties: s.json() },
  ),
);
