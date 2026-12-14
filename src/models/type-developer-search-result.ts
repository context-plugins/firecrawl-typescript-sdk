import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Result kind. */
export const TypeDeveloperSearchResult = {
  Doc: "doc",
  Issue: "issue",
  PullRequest: "pull_request",
  Readme: "readme",
} as const;
export type TypeDeveloperSearchResult =
  | (typeof TypeDeveloperSearchResult)[keyof typeof TypeDeveloperSearchResult]
  | (string & {});

export const typeDeveloperSearchResultSchema: EnumSchema<TypeDeveloperSearchResult> =
  s.enumOf<TypeDeveloperSearchResult>(TypeDeveloperSearchResult);
