import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Highlights = {
  type: "highlights";
  query: string;
};

export const highlightsSchema: Schema<Highlights> = s.object<Highlights>({
  type: s.literal("highlights"),
  query: s.string(),
});
