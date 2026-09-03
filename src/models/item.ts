import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { availability1Schema, type Availability1 } from "./availability1.js";
import { identifiersSchema, type Identifiers } from "./identifiers.js";
import { images4Schema, type Images4 } from "./images4.js";
import { price1Schema, type Price1 } from "./price1.js";

export type Item = {
  id?: string;
  name: string;
  description?: string | null;
  images?: Images4[];
  price?: Price1;
  availability?: Availability1;
  dietary?: string[];
  calories?: number | null;
  optionGroups?: Record<string, unknown>[];
  identifiers?: Identifiers;
  url?: string | null;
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
  calories: s.optionalNullable(s.number()),
  optionGroups: s.optional(s.array(s.record(s.string(), s.unknown()))),
  identifiers: s.optional(s.lazy(() => identifiersSchema)),
  url: s.optionalNullable(s.string()),
  sourceUrl: s.optionalNullable(s.string()),
});
