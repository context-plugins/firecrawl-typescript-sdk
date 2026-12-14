import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointDataSchema, type EndpointData } from "./endpoint-data.js";

export type DataTeamActivityResponse = {
  /** The job ID. Use this with the corresponding GET endpoint to retrieve results. */
  id?: string;
  /** The endpoint used for this job */
  endpoint?: EndpointData;
  /** The API version used for this request */
  apiVersion?: string;
  /** When the job was created */
  createdAt?: Date;
  /** The URL or query that was submitted */
  target?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTeamActivityResponseSchema: Schema<DataTeamActivityResponse> =
  s.object<DataTeamActivityResponse>(
    {
      id: s.optional(s.string()),
      endpoint: s.optional(s.lazy(() => endpointDataSchema)),
      apiVersion: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      target: s.optionalNullable(s.string()),
      _keysMap: {
        apiVersion: "api_version",
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
