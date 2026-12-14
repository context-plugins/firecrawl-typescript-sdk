import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Set to `only` to limit the search to indexed agent-skill files. */
export const SkillsSearchDeveloperRequest = {
  Only: "only",
} as const;
export type SkillsSearchDeveloperRequest =
  | (typeof SkillsSearchDeveloperRequest)[keyof typeof SkillsSearchDeveloperRequest]
  | (string & {});

export const skillsSearchDeveloperRequestSchema: EnumSchema<SkillsSearchDeveloperRequest> =
  s.enumOf<SkillsSearchDeveloperRequest>(SkillsSearchDeveloperRequest);
