import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Wait for a specified amount of milliseconds */
export const TypeWaitByDuration = {
  Wait: "wait",
} as const;
export type TypeWaitByDuration = (typeof TypeWaitByDuration)[keyof typeof TypeWaitByDuration] | (string & {});

export const typeWaitByDurationSchema: EnumSchema<TypeWaitByDuration> =
  s.enumOf<TypeWaitByDuration>(TypeWaitByDuration);
