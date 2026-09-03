import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Font = {
  family?: string;
};

export const fontSchema: Schema<Font> = s.object<Font>({
  family: s.optional(s.string()),
});
