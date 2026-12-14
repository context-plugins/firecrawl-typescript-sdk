import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeWriteTextSchema, type TypeWriteText } from "./type-write-text.js";

export type WriteText = {
  /**
   * Write text into an input field, text area, or contenteditable element. Note: You must first
   * focus the element using a 'click' action before writing. The text will be typed character by
   * character to simulate keyboard input.
   */
  type: TypeWriteText;
  /** Text to type */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const writeTextSchema: Schema<WriteText> = s.object<WriteText>(
  {
    type: typeWriteTextSchema,
    text: s.string(),
  },
  { additionalProperties: s.json() },
);
