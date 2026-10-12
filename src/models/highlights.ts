import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type16Schema, type Type16 } from "./type16.js";

/**
 * Find relevant source text from the page. Returns the selected text in the response `highlights`
 * field.
 */
export type Highlights = {
  type: Type16;
  /** The text-selection query to run against the page. Maximum 10,000 characters. */
  query: string;
};

export const highlightsSchema: Schema<Highlights> = s.object<Highlights>({
  type: type16Schema,
  query: s.string(),
});
