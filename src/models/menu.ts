import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Menu = {
  type: "menu";
};

export const menuSchema: Schema<Menu> = s.object<Menu>({
  type: s.literal("menu"),
});
