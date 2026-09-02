import { s, type Schema } from "../core/index.js";
import { type1Schema, type Type1 } from "./type1.js";

export type Markdown = {
  type: Type1;
};

export const markdownSchema: Schema<Markdown> = s.object<Markdown>({
  type: type1Schema,
});
