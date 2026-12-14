import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSame = {
  Same: "same",
  New: "new",
  Changed: "changed",
  Removed: "removed",
  Error: "error",
} as const;
export type StatusSame = (typeof StatusSame)[keyof typeof StatusSame] | (string & {});

export const statusSameSchema: EnumSchema<StatusSame> = s.enumOf<StatusSame>(StatusSame);
