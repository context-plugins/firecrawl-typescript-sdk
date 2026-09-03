import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { availabilitySchema, type Availability } from "./availability.js";
import { images3Schema, type Images3 } from "./images3.js";
import { priceSchema, type Price } from "./price.js";
import { saleSchema, type Sale } from "./sale.js";

export type Variant = {
  id?: string;
  sku?: string;
  title?: string;
  values?: Record<string, string>;
  price?: Price;
  sale?: Sale;
  availability: Availability;
  images?: Images3[];
};

export const variantSchema: Schema<Variant> = s.object<Variant>({
  id: s.optional(s.string()),
  sku: s.optional(s.string()),
  title: s.optional(s.string()),
  values: s.optional(s.record(s.string(), s.string())),
  price: s.optional(s.lazy(() => priceSchema)),
  sale: s.optional(s.lazy(() => saleSchema)),
  availability: availabilitySchema,
  images: s.optional(s.array(s.lazy(() => images3Schema))),
});
