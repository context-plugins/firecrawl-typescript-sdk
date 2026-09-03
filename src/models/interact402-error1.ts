import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Interact402Error1 = {
  error?: string;
};

export const interact402Error1Schema: Schema<Interact402Error1> = s.object<Interact402Error1>({
  error: s.optional(s.string()),
});
