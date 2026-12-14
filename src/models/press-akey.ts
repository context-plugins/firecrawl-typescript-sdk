import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typePressAKeySchema, type TypePressAKey } from "./type-press-akey.js";

/**
 * Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html
 * for key codes.
 */
export type PressAKey = {
  /** Press a key on the page */
  type: TypePressAKey;
  /** Key to press */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pressAKeySchema: Schema<PressAKey> = s.object<PressAKey>(
  {
    type: typePressAKeySchema,
    key: s.string(),
  },
  { additionalProperties: s.json() },
);
