import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { colorSchemeSchema, type ColorScheme } from "./color-scheme.js";
import { colorsSchema, type Colors } from "./colors.js";
import { componentsSchema, type Components } from "./components.js";
import { fontSchema, type Font } from "./font.js";
import { images2Schema, type Images2 } from "./images2.js";
import { spacingSchema, type Spacing } from "./spacing.js";
import { typographySchema, type Typography } from "./typography.js";

export type Branding1 = {
  colorScheme?: ColorScheme;
  logo?: string | null;
  colors?: Colors | null;
  fonts?: Font[] | null;
  typography?: Typography | null;
  spacing?: Spacing | null;
  components?: Components | null;
  icons?: Record<string, unknown> | null;
  images?: Images2 | null;
  animations?: Record<string, unknown> | null;
  layout?: Record<string, unknown> | null;
  personality?: Record<string, unknown> | null;
};

export const branding1Schema: Schema<Branding1> = s.object<Branding1>({
  colorScheme: s.optional(s.lazy(() => colorSchemeSchema)),
  logo: s.optionalNullable(s.string()),
  colors: s.optionalNullable(s.lazy(() => colorsSchema)),
  fonts: s.optionalNullable(s.array(s.lazy(() => fontSchema))),
  typography: s.optionalNullable(s.lazy(() => typographySchema)),
  spacing: s.optionalNullable(s.lazy(() => spacingSchema)),
  components: s.optionalNullable(s.lazy(() => componentsSchema)),
  icons: s.optionalNullable(s.record(s.string(), s.unknown())),
  images: s.optionalNullable(s.lazy(() => images2Schema)),
  animations: s.optionalNullable(s.record(s.string(), s.unknown())),
  layout: s.optionalNullable(s.record(s.string(), s.unknown())),
  personality: s.optionalNullable(s.record(s.string(), s.unknown())),
});
