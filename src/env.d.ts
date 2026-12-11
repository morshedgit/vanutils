// Minimal type for the Cloudflare Workers runtime env (see src/pages/api/contact.ts).
// Full `wrangler types` output also retypes the global fetch/Response APIs,
// so only the one module used here is declared.
declare module 'cloudflare:workers' {
  export const env: Record<string, unknown>;
}
