import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diffSchema, type Diff } from "./diff.js";
import { monitorPageJudgmentSchema, type MonitorPageJudgment } from "./monitor-page-judgment.js";
import { snapshotSchema, type Snapshot } from "./snapshot.js";
import { statusSameSchema, type StatusSame } from "./status-same.js";

export type MonitorCheckPage = {
  id?: string;
  targetId?: string;
  url?: string;
  status?: StatusSame;
  previousScrapeId?: string | null;
  currentScrapeId?: string | null;
  statusCode?: number | null;
  error?: string | null;
  /**
   * Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained
   * search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`,
   * `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).
   */
  metadata?: Record<string, unknown> | null;
  judgment?: MonitorPageJudgment | null;
  /**
   * Inline diff artifact when the page changed. The shape depends on what the monitor's
   * scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and
   * `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous,
   * current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and
   * `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).
   */
  diff?: Diff | null;
  /**
   * Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode
   * monitors; absent for markdown-only monitors.
   */
  snapshot?: Snapshot | null;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorCheckPageProperties: s.Shape<MonitorCheckPage> = {
  id: s.optional(s.string()),
  targetId: s.optional(s.string()),
  url: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusSameSchema)),
  previousScrapeId: s.optionalNullable(s.string()),
  currentScrapeId: s.optionalNullable(s.string()),
  statusCode: s.optionalNullable(s.int()),
  error: s.optionalNullable(s.string()),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  judgment: s.optionalNullable(s.lazy(() => monitorPageJudgmentSchema)),
  diff: s.optionalNullable(s.lazy(() => diffSchema)),
  snapshot: s.optionalNullable(s.lazy(() => snapshotSchema)),
  createdAt: s.optional(s.dateTime()),
};

export const monitorCheckPageInternalSchema: Schema<MonitorCheckPage> = s.object<MonitorCheckPage>(
  monitorCheckPageProperties,
  { additionalProperties: s.json() },
);

export const monitorCheckPageSchema: Schema<MonitorCheckPage> = s.lazySchema(() =>
  s.object<MonitorCheckPage>(
    {
      ...monitorCheckPageProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
