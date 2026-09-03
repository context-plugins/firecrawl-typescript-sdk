import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type5Schema, type Type5 } from "./type5.js";

export type Links = {
  type: Type5;
};

export const linksSchema: Schema<Links> = s.object<Links>({
  type: type5Schema,
});
