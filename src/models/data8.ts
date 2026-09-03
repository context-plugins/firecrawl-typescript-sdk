import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { images6Schema, type Images6 } from "./images6.js";
import { news1Schema, type News1 } from "./news1.js";
import { web1Schema, type Web1 } from "./web1.js";

export type Data8 = {
  web?: Web1[];
  images?: Images6[];
  news?: News1[];
};

export const data8Schema: Schema<Data8> = s.object<Data8>({
  web: s.optional(s.array(s.lazy(() => web1Schema))),
  images: s.optional(s.array(s.lazy(() => images6Schema))),
  news: s.optional(s.array(s.lazy(() => news1Schema))),
});
