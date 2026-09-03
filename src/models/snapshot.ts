import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Snapshot = {
  json?: Record<string, unknown>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>({
  json: s.optional(s.record(s.string(), s.unknown())),
});
