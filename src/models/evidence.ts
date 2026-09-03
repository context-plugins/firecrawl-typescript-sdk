import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Evidence = {
  pathOrUrl?: string;
  reason?: string;
};

export const evidenceSchema: Schema<Evidence> = s.object<Evidence>({
  pathOrUrl: s.optional(s.string()),
  reason: s.optional(s.string()),
});
