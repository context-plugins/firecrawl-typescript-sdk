import { s, type Schema } from "../core/index.js";
import { sessionSchema, type Session } from "./session.js";

export type InteractResponse1 = {
  success?: boolean;
  sessions?: Session[];
};

export const interactResponse1Schema: Schema<InteractResponse1> = s.object<InteractResponse1>({
  success: s.optional(s.boolean()),
  sessions: s.optional(s.array(s.lazy(() => sessionSchema))),
});
