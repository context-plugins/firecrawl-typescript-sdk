import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";

export type Scroll = {
  type: "scroll";
  direction?: Direction;
  selector?: string;
};

export const scrollSchema: Schema<Scroll> = s.object<Scroll>({
  type: s.literal("scroll"),
  direction: s.optional(s.lazy(() => directionSchema)),
  selector: s.optional(s.string()),
});
