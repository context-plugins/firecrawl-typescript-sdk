import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type43Schema, type Type43 } from "./type43.js";

export type GitHub = {
  type: Type43;
};

export const gitHubSchema: Schema<GitHub> = s.object<GitHub>({
  type: type43Schema,
});
