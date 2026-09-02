import { s, type EnumSchema } from "../core/index.js";

export const Trigger = {
  Scheduled: "scheduled",
  Manual: "manual",
} as const;
export type Trigger = (typeof Trigger)[keyof typeof Trigger] | (string & {});

export const triggerSchema: EnumSchema<Trigger> = s.enumOf<Trigger>(Trigger);
