import { cf, finalize } from "@astrojs/cloudflare/fetch";
import { FetchState, astro } from "astro/fetch";
import { opensignoff } from "opensignoff/worker";
// The local hosts under astro dev, null in every build (docs/embed.md section 4.5).
import local from "virtual:opensignoff/local";
export * from "opensignoff/worker/classes";

// The site. cf() rather than handle(): with run_worker_first, handle()
// serves no public/ files and no Vite client under astro dev.
async function site(request: Request, env: Env, ctx: ExecutionContext) {
  const state = new FetchState(request);
  return (await cf(state, env, ctx)) ?? finalize(state, await astro(state));
}

const os = opensignoff({ site, local });

export default {
  fetch: os.fetch,
  scheduled: os.scheduled,
} satisfies ExportedHandler<Env>;
