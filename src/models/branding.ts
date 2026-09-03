import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Branding = {
  type: "branding";
};

export const brandingSchema: Schema<Branding> = s.object<Branding>({
  type: s.literal("branding"),
});
