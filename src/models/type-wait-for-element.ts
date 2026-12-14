import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Wait for a specific element to appear */
export const TypeWaitForElement = {
  Wait: "wait",
} as const;
export type TypeWaitForElement = (typeof TypeWaitForElement)[keyof typeof TypeWaitForElement] | (string & {});

export const typeWaitForElementSchema: EnumSchema<TypeWaitForElement> =
  s.enumOf<TypeWaitForElement>(TypeWaitForElement);
