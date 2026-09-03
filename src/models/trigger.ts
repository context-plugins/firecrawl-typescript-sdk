import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Trigger = {
  Scheduled: "scheduled",
  Manual: "manual",
} as const;
export type Trigger = (typeof Trigger)[keyof typeof Trigger] | (string & {});

export const triggerSchema: EnumSchema<Trigger> = s.enumOf<Trigger>(Trigger);
