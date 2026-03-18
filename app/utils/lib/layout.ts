/**
 * layout.ts — Layout utility types and helpers.
 * Import from '~/utils' in components.
 */

/** Tailwind max-width key values (e.g. 'xl' → max-w-xl). */
export type MaxWidthKey =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl"
  | "7xl";

/** Default max-width used by PageLayout. */
export const MAX_WIDTH_DEFAULT: MaxWidthKey = "4xl";

/** Returns the Tailwind class string for a given max-width key. */
export function maxWidthClass(key: MaxWidthKey): string {
  return `max-w-${key}`;
}

/** Dialog width breakpoints (pixels). Mobile = fullscreen below this. */
export const DIALOG_BREAKPOINT_PX = 610;
