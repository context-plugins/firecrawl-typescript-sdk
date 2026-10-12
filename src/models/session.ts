import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { status10Schema, type Status10 } from "./status10.js";

export type Session = {
  id?: string;
  status?: Status10;
  cdpUrl?: string;
  liveViewUrl?: string;
  /** URL to interact with the interact session in real time (click, type, scroll) */
  interactiveLiveViewUrl?: string;
  streamWebView?: boolean;
  createdAt?: Date;
  lastActivity?: Date;
};

export const sessionSchema: Schema<Session> = s.object<Session>({
  id: s.optional(s.string()),
  status: s.optional(s.lazy(() => status10Schema)),
  cdpUrl: s.optional(s.string()),
  liveViewUrl: s.optional(s.string()),
  interactiveLiveViewUrl: s.optional(s.string()),
  streamWebView: s.optional(s.boolean()),
  createdAt: s.optional(s.dateTime()),
  lastActivity: s.optional(s.dateTime()),
});
