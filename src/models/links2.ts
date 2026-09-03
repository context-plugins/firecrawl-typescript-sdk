import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Links2 = {
  url: string;
  title?: string;
  description?: string;
};

export const links2Schema: Schema<Links2> = s.object<Links2>({
  url: s.string(),
  title: s.optional(s.string()),
  description: s.optional(s.string()),
});
