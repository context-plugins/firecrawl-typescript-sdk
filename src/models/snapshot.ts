import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode
 * monitors; absent for markdown-only monitors.
 */
export type Snapshot = {
  /**
   * The full structured JSON extracted on this run, matching the schema/prompt declared on the
   * target's `changeTracking` format.
   */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>(
  {
    json: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
