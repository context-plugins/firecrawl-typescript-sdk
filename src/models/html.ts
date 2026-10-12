import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type3Schema, type Type3 } from "./type3.js";

export type Html = {
  type: Type3;
};

export const htmlSchema: Schema<Html> = s.object<Html>({
  type: type3Schema,
});
