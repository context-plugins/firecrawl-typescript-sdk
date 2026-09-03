import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type WriteText = {
  type: "write";
  text: string;
};

export const writeTextSchema: Schema<WriteText> = s.object<WriteText>({
  type: s.literal("write"),
  text: s.string(),
});
