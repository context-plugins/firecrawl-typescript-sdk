import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The result of the comparison between the two page versions. 'new' means this page did not exist
 * before, 'same' means content has not changed, 'changed' means content has changed, 'removed'
 * means the page was removed.
 */
export const ChangeStatus = {
  New: "new",
  Same: "same",
  Changed: "changed",
  Removed: "removed",
} as const;
export type ChangeStatus = (typeof ChangeStatus)[keyof typeof ChangeStatus] | (string & {});

export const changeStatusSchema: EnumSchema<ChangeStatus> = s.enumOf<ChangeStatus>(ChangeStatus);
