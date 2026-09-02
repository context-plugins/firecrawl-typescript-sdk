import { s, type Schema } from "../core/index.js";

export type Merchant = {
  name: string;
  type?: string;
};

export const merchantSchema: Schema<Merchant> = s.object<Merchant>({
  name: s.string(),
  type: s.optional(s.string()),
});
