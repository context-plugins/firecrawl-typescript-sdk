import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { confidenceSchema, type Confidence } from "./confidence.js";
import { meaningfulChangeSchema, type MeaningfulChange } from "./meaningful-change.js";

export type MonitorPageJudgment = {
  /** Whether the changed page is meaningful for the monitor goal. */
  meaningful?: boolean;
  confidence?: Confidence;
  reason?: string;
  /** Goal-relevant changes selected by the judge from the page diff. */
  meaningfulChanges?: MeaningfulChange[];
};

export const monitorPageJudgmentSchema: Schema<MonitorPageJudgment> = s.object<MonitorPageJudgment>({
  meaningful: s.optional(s.boolean()),
  confidence: s.optional(s.lazy(() => confidenceSchema)),
  reason: s.optional(s.string()),
  meaningfulChanges: s.optional(s.array(s.lazy(() => meaningfulChangeSchema))),
});
