import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { changeStatusSchema, type ChangeStatus } from "./change-status.js";
import { visibilitySchema, type Visibility } from "./visibility.js";

export type ChangeTracking1 = {
  previousScrapeAt?: Date | null;
  changeStatus?: ChangeStatus;
  visibility?: Visibility;
  diff?: string | null;
  json?: Record<string, unknown> | null;
};

export const changeTracking1Schema: Schema<ChangeTracking1> = s.object<ChangeTracking1>({
  previousScrapeAt: s.optionalNullable(s.dateTime()),
  changeStatus: s.optional(s.lazy(() => changeStatusSchema)),
  visibility: s.optional(s.lazy(() => visibilitySchema)),
  diff: s.optionalNullable(s.string()),
  json: s.optionalNullable(s.record(s.string(), s.unknown())),
});
