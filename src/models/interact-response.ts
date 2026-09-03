import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type InteractResponse = {
  success?: boolean;
  id?: string;
  cdpUrl?: string;
  liveViewUrl?: string;
  interactiveLiveViewUrl?: string;
  expiresAt?: Date;
};

export const interactResponseSchema: Schema<InteractResponse> = s.object<InteractResponse>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
  cdpUrl: s.optional(s.string()),
  liveViewUrl: s.optional(s.string()),
  interactiveLiveViewUrl: s.optional(s.string()),
  expiresAt: s.optional(s.dateTime()),
});
