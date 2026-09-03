import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Links = {
  type: "links";
};

export const linksSchema: Schema<Links> = s.object<Links>({
  type: s.literal("links"),
});
