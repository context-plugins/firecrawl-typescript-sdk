import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityItemSchema, type AvailabilityItem } from "./availability-item.js";
import { identifiersSchema, type Identifiers } from "./identifiers.js";
import { imagesItemSchema, type ImagesItem } from "./images-item.js";
import { priceItemSchema, type PriceItem } from "./price-item.js";

export type Item = {
  /** The item identifier. */
  id?: string;
  /** The item name. */
  name: string;
  /** The item description. */
  description?: string | null;
  /** Item images. */
  images?: ImagesItem[];
  /** The price of the item. */
  price?: PriceItem;
  /** The availability of the item. */
  availability?: AvailabilityItem;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemSchema: Schema<Item> = s.object<Item>(
  {
    id: s.optional(s.string()),
    name: s.string(),
    description: s.optionalNullable(s.string()),
    images: s.optional(s.array(s.lazy(() => imagesItemSchema))),
    price: s.optional(s.lazy(() => priceItemSchema)),
    availability: s.optional(s.lazy(() => availabilityItemSchema)),
    dietary: s.optional(s.array(s.string())),
    calories: s.optionalNullable(s.float64()),
    optionGroups: s.optional(s.array(s.record(s.string(), s.unknown()))),
    identifiers: s.optional(s.lazy(() => identifiersSchema)),
    url: s.optionalNullable(s.string()),
    sourceUrl: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
