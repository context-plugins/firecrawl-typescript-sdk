import { s, type Schema } from "../core/index.js";
import { directionSchema, type Direction } from "./direction.js";
import { type24Schema, type Type24 } from "./type24.js";

export type Scroll = {
  type: Type24;
  direction?: Direction;
  selector?: string;
};

export const scrollSchema: Schema<Scroll> = s.object<Scroll>({
  type: type24Schema,
  direction: s.optional(s.lazy(() => directionSchema)),
  selector: s.optional(s.string()),
});
