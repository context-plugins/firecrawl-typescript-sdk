import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataDataInternalSchema, metadataDataSchema, type MetadataData } from "./metadata-data.js";

export type DataWithMarkdown = {
  markdown?: string;
  /** HTML version of the content on page if `includeHtml` is true */
  html?: string | null;
  /** Raw HTML content of the page if `includeRawHtml` is true */
  rawHtml?: string | null;
  /** List of links on the page if `includeLinks` is true */
  links?: string[];
  /** Screenshot of the page if `includeScreenshot` is true */
  screenshot?: string | null;
  metadata?: MetadataData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataWithMarkdownProperties: s.Shape<DataWithMarkdown> = {
  markdown: s.optional(s.string()),
  html: s.optionalNullable(s.string()),
  rawHtml: s.optionalNullable(s.string()),
  links: s.optional(s.array(s.string())),
  screenshot: s.optionalNullable(s.string()),
  metadata: s.optional(s.lazy(() => metadataDataInternalSchema)),
};

export const dataWithMarkdownInternalSchema: Schema<DataWithMarkdown> = s.object<DataWithMarkdown>(
  dataWithMarkdownProperties,
  { additionalProperties: s.json() },
);

export const dataWithMarkdownSchema: Schema<DataWithMarkdown> = s.lazySchema(() =>
  s.object<DataWithMarkdown>(
    {
      ...dataWithMarkdownProperties,
      metadata: s.optional(s.lazy(() => metadataDataSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
