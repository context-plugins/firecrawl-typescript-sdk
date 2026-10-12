import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { availability1Schema, type Availability1 } from "./availability1.js";
import { identifiersSchema, type Identifiers } from "./identifiers.js";
import { images4Schema, type Images4 } from "./images4.js";
import { price1Schema, type Price1 } from "./price1.js";

export type Item = {
  /** The item identifier. */
  id?: string;
  /** The item name. */
  name: string;
  /** The item description. */
  description?: string | null;
  /** Item images. */
  images?: Images4[];
  /** The price of the item. */
  price?: Price1;
  /** The availability of the item. */
  availability?: Availability1;
  /** Dietary tags for the item (e.g. ['vegetarian']). */
  dietary?: string[];
  /** The item's calorie count. */
  calories?: number | null;
  /** Option/modifier groups for the item. */
  optionGroups?: Record<string, unknown>[];
  /** Merchant-specific identifiers for the item. */
  identifiers?: Identifiers;
  /** The canonical URL of the item. */
  url?: string | null;
  /** The URL the item was extracted from. */
  sourceUrl?: string | null;
};

export const itemSchema: Schema<Item> = s.object<Item>({
  id: s.optional(s.string()),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  images: s.optional(s.array(s.lazy(() => images4Schema))),
  price: s.optional(s.lazy(() => price1Schema)),
  availability: s.optional(s.lazy(() => availability1Schema)),
  dietary: s.optional(s.array(s.string())),
  calories: s.optionalNullable(s.float64()),
  optionGroups: s.optional(s.array(s.record(s.string(), s.unknown()))),
  identifiers: s.optional(s.lazy(() => identifiersSchema)),
  url: s.optionalNullable(s.string()),
  sourceUrl: s.optionalNullable(s.string()),
});
