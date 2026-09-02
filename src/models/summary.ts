import { s, type Schema } from "../core/index.js";
import { type2Schema, type Type2 } from "./type2.js";

export type Summary = {
  type: Type2;
};

export const summarySchema: Schema<Summary> = s.object<Summary>({
  type: type2Schema,
});
