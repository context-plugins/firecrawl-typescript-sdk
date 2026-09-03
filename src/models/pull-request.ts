import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PullRequest = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type PullRequest = (typeof PullRequest)[keyof typeof PullRequest] | (string & {});

export const pullRequestSchema: EnumSchema<PullRequest> = s.enumOf<PullRequest>(PullRequest);
