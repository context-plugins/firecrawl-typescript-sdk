import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type19Schema, type Type19 } from "./type19.js";

export type WaitForElement = {
  /** Wait for a specific element to appear */
  type: Type19;
  /** CSS selector to wait for */
  selector: string;
};

export const waitForElementSchema: Schema<WaitForElement> = s.object<WaitForElement>({
  type: type19Schema,
  selector: s.string(),
});
