import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type44Schema, type Type44 } from "./type44.js";

export type Research = {
  type: Type44;
};

export const researchSchema: Schema<Research> = s.object<Research>({
  type: type44Schema,
});
