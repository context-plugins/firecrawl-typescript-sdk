import { s, type Schema } from "../core/index.js";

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
