import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Write text into an input field, text area, or contenteditable element. Note: You must first focus
 * the element using a 'click' action before writing. The text will be typed character by character
 * to simulate keyboard input.
 */
export const TypeWriteText = {
  Write: "write",
} as const;
export type TypeWriteText = (typeof TypeWriteText)[keyof typeof TypeWriteText] | (string & {});

export const typeWriteTextSchema: EnumSchema<TypeWriteText> = s.enumOf<TypeWriteText>(TypeWriteText);
