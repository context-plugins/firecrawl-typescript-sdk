import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeScreenshot = {
  Screenshot: "screenshot",
} as const;
export type TypeScreenshot = (typeof TypeScreenshot)[keyof typeof TypeScreenshot] | (string & {});

export const typeScreenshotSchema: EnumSchema<TypeScreenshot> = s.enumOf<TypeScreenshot>(TypeScreenshot);
