import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeWaitForElementSchema, type TypeWaitForElement } from "./type-wait-for-element.js";

export type WaitForElement = {
  /** Wait for a specific element to appear */
  type: TypeWaitForElement;
  /** CSS selector to wait for */
  selector: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const waitForElementSchema: Schema<WaitForElement> = s.object<WaitForElement>(
  {
    type: typeWaitForElementSchema,
    selector: s.string(),
  },
  { additionalProperties: s.json() },
);
