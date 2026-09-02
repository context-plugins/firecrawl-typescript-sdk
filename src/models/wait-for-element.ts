import { s, type Schema } from "../core/index.js";
import { type19Schema, type Type19 } from "./type19.js";

export type WaitForElement = {
  type: Type19;
  selector: string;
};

export const waitForElementSchema: Schema<WaitForElement> = s.object<WaitForElement>({
  type: type19Schema,
  selector: s.string(),
});
