import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InteractResponse = {
  success?: boolean;
  /** The unique session identifier */
  id?: string;
  /** WebSocket URL for Chrome DevTools Protocol access */
  cdpUrl?: string;
  /** URL to view the interact session in real time */
  liveViewUrl?: string;
  /** URL to interact with the interact session in real time (click, type, scroll) */
  interactiveLiveViewUrl?: string;
  /** When the session will expire based on TTL */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactResponseSchema: Schema<InteractResponse> = s.object<InteractResponse>(
  {
    success: s.optional(s.boolean()),
    id: s.optional(s.string()),
    cdpUrl: s.optional(s.string()),
    liveViewUrl: s.optional(s.string()),
    interactiveLiveViewUrl: s.optional(s.string()),
    expiresAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
