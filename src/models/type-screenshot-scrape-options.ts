import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Take a screenshot. The links will be in the response's `actions.screenshots` array. */
export const TypeScreenshotScrapeOptions = {
  Screenshot: "screenshot",
} as const;
export type TypeScreenshotScrapeOptions =
  | (typeof TypeScreenshotScrapeOptions)[keyof typeof TypeScreenshotScrapeOptions]
  | (string & {});

export const typeScreenshotScrapeOptionsSchema: EnumSchema<TypeScreenshotScrapeOptions> =
  s.enumOf<TypeScreenshotScrapeOptions>(TypeScreenshotScrapeOptions);
