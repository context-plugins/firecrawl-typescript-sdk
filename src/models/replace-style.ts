import { s, type EnumSchema } from "../core/index.js";

export const ReplaceStyle = {
  Tag: "tag",
  Mask: "mask",
  Remove: "remove",
} as const;
export type ReplaceStyle = (typeof ReplaceStyle)[keyof typeof ReplaceStyle] | (string & {});

export const replaceStyleSchema: EnumSchema<ReplaceStyle> = s.enumOf<ReplaceStyle>(ReplaceStyle);
