import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { diffSchema, type Diff } from "./diff.js";
import { monitorPageJudgmentSchema, type MonitorPageJudgment } from "./monitor-page-judgment.js";
import { snapshotSchema, type Snapshot } from "./snapshot.js";
import { status3Schema, type Status3 } from "./status3.js";

export type MonitorCheckPage = {
  id?: string;
  targetId?: string;
  url?: string;
  status?: Status3;
  previousScrapeId?: string | null;
  currentScrapeId?: string | null;
  statusCode?: number | null;
  error?: string | null;
  metadata?: Record<string, unknown> | null;
  judgment?: MonitorPageJudgment | null;
  diff?: Diff | null;
  snapshot?: Snapshot | null;
  createdAt?: Date;
};

export const monitorCheckPageSchema: Schema<MonitorCheckPage> = s.object<MonitorCheckPage>({
  id: s.optional(s.string()),
  targetId: s.optional(s.string()),
  url: s.optional(s.string()),
  status: s.optional(s.lazy(() => status3Schema)),
  previousScrapeId: s.optionalNullable(s.string()),
  currentScrapeId: s.optionalNullable(s.string()),
  statusCode: s.optionalNullable(s.number()),
  error: s.optionalNullable(s.string()),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  judgment: s.optionalNullable(s.lazy(() => monitorPageJudgmentSchema)),
  diff: s.optionalNullable(s.lazy(() => diffSchema)),
  snapshot: s.optionalNullable(s.lazy(() => snapshotSchema)),
  createdAt: s.optional(s.dateTime()),
});
