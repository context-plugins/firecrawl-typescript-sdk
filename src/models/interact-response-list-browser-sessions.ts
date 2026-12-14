import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";

export type InteractResponseListBrowserSessions = {
  success?: boolean;
  sessions?: Session[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactResponseListBrowserSessionsSchema: Schema<InteractResponseListBrowserSessions> =
  s.object<InteractResponseListBrowserSessions>(
    {
      success: s.optional(s.boolean()),
      sessions: s.optional(s.array(s.lazy(() => sessionSchema))),
    },
    { additionalProperties: s.json() },
  );
