import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksMapResponseInternalSchema,
  linksMapResponseSchema,
  type LinksMapResponse,
} from "./links-map-response.js";

export type MapResponse = {
  success?: boolean;
  links?: LinksMapResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mapResponseProperties: s.Shape<MapResponse> = {
  success: s.optional(s.boolean()),
  links: s.optional(s.array(s.lazy(() => linksMapResponseInternalSchema))),
};

export const mapResponseInternalSchema: Schema<MapResponse> = s.object<MapResponse>(mapResponseProperties, {
  additionalProperties: s.json(),
});

export const mapResponseSchema: Schema<MapResponse> = s.lazySchema(() =>
  s.object<MapResponse>(
    {
      ...mapResponseProperties,
      links: s.optional(s.array(s.lazy(() => linksMapResponseSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
