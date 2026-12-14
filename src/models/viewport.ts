import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Viewport = {
  /** The width of the viewport in pixels */
  width: number;
  /** The height of the viewport in pixels */
  height: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewportSchema: Schema<Viewport> = s.object<Viewport>(
  {
    width: s.int(),
    height: s.int(),
  },
  { additionalProperties: s.json() },
);
