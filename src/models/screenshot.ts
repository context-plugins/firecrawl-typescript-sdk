import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeScreenshotSchema, type TypeScreenshot } from "./type-screenshot.js";
import { viewportSchema, type Viewport } from "./viewport.js";

export type Screenshot = {
  type: TypeScreenshot;
  /**
   * Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current
   * viewport.
   *
   * @default false
   */
  fullPage?: boolean;
  /** The quality of the screenshot, from 1 to 100. 100 is the highest quality. */
  quality?: number;
  viewport?: Viewport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const screenshotSchema: Schema<Screenshot> = s.object<Screenshot>(
  {
    type: typeScreenshotSchema,
    fullPage: s.defaulted(s.boolean(), false),
    quality: s.optional(s.int()),
    viewport: s.optional(s.lazy(() => viewportSchema)),
  },
  { additionalProperties: s.json() },
);
