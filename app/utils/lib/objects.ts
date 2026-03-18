export interface ObjectLiteral {
  [x: string]: unknown;
}

export function isArray(object: unknown): object is unknown[] {
  return Array.isArray(object);
}

export function hasOwnProperty(
  obj: object | null | undefined,
  key: string | number | symbol,
): boolean {
  if (!obj || !key) return false;
  return Object.prototype.hasOwnProperty.call(obj, key);
}

export function isFile(object: unknown): object is File | FileList {
  return object instanceof File || object instanceof FileList;
}

export function is(errors: string[], error: string | string[]): boolean {
  return isArray(error)
    ? (error as string[]).some((w) => is(errors, w))
    : errors.includes(error as string);
}

/**
 * Safely retrieve a value by dot-path or array-path from an object.
 * Replaces lodash `_.get` without the dependency.
 */
export function getValueByPath<T = unknown>(
  item: object,
  path: string | string[],
): T {
  const segments = Array.isArray(path)
    ? path
    : String(path)
        .replace(/\[(\d+)]/g, ".$1")
        .split(".");
  let current: unknown = item;
  for (const seg of segments) {
    if (current == null || typeof current !== "object") return undefined as T;
    current = (current as Record<string, unknown>)[seg];
  }
  return current as T;
}

export function isBool(item: unknown): boolean {
  if (typeof item === "undefined") return false;
  return /true/i.test(String(item)) || /false/i.test(String(item));
}

export function isTrue(item: unknown): boolean | "" | unknown {
  if (typeof item === "undefined") return item;
  const s = String(item);
  if (/true/i.test(s) || /false/i.test(s)) {
    return /true/i.test(s) ? true : "";
  }
  return item;
}
