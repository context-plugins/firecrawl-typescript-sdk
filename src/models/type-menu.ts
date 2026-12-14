import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeMenu = {
  Menu: "menu",
} as const;
export type TypeMenu = (typeof TypeMenu)[keyof typeof TypeMenu] | (string & {});

export const typeMenuSchema: EnumSchema<TypeMenu> = s.enumOf<TypeMenu>(TypeMenu);
