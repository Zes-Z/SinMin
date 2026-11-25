/** Prefix site-owned URLs with Astro's configured deployment path. */
export function sitePath(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
