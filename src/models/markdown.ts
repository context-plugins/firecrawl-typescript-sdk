import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Markdown = {
  type: "markdown";
};

export const markdownSchema: Schema<Markdown> = s.object<Markdown>({
  type: s.literal("markdown"),
});
