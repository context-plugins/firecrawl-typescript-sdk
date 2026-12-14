import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeMarkdown = {
  Markdown: "markdown",
} as const;
export type TypeMarkdown = (typeof TypeMarkdown)[keyof typeof TypeMarkdown] | (string & {});

export const typeMarkdownSchema: EnumSchema<TypeMarkdown> = s.enumOf<TypeMarkdown>(TypeMarkdown);
