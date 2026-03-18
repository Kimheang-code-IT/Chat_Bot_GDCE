/**
 * Extract a single column from an array of objects.
 * @param items  Source array
 * @param column Key to pluck from each item
 */
export function getColumns<T extends Record<K, unknown>, K extends keyof T>(
  items: T[] | null | undefined,
  column: K,
): T[K][] {
  return items?.map((item) => item[column]) ?? [];
}
