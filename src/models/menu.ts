import { s, type Schema } from "../core/index.js";
import { type12Schema, type Type12 } from "./type12.js";

export type Menu = {
  type: Type12;
};

export const menuSchema: Schema<Menu> = s.object<Menu>({
  type: type12Schema,
});
