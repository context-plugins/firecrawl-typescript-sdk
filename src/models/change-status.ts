import { s, type EnumSchema } from "../core/index.js";

export const ChangeStatus = {
  New: "new",
  Same: "same",
  Changed: "changed",
  Removed: "removed",
} as const;
export type ChangeStatus = (typeof ChangeStatus)[keyof typeof ChangeStatus] | (string & {});

export const changeStatusSchema: EnumSchema<ChangeStatus> = s.enumOf<ChangeStatus>(ChangeStatus);
