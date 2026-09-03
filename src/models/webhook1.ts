import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { event1Schema, type Event1 } from "./event1.js";

export type Webhook1 = {
  url: string;
  headers?: Record<string, string>;
  metadata?: Record<string, unknown>;
  events?: Event1[];
};

export const webhook1Schema: Schema<Webhook1> = s.object<Webhook1>({
  url: s.string(),
  headers: s.optional(s.record(s.string(), s.string())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  events: s.optional(s.array(s.lazy(() => event1Schema))),
});
