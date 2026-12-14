import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDestroyedSchema, type StatusDestroyed } from "./status-destroyed.js";

export type Session = {
  id?: string;
  status?: StatusDestroyed;
  cdpUrl?: string;
  liveViewUrl?: string;
  /** URL to interact with the interact session in real time (click, type, scroll) */
  interactiveLiveViewUrl?: string;
  streamWebView?: boolean;
  createdAt?: Date;
  lastActivity?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    id: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDestroyedSchema)),
    cdpUrl: s.optional(s.string()),
    liveViewUrl: s.optional(s.string()),
    interactiveLiveViewUrl: s.optional(s.string()),
    streamWebView: s.optional(s.boolean()),
    createdAt: s.optional(s.dateTime()),
    lastActivity: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
