import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusDestroyed = {
  Active: "active",
  Destroyed: "destroyed",
} as const;
export type StatusDestroyed = (typeof StatusDestroyed)[keyof typeof StatusDestroyed] | (string & {});

export const statusDestroyedSchema: EnumSchema<StatusDestroyed> = s.enumOf<StatusDestroyed>(StatusDestroyed);
