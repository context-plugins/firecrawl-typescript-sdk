import { s, type Schema } from "../core/index.js";

export type Images4 = {
  url: string;
  alt?: string | null;
};

export const images4Schema: Schema<Images4> = s.object<Images4>({
  url: s.string(),
  alt: s.optionalNullable(s.string()),
});
