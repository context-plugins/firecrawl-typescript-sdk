import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type18Schema, type Type18 } from "./type18.js";

export type WaitByDuration = {
  /** Wait for a specified amount of milliseconds */
  type: Type18;
  /** Number of milliseconds to wait */
  milliseconds: number;
};

export const waitByDurationSchema: Schema<WaitByDuration> = s.object<WaitByDuration>({
  type: type18Schema,
  milliseconds: s.int(),
});
