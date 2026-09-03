import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { profile1Schema, type Profile1 } from "./profile1.js";

export type InteractRequest = {
  ttl?: number;
  activityTtl?: number;
  streamWebView?: boolean;
  profile?: Profile1;
};

export const interactRequestSchema: Schema<InteractRequest> = s.object<InteractRequest>({
  ttl: s.optional(s.number()),
  activityTtl: s.optional(s.number()),
  streamWebView: s.optional(s.boolean()),
  profile: s.optional(s.lazy(() => profile1Schema)),
});
