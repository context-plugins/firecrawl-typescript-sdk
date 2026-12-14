import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { docSchema, type Doc } from "./doc.js";
import { issueSchema, type Issue } from "./issue.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";
import { readmeSchema, type Readme } from "./readme.js";

/**
 * Outcome for each result type. Check this when an expected result type is missing: `skipped` means
 * your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap
 * came from the index or from a filter, not from the query. A repository filter is one such cause —
 * see [how the repository filters scope a
 * search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).
 */
export type Coverage = {
  doc?: Doc;
  issue?: Issue;
  pullRequest?: PullRequest;
  readme?: Readme;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageSchema: Schema<Coverage> = s.object<Coverage>(
  {
    doc: s.optional(s.lazy(() => docSchema)),
    issue: s.optional(s.lazy(() => issueSchema)),
    pullRequest: s.optional(s.lazy(() => pullRequestSchema)),
    readme: s.optional(s.lazy(() => readmeSchema)),
    _keysMap: {
      pullRequest: "pull_request",
    },
  },
  { additionalProperties: s.json() },
);
