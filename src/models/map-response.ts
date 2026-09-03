import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { links2Schema, type Links2 } from "./links2.js";

export type MapResponse = {
  success?: boolean;
  links?: Links2[];
};

export const mapResponseSchema: Schema<MapResponse> = s.object<MapResponse>({
  success: s.optional(s.boolean()),
  links: s.optional(s.array(s.lazy(() => links2Schema))),
});
