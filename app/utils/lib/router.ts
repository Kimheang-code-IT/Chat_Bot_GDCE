import { useRouter } from "vue-router";
import type {
  RouteLocationNormalizedLoaded,
  RouteLocationRaw,
} from "vue-router";

/** Returns the current route object (must be called inside setup). */
export function getCurrentRoute(): RouteLocationNormalizedLoaded {
  const router = useRouter();
  return router.currentRoute.value;
}

/** Returns the current route name as a string (or empty string if unnamed). */
export function getCurrentRouteName(): string {
  return String(getCurrentRoute().name ?? "");
}

/** Returns the current route path. */
export function getCurrentRoutePath(): string {
  return getCurrentRoute().path;
}

/** Returns the current route query parameters. */
export function getCurrentRouteQuery(): RouteLocationNormalizedLoaded["query"] {
  return getCurrentRoute().query;
}

/** Programmatic navigation. Must be called inside setup. */
export function routerPush(payload: RouteLocationRaw) {
  const router = useRouter();
  return router.push(payload);
}
