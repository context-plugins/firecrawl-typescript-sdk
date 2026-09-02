import { s, type EnumSchema } from "../core/index.js";

export const Mode = {
  GitDiff: "git-diff",
  Json: "json",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
