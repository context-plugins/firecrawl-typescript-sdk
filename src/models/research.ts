import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeResearchSchema, type TypeResearch } from "./type-research.js";

export type Research = {
  type: TypeResearch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const researchSchema: Schema<Research> = s.object<Research>(
  {
    type: typeResearchSchema,
  },
  { additionalProperties: s.json() },
);
