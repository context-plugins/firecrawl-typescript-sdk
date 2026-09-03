import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { endpoint2Schema, type Endpoint2 } from "./endpoint2.js";

export type Data7 = {
  id?: string;
  endpoint?: Endpoint2;
  apiVersion?: string;
  createdAt?: Date;
  target?: string | null;
};

export const data7Schema: Schema<Data7> = s.object<Data7>({
  id: s.optional(s.string()),
  endpoint: s.optional(s.lazy(() => endpoint2Schema)),
  apiVersion: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
  target: s.optionalNullable(s.string()),
  _keysMap: {
    apiVersion: "api_version",
    createdAt: "created_at",
  },
});
