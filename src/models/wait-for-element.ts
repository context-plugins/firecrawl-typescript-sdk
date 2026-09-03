import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type WaitForElement = {
  type: "wait";
  selector: string;
};

export const waitForElementSchema: Schema<WaitForElement> = s.object<WaitForElement>({
  type: s.literal("wait"),
  selector: s.string(),
});
