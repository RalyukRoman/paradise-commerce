/**
 * run `pnpm generate:api` to regenerate from the backend OpenAPI spec.
 */

export interface paths {
  [path: string]: never;
}

export interface components {
  schemas: Record<string, never>;
  responses: Record<string, never>;
  parameters: Record<string, never>;
  requestBodies: Record<string, never>;
  headers: Record<string, never>;
  pathItems: Record<string, never>;
}

export type webhooks   = Record<string, never>;
export type $defs      = Record<string, never>;
export type operations = Record<string, never>;
