import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type40Schema, type Type40 } from "./type40.js";

export type Web = {
  type: Type40;
  tbs?: string;
  location?: string;
};

export const webSchema: Schema<Web> = s.object<Web>({
  type: type40Schema,
  tbs: s.optional(s.string()),
  location: s.optional(s.string()),
});
