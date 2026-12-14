import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeQuestion = {
  Question: "question",
} as const;
export type TypeQuestion = (typeof TypeQuestion)[keyof typeof TypeQuestion] | (string & {});

export const typeQuestionSchema: EnumSchema<TypeQuestion> = s.enumOf<TypeQuestion>(TypeQuestion);
