import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ChangeStatus = {
  New: "new",
  Same: "same",
  Changed: "changed",
  Removed: "removed",
} as const;
export type ChangeStatus = (typeof ChangeStatus)[keyof typeof ChangeStatus] | (string & {});

export const changeStatusSchema: EnumSchema<ChangeStatus> = s.enumOf<ChangeStatus>(ChangeStatus);
