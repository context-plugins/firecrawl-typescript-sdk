import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypesDoc = {
  Doc: "doc",
  Issue: "issue",
  PullRequest: "pull_request",
  Readme: "readme",
} as const;
export type TypesDoc = (typeof TypesDoc)[keyof typeof TypesDoc] | (string & {});

export const typesDocSchema: EnumSchema<TypesDoc> = s.enumOf<TypesDoc>(TypesDoc);
