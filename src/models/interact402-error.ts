import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Interact402Error = {
  error?: string;
};

export const interact402ErrorSchema: Schema<Interact402Error> = s.object<Interact402Error>({
  error: s.optional(s.string()),
});
