import { s, type Schema } from "../core/index.js";

export type Snapshot = {
  json?: Record<string, unknown>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>({
  json: s.optional(s.record(s.string(), s.unknown())),
});
