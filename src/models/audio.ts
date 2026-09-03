import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Audio = {
  type: "audio";
};

export const audioSchema: Schema<Audio> = s.object<Audio>({
  type: s.literal("audio"),
});
