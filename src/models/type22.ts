import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Write text into an input field, text area, or contenteditable element. Note: You must first focus
 * the element using a 'click' action before writing. The text will be typed character by character
 * to simulate keyboard input.
 */
export const Type22 = {
  Write: "write",
} as const;
export type Type22 = (typeof Type22)[keyof typeof Type22] | (string & {});

export const type22Schema: EnumSchema<Type22> = s.enumOf<Type22>(Type22);
