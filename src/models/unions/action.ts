import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { clickSchema, type Click } from "../click.js";
import { executeJavaScriptSchema, type ExecuteJavaScript } from "../execute-java-script.js";
import { generatePdfSchema, type GeneratePdf } from "../generate-pdf.js";
import { pressAKeySchema, type PressAKey } from "../press-akey.js";
import { scrapeSchema, type Scrape } from "../scrape.js";
import { screenshot1Schema, type Screenshot1 } from "../screenshot1.js";
import { scrollSchema, type Scroll } from "../scroll.js";
import { writeTextSchema, type WriteText } from "../write-text.js";
import { waitSchema, type Wait } from "./wait.js";

export type Action =
  | Wait
  | Screenshot1
  | Click
  | WriteText
  | PressAKey
  | Scroll
  | Scrape
  | ExecuteJavaScript
  | GeneratePdf;

export const actionSchema: Schema<Action> = s.of<Action>(
  s.union([
    s.lazy(() => waitSchema),
    s.lazy(() => screenshot1Schema),
    s.lazy(() => clickSchema),
    s.lazy(() => writeTextSchema),
    s.lazy(() => pressAKeySchema),
    s.lazy(() => scrollSchema),
    s.lazy(() => scrapeSchema),
    s.lazy(() => executeJavaScriptSchema),
    s.lazy(() => generatePdfSchema),
  ]),
);
