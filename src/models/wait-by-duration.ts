import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type WaitByDuration = {
  type: "wait";
  milliseconds: number;
};

export const waitByDurationSchema: Schema<WaitByDuration> = s.object<WaitByDuration>({
  type: s.literal("wait"),
  milliseconds: s.number(),
});
