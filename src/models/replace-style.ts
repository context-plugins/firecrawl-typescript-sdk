import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and
 * `remove` deletes the span text.
 */
export const ReplaceStyle = {
  Tag: "tag",
  Mask: "mask",
  Remove: "remove",
} as const;
export type ReplaceStyle = (typeof ReplaceStyle)[keyof typeof ReplaceStyle] | (string & {});

export const replaceStyleSchema: EnumSchema<ReplaceStyle> = s.enumOf<ReplaceStyle>(ReplaceStyle);
