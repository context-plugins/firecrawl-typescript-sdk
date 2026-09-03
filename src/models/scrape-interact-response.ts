import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScrapeInteractResponse = {
  success?: boolean;
  cdpUrl?: string | null;
  liveViewUrl?: string | null;
  interactiveLiveViewUrl?: string | null;
  output?: string | null;
  stdout?: string | null;
  result?: string | null;
  stderr?: string | null;
  exitCode?: number | null;
  killed?: boolean;
  error?: string | null;
};

export const scrapeInteractResponseSchema: Schema<ScrapeInteractResponse> = s.object<ScrapeInteractResponse>({
  success: s.optional(s.boolean()),
  cdpUrl: s.optionalNullable(s.string()),
  liveViewUrl: s.optionalNullable(s.string()),
  interactiveLiveViewUrl: s.optionalNullable(s.string()),
  output: s.optionalNullable(s.string()),
  stdout: s.optionalNullable(s.string()),
  result: s.optionalNullable(s.string()),
  stderr: s.optionalNullable(s.string()),
  exitCode: s.optionalNullable(s.number()),
  killed: s.optional(s.boolean()),
  error: s.optionalNullable(s.string()),
});
