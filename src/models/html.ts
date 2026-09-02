import { s, type Schema } from "../core/index.js";
import { type3Schema, type Type3 } from "./type3.js";

export type Html = {
  type: Type3;
};

export const htmlSchema: Schema<Html> = s.object<Html>({
  type: type3Schema,
});
