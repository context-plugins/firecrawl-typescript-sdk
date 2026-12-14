import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksMapResponse = {
  url: string;
  /** The title of the page, if available. */
  title?: string;
  /** A description of the page, if available. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linksMapResponseProperties: s.Shape<LinksMapResponse> = {
  url: s.string(),
  title: s.optional(s.string()),
  description: s.optional(s.string()),
};

export const linksMapResponseInternalSchema: Schema<LinksMapResponse> = s.object<LinksMapResponse>(
  linksMapResponseProperties,
  { additionalProperties: s.json() },
);

export const linksMapResponseSchema: Schema<LinksMapResponse> = s.lazySchema(() =>
  s.object<LinksMapResponse>(
    {
      ...linksMapResponseProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
