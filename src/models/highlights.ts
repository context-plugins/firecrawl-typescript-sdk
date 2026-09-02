import { s, type Schema } from "../core/index.js";
import { type16Schema, type Type16 } from "./type16.js";

export type Highlights = {
  type: Type16;
  query: string;
};

export const highlightsSchema: Schema<Highlights> = s.object<Highlights>({
  type: type16Schema,
  query: s.string(),
});
