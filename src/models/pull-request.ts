import { s, type EnumSchema } from "../core/index.js";

export const PullRequest = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type PullRequest = (typeof PullRequest)[keyof typeof PullRequest] | (string & {});

export const pullRequestSchema: EnumSchema<PullRequest> = s.enumOf<PullRequest>(PullRequest);
