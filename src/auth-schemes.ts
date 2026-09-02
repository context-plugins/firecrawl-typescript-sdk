import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/index.js";
import { bearerAuth } from "./core/index.js";

export type AuthSchemes = {
  readonly bearerAuth: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    bearerAuth: bearerAuth(options.bearerAuth),
  };
}
