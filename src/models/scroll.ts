import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Direction, directionSchema } from "./direction.js";
import { type24Schema, type Type24 } from "./type24.js";

export type Scroll = {
  /** Scroll the page or a specific element */
  type: Type24;
  /** Direction to scroll @default Direction.Down */
  direction?: Direction;
  /** Query selector for the element to scroll */
  selector?: string;
};

export const scrollSchema: Schema<Scroll> = s.object<Scroll>({
  type: type24Schema,
  direction: s.defaulted(directionSchema, Direction.Down),
  selector: s.optional(s.string()),
});
