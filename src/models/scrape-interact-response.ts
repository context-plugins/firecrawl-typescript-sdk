import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScrapeInteractResponse = {
  success?: boolean;
  /**
   * Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect
   * directly with Playwright, Puppeteer, or any CDP client.
   */
  cdpUrl?: string | null;
  /** Read-only live view URL for the browser session */
  liveViewUrl?: string | null;
  /** Interactive live view URL (viewers can control the browser) */
  interactiveLiveViewUrl?: string | null;
  /** AI agent's final response (only present when using prompt) */
  output?: string | null;
  /** Standard output from the code execution */
  stdout?: string | null;
  /** Standard output (alias for stdout) */
  result?: string | null;
  /** Standard error output from the code execution */
  stderr?: string | null;
  /** Exit code of the executed process */
  exitCode?: number | null;
  /** Whether the process was killed due to timeout */
  killed?: boolean;
  /** Error message if the code raised an exception */
  error?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrapeInteractResponseSchema: Schema<ScrapeInteractResponse> = s.object<ScrapeInteractResponse>(
  {
    success: s.optional(s.boolean()),
    cdpUrl: s.optionalNullable(s.string()),
    liveViewUrl: s.optionalNullable(s.string()),
    interactiveLiveViewUrl: s.optionalNullable(s.string()),
    output: s.optionalNullable(s.string()),
    stdout: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
    stderr: s.optionalNullable(s.string()),
    exitCode: s.optionalNullable(s.int()),
    killed: s.optional(s.boolean()),
    error: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
