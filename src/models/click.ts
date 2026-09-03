import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Click = {
  type: "click";
  selector: string;
  all?: boolean;
};

export const clickSchema: Schema<Click> = s.object<Click>({
  type: s.literal("click"),
  selector: s.string(),
  all: s.optional(s.boolean()),
});
