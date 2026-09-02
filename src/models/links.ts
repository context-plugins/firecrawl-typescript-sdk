import { s, type Schema } from "../core/index.js";
import { type5Schema, type Type5 } from "./type5.js";

export type Links = {
  type: Type5;
};

export const linksSchema: Schema<Links> = s.object<Links>({
  type: type5Schema,
});
