import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { clickSchema, type Click } from "../click.js";
import { executeJavaScriptSchema, type ExecuteJavaScript } from "../execute-java-script.js";
import { generatePdfSchema, type GeneratePdf } from "../generate-pdf.js";
import { pressAKeySchema, type PressAKey } from "../press-akey.js";
import { scrapeSchema, type Scrape } from "../scrape.js";
import { screenshotScrapeOptionsSchema, type ScreenshotScrapeOptions } from "../screenshot-scrape-options.js";
import { scrollSchema, type Scroll } from "../scroll.js";
import { writeTextSchema, type WriteText } from "../write-text.js";
import { waitInternalSchema, waitSchema, type Wait } from "./wait.js";

export type Action =
  | Wait
  | Click
  | WriteText
  | PressAKey
  | ExecuteJavaScript
  | ScreenshotScrapeOptions
  | Scroll
  | Scrape
  | GeneratePdf;

export const actionInternalSchema: Schema<Action> = s.of<Action>(
  s.union([
    s.lazy(() => waitInternalSchema),
    s.lazy(() => clickSchema),
    s.lazy(() => writeTextSchema),
    s.lazy(() => pressAKeySchema),
    s.lazy(() => executeJavaScriptSchema),
    s.lazy(() => screenshotScrapeOptionsSchema),
    s.lazy(() => scrollSchema),
    s.lazy(() => scrapeSchema),
    s.lazy(() => generatePdfSchema),
  ]),
);

export const actionSchema: Schema<Action> = s.lazySchema(() =>
  s.of<Action>(
    s.union([
      s.lazy(() => waitSchema),
      s.lazy(() => clickSchema),
      s.lazy(() => writeTextSchema),
      s.lazy(() => pressAKeySchema),
      s.lazy(() => executeJavaScriptSchema),
      s.lazy(() => screenshotScrapeOptionsSchema),
      s.lazy(() => scrollSchema),
      s.lazy(() => scrapeSchema),
      s.lazy(() => generatePdfSchema),
    ]),
  ),
);
