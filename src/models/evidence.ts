import { s, type Schema } from "../core/index.js";

export type Evidence = {
  pathOrUrl?: string;
  reason?: string;
};

export const evidenceSchema: Schema<Evidence> = s.object<Evidence>({
  pathOrUrl: s.optional(s.string()),
  reason: s.optional(s.string()),
});
