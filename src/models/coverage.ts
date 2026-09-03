import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { docSchema, type Doc } from "./doc.js";
import { issueSchema, type Issue } from "./issue.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";
import { readmeSchema, type Readme } from "./readme.js";

export type Coverage = {
  doc?: Doc;
  issue?: Issue;
  pullRequest?: PullRequest;
  readme?: Readme;
};

export const coverageSchema: Schema<Coverage> = s.object<Coverage>({
  doc: s.optional(s.lazy(() => docSchema)),
  issue: s.optional(s.lazy(() => issueSchema)),
  pullRequest: s.optional(s.lazy(() => pullRequestSchema)),
  readme: s.optional(s.lazy(() => readmeSchema)),
  _keysMap: {
    pullRequest: "pull_request",
  },
});
