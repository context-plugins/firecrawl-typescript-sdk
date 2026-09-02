import { s, type Schema } from "../core/index.js";
import { type13Schema, type Type13 } from "./type13.js";

export type Audio = {
  type: Type13;
};

export const audioSchema: Schema<Audio> = s.object<Audio>({
  type: type13Schema,
});
