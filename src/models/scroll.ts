import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Direction, directionSchema } from "./direction.js";
import { typeScrollSchema, type TypeScroll } from "./type-scroll.js";

export type Scroll = {
  /** Scroll the page or a specific element */
  type: TypeScroll;
  /** Direction to scroll @default Direction.Down */
  direction?: Direction;
  /** Query selector for the element to scroll */
  selector?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrollSchema: Schema<Scroll> = s.object<Scroll>(
  {
    type: typeScrollSchema,
    direction: s.defaulted(directionSchema, Direction.Down),
    selector: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
