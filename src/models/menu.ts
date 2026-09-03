import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type12Schema, type Type12 } from "./type12.js";

export type Menu = {
  type: Type12;
};

export const menuSchema: Schema<Menu> = s.object<Menu>({
  type: type12Schema,
});
