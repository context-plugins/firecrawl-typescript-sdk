import { s, type Schema } from "../core/index.js";

export type Diff = {
  text?: string;
  json?: Record<string, unknown>;
};

export const diffSchema: Schema<Diff> = s.object<Diff>({
  text: s.optional(s.string()),
  json: s.optional(s.record(s.string(), s.unknown())),
});
