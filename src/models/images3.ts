import { s, type Schema } from "../core/index.js";

export type Images3 = {
  url: string;
  alt?: string;
};

export const images3Schema: Schema<Images3> = s.object<Images3>({
  url: s.string(),
  alt: s.optional(s.string()),
});
