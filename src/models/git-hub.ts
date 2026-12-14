import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeGitHubSchema, type TypeGitHub } from "./type-git-hub.js";

export type GitHub = {
  type: TypeGitHub;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gitHubSchema: Schema<GitHub> = s.object<GitHub>(
  {
    type: typeGitHubSchema,
  },
  { additionalProperties: s.json() },
);
