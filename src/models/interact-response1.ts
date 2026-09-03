import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";

export type InteractResponse1 = {
  success?: boolean;
  sessions?: Session[];
};

export const interactResponse1Schema: Schema<InteractResponse1> = s.object<InteractResponse1>({
  success: s.optional(s.boolean()),
  sessions: s.optional(s.array(s.lazy(() => sessionSchema))),
});
