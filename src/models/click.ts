import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeClickSchema, type TypeClick } from "./type-click.js";

export type Click = {
  /** Click on an element */
  type: TypeClick;
  /** Query selector to find the element by */
  selector: string;
  /**
   * Clicks all elements matched by the selector, not just the first one. Does not throw an error if
   * no elements match the selector.
   *
   * @default false
   */
  all?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clickSchema: Schema<Click> = s.object<Click>(
  {
    type: typeClickSchema,
    selector: s.string(),
    all: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
