import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Press a key on the page */
export const TypePressAKey = {
  Press: "press",
} as const;
export type TypePressAKey = (typeof TypePressAKey)[keyof typeof TypePressAKey] | (string & {});

export const typePressAKeySchema: EnumSchema<TypePressAKey> = s.enumOf<TypePressAKey>(TypePressAKey);
