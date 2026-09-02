import { s, type Schema } from "../core/index.js";
import { type23Schema, type Type23 } from "./type23.js";

export type PressAKey = {
  type: Type23;
  key: string;
};

export const pressAKeySchema: Schema<PressAKey> = s.object<PressAKey>({
  type: type23Schema,
  key: s.string(),
});
