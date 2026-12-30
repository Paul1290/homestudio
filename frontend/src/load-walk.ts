// Optional indoor walk/path-finding. Keeps the normal 3D startup bundle smaller.
import type * as WalkBundle from "./viewer/walk.ts";
declare const __HS_WALK_HASH__: string;

let loading: Promise<typeof WalkBundle> | undefined;
let retries = 0;

export function loadWalk(): Promise<typeof WalkBundle> {
  const url = new URL(`./homestudio-walk.js?v=${__HS_WALK_HASH__}`, import.meta.url);
  if (retries) url.searchParams.set("retry", String(retries));
  loading ??= (import(/* @vite-ignore */ url.href) as Promise<typeof WalkBundle>).catch(err => {
    loading = undefined;
    retries++;
    throw err;
  });
  return loading;
}
