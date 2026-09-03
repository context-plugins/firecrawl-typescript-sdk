import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Research = {
  type: "research";
};

export const researchSchema: Schema<Research> = s.object<Research>({
  type: s.literal("research"),
});
