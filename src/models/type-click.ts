import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Click on an element */
export const TypeClick = {
  Click: "click",
} as const;
export type TypeClick = (typeof TypeClick)[keyof typeof TypeClick] | (string & {});

export const typeClickSchema: EnumSchema<TypeClick> = s.enumOf<TypeClick>(TypeClick);
