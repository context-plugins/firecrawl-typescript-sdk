import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The visibility of the current page/URL. 'visible' means the URL was discovered through an organic
 * route (links or sitemap), 'hidden' means the URL was discovered through memory from previous
 * crawls.
 */
export const Visibility = {
  Visible: "visible",
  Hidden: "hidden",
} as const;
export type Visibility = (typeof Visibility)[keyof typeof Visibility] | (string & {});

export const visibilitySchema: EnumSchema<Visibility> = s.enumOf<Visibility>(Visibility);
