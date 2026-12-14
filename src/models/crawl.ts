import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionsInternalSchema, optionsSchema, type Options } from "./options.js";

export type Crawl = {
  /** The unique identifier of the crawl */
  id: string;
  /** The ID of the team that owns the crawl */
  teamId: string;
  /** The origin URL of the crawl */
  url: string;
  /** The crawler options used for this crawl */
  options: Options;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlProperties: s.Shape<Crawl> = {
  id: s.string(),
  teamId: s.string(),
  url: s.string(),
  options: optionsInternalSchema,
};

export const crawlInternalSchema: Schema<Crawl> = s.object<Crawl>(crawlProperties, {
  additionalProperties: s.json(),
});

export const crawlSchema: Schema<Crawl> = s.lazySchema(() =>
  s.object<Crawl>(
    {
      ...crawlProperties,
      url: s.string().check(s.url()),
      options: optionsSchema,
    },
    { additionalProperties: s.json() },
  ),
);
