import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Scroll the page or a specific element */
export const TypeScroll = {
  Scroll: "scroll",
} as const;
export type TypeScroll = (typeof TypeScroll)[keyof typeof TypeScroll] | (string & {});

export const typeScrollSchema: EnumSchema<TypeScroll> = s.enumOf<TypeScroll>(TypeScroll);
