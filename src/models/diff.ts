import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Inline diff artifact when the page changed. The shape depends on what the monitor's
 * scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and
 * `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous,
 * current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and
 * `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).
 */
export type Diff = {
  /** Unified markdown diff. Present on markdown-only and mixed-mode monitors. */
  text?: string;
  /**
   * For markdown-only monitors, a parseDiff AST `{ files: [...] }`. For JSON-extraction (and
   * mixed-mode) monitors, a per-field `{ previous, current }` map keyed by the JSON path into the
   * extraction (e.g. `plans[0].price`).
   */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diffSchema: Schema<Diff> = s.object<Diff>(
  {
    text: s.optional(s.string()),
    json: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
