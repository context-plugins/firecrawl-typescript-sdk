import { s, type Schema } from "../core/index.js";
import { type44Schema, type Type44 } from "./type44.js";

export type Research = {
  type: Type44;
};

export const researchSchema: Schema<Research> = s.object<Research>({
  type: type44Schema,
});
