import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PressAKey = {
  type: "press";
  key: string;
};

export const pressAKeySchema: Schema<PressAKey> = s.object<PressAKey>({
  type: s.literal("press"),
  key: s.string(),
});
