import { s, type Schema } from "../core/index.js";
import { type22Schema, type Type22 } from "./type22.js";

export type WriteText = {
  type: Type22;
  text: string;
};

export const writeTextSchema: Schema<WriteText> = s.object<WriteText>({
  type: type22Schema,
  text: s.string(),
});
