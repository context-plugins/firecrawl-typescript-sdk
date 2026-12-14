import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataInternalSchema, dataSchema, type Data } from "./data.js";

export type MonitorCheckDetailResponse = {
  success?: boolean;
  /** URL to fetch the next page of monitor check page results, if any. */
  next?: string | null;
  data?: Data;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorCheckDetailResponseProperties: s.Shape<MonitorCheckDetailResponse> = {
  success: s.optional(s.boolean()),
  next: s.optionalNullable(s.string()),
  data: s.optional(s.lazy(() => dataInternalSchema)),
};

export const monitorCheckDetailResponseInternalSchema: Schema<MonitorCheckDetailResponse> =
  s.object<MonitorCheckDetailResponse>(monitorCheckDetailResponseProperties, {
    additionalProperties: s.json(),
  });

export const monitorCheckDetailResponseSchema: Schema<MonitorCheckDetailResponse> = s.lazySchema(() =>
  s.object<MonitorCheckDetailResponse>(
    {
      ...monitorCheckDetailResponseProperties,
      data: s.optional(s.lazy(() => dataSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
