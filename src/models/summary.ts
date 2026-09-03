import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Summary = {
  type: "summary";
};

export const summarySchema: Schema<Summary> = s.object<Summary>({
  type: s.literal("summary"),
});
