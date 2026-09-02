import { s, type Schema } from "../core/index.js";
import { type10Schema, type Type10 } from "./type10.js";

export type Branding = {
  type: Type10;
};

export const brandingSchema: Schema<Branding> = s.object<Branding>({
  type: type10Schema,
});
