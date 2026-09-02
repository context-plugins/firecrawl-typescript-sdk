import { s, type Schema } from "../core/index.js";

export type InteractResponse2 = {
  success?: boolean;
  sessionDurationMs?: number;
  creditsBilled?: number;
};

export const interactResponse2Schema: Schema<InteractResponse2> = s.object<InteractResponse2>({
  success: s.optional(s.boolean()),
  sessionDurationMs: s.optional(s.number()),
  creditsBilled: s.optional(s.number()),
});
