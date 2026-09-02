import { s, type Schema } from "../core/index.js";

export type Font = {
  family?: string;
};

export const fontSchema: Schema<Font> = s.object<Font>({
  family: s.optional(s.string()),
});
