import type { PageServerLoad } from "./$types";
import { projects } from "$lib/projects";

export const load: PageServerLoad = async ({ url }) => ({
  projects,
  canonicalUrl: new URL(url.pathname, url.origin).toString(),
  ogImage: new URL("/opengraph/default-og.png", url.origin).toString(),
});
