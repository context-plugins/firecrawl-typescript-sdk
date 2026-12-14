import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeMarkdownSchema, type TypeMarkdown } from "./type-markdown.js";

export type Markdown = {
  type: TypeMarkdown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const markdownSchema: Schema<Markdown> = s.object<Markdown>(
  {
    type: typeMarkdownSchema,
  },
  { additionalProperties: s.json() },
);
