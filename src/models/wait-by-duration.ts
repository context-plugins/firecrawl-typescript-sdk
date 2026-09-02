import { s, type Schema } from "../core/index.js";
import { type18Schema, type Type18 } from "./type18.js";

export type WaitByDuration = {
  type: Type18;
  milliseconds: number;
};

export const waitByDurationSchema: Schema<WaitByDuration> = s.object<WaitByDuration>({
  type: type18Schema,
  milliseconds: s.number(),
});
