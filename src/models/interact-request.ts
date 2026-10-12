import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { profile1Schema, type Profile1 } from "./profile1.js";

export type InteractRequest = {
  /** Total time-to-live in seconds for the interact session @default 300 */
  ttl?: number;
  /** Time in seconds before the session is destroyed due to inactivity */
  activityTtl?: number;
  /** Whether to stream a live view of the browser @default true */
  streamWebView?: boolean;
  /**
   * Enable persistent storage across interact sessions. Data saved in one session can be loaded in
   * a later session using the same name.
   */
  profile?: Profile1;
};

export const interactRequestSchema: Schema<InteractRequest> = s.object<InteractRequest>({
  ttl: s.defaulted(s.int(), 300),
  activityTtl: s.optional(s.int()),
  streamWebView: s.defaulted(s.boolean(), true),
  profile: s.optional(s.lazy(() => profile1Schema)),
});
