import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilitySchema, type Availability } from "./availability.js";
import { imagesVariantSchema, type ImagesVariant } from "./images-variant.js";
import { priceSchema, type Price } from "./price.js";
import { saleSchema, type Sale } from "./sale.js";

export type Variant = {
  /** The variant identifier. */
  id?: string;
  /** The variant SKU. */
  sku?: string;
  /** The variant title. */
  title?: string;
  /** The variant option values (e.g. { "color": "Black" }). */
  values?: Record<string, string>;
  /** The current price of the variant. */
  price?: Price;
  /** Sale/discount information for the variant, present when the variant is discounted. */
  sale?: Sale;
  /** The availability of the variant. Always present on a variant. */
  availability: Availability;
  /** Variant images. */
  images?: ImagesVariant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantSchema: Schema<Variant> = s.object<Variant>(
  {
    id: s.optional(s.string()),
    sku: s.optional(s.string()),
    title: s.optional(s.string()),
    values: s.optional(s.record(s.string(), s.string())),
    price: s.optional(s.lazy(() => priceSchema)),
    sale: s.optional(s.lazy(() => saleSchema)),
    availability: availabilitySchema,
    images: s.optional(s.array(s.lazy(() => imagesVariantSchema))),
  },
  { additionalProperties: s.json() },
);
