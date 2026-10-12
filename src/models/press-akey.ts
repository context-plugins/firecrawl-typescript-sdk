import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type23Schema, type Type23 } from "./type23.js";

/**
 * Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html
 * for key codes.
 */
export type PressAKey = {
  /** Press a key on the page */
  type: Type23;
  /** Key to press */
  key: string;
};

export const pressAKeySchema: Schema<PressAKey> = s.object<PressAKey>({
  type: type23Schema,
  key: s.string(),
});
