import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type1Schema, type Type1 } from "./type1.js";

export type Markdown = {
  type: Type1;
};

export const markdownSchema: Schema<Markdown> = s.object<Markdown>({
  type: type1Schema,
});
