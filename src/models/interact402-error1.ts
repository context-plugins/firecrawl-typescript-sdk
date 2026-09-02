import { s, type Schema } from "../core/index.js";

export type Interact402Error1 = {
  error?: string;
};

export const interact402Error1Schema: Schema<Interact402Error1> = s.object<Interact402Error1>({
  error: s.optional(s.string()),
});
