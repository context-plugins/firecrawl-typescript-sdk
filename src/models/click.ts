import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type21Schema, type Type21 } from "./type21.js";

export type Click = {
  type: Type21;
  selector: string;
  all?: boolean;
};

export const clickSchema: Schema<Click> = s.object<Click>({
  type: type21Schema,
  selector: s.string(),
  all: s.optional(s.boolean()),
});
