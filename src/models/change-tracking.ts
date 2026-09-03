import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import { type9Schema, type Type9 } from "./type9.js";

export type ChangeTracking = {
  type: Type9;
  modes?: Mode[];
  schema?: Record<string, unknown>;
  prompt?: string;
  tag?: string | null;
};

export const changeTrackingSchema: Schema<ChangeTracking> = s.object<ChangeTracking>({
  type: type9Schema,
  modes: s.optional(s.array(s.lazy(() => modeSchema))),
  schema: s.optional(s.record(s.string(), s.unknown())),
  prompt: s.optional(s.string()),
  tag: s.optionalNullable(s.string()),
});
