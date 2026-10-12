import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Click on an element */
export const Type21 = {
  Click: "click",
} as const;
export type Type21 = (typeof Type21)[keyof typeof Type21] | (string & {});

export const type21Schema: EnumSchema<Type21> = s.enumOf<Type21>(Type21);
