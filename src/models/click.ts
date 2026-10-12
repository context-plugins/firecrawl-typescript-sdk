import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type21Schema, type Type21 } from "./type21.js";

export type Click = {
  /** Click on an element */
  type: Type21;
  /** Query selector to find the element by */
  selector: string;
  /**
   * Clicks all elements matched by the selector, not just the first one. Does not throw an error if
   * no elements match the selector.
   *
   * @default false
   */
  all?: boolean;
};

export const clickSchema: Schema<Click> = s.object<Click>({
  type: type21Schema,
  selector: s.string(),
  all: s.defaulted(s.boolean(), false),
});
