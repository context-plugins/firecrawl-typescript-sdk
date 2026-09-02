import { s, type Schema } from "../core/index.js";
import { confidenceSchema, type Confidence } from "./confidence.js";
import { meaningfulChangeSchema, type MeaningfulChange } from "./meaningful-change.js";

export type MonitorPageJudgment = {
  meaningful?: boolean;
  confidence?: Confidence;
  reason?: string;
  meaningfulChanges?: MeaningfulChange[];
};

export const monitorPageJudgmentSchema: Schema<MonitorPageJudgment> = s.object<MonitorPageJudgment>({
  meaningful: s.optional(s.boolean()),
  confidence: s.optional(s.lazy(() => confidenceSchema)),
  reason: s.optional(s.string()),
  meaningfulChanges: s.optional(s.array(s.lazy(() => meaningfulChangeSchema))),
});
