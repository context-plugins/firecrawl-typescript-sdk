import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { itemSchema, type Item } from "./item.js";

export type Section = {
  id?: string;
  name: string;
  description?: string | null;
  items: Item[];
};

export const sectionSchema: Schema<Section> = s.object<Section>({
  id: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  items: s.array(s.lazy(() => itemSchema)),
});
