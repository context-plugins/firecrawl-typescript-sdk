import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type17Schema, type Type17 } from "./type17.js";

export type Pdf = {
  type: Type17;
};

export const pdfSchema: Schema<Pdf> = s.object<Pdf>({
  type: type17Schema,
});
