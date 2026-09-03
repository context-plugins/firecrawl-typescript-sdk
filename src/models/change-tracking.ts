import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type ChangeTracking = {
  type: "changeTracking";
  modes?: Mode[];
  schema?: Record<string, unknown>;
  prompt?: string;
  tag?: string | null;
};

export const changeTrackingSchema: Schema<ChangeTracking> = s.object<ChangeTracking>({
  type: s.literal("changeTracking"),
  modes: s.optional(s.array(s.lazy(() => modeSchema))),
  schema: s.optional(s.record(s.string(), s.unknown())),
  prompt: s.optional(s.string()),
  tag: s.optionalNullable(s.string()),
});
