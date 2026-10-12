import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type22Schema, type Type22 } from "./type22.js";

export type WriteText = {
  /**
   * Write text into an input field, text area, or contenteditable element. Note: You must first
   * focus the element using a 'click' action before writing. The text will be typed character by
   * character to simulate keyboard input.
   */
  type: Type22;
  /** Text to type */
  text: string;
};

export const writeTextSchema: Schema<WriteText> = s.object<WriteText>({
  type: type22Schema,
  text: s.string(),
});
