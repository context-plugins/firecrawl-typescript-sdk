import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type GitHub = {
  type: "github";
};

export const gitHubSchema: Schema<GitHub> = s.object<GitHub>({
  type: s.literal("github"),
});
