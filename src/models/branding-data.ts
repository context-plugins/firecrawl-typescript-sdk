import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorSchemeSchema, type ColorScheme } from "./color-scheme.js";
import { colorsSchema, type Colors } from "./colors.js";
import { componentsSchema, type Components } from "./components.js";
import { fontSchema, type Font } from "./font.js";
import { imagesBrandingSchema, type ImagesBranding } from "./images-branding.js";
import { spacingSchema, type Spacing } from "./spacing.js";
import { typographySchema, type Typography } from "./typography.js";

/**
 * Branding information extracted from the page if `branding` is in `formats`. Includes colors,
 * fonts, typography, spacing, components, and more.
 */
export type BrandingData = {
  /** The detected color scheme of the page. */
  colorScheme?: ColorScheme;
  /** URL of the primary logo. */
  logo?: string | null;
  /** Brand colors extracted from the page. */
  colors?: Colors | null;
  /** Array of font families used on the page. */
  fonts?: Font[] | null;
  /** Detailed typography information. */
  typography?: Typography | null;
  /** Spacing and layout information. */
  spacing?: Spacing | null;
  /** UI component styles. */
  components?: Components | null;
  /** Icon style information. */
  icons?: Record<string, unknown> | null;
  /** Brand images. */
  images?: ImagesBranding | null;
  /** Animation and transition settings. */
  animations?: Record<string, unknown> | null;
  /** Layout configuration (grid, header/footer heights). */
  layout?: Record<string, unknown> | null;
  /** Brand personality traits (tone, energy, target audience). */
  personality?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingDataSchema: Schema<BrandingData> = s.object<BrandingData>(
  {
    colorScheme: s.optional(s.lazy(() => colorSchemeSchema)),
    logo: s.optionalNullable(s.string()),
    colors: s.optionalNullable(s.lazy(() => colorsSchema)),
    fonts: s.optionalNullable(s.array(s.lazy(() => fontSchema))),
    typography: s.optionalNullable(s.lazy(() => typographySchema)),
    spacing: s.optionalNullable(s.lazy(() => spacingSchema)),
    components: s.optionalNullable(s.lazy(() => componentsSchema)),
    icons: s.optionalNullable(s.record(s.string(), s.unknown())),
    images: s.optionalNullable(s.lazy(() => imagesBrandingSchema)),
    animations: s.optionalNullable(s.record(s.string(), s.unknown())),
    layout: s.optionalNullable(s.record(s.string(), s.unknown())),
    personality: s.optionalNullable(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
