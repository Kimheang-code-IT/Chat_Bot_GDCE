import { useRoute } from "vue-router";
import { getCurrentRouteName } from "./router";

export const convertRoute = (): string[] => {
  const route = useRoute();
  return route.path
    .slice(1)
    .replace(/-/g, " ")
    .split("/")
    .map((value) => value.charAt(0).toUpperCase() + value.slice(1));
};

export const reportError = (error: unknown): void => {
  console.error(error);
};

/** Native isEmpty: covers null, undefined, '', [], {} */
function isEmpty(item: unknown): boolean {
  if (item == null) return true;
  if (typeof item === "string" || Array.isArray(item)) return item.length === 0;
  if (typeof item === "object") return Object.keys(item as object).length === 0;
  return false;
}

export const isNotEmpty = <T>(item: T): boolean => {
  return !isEmpty(item);
};

export const isActiveRoute = (currentRouteName: string): string => {
  const name = getCurrentRouteName();
  return name.includes(currentRouteName) ? "active" : "";
};

export const isFound = (name: string, findString: string): boolean => {
  return name.includes(findString);
};

interface PaginationData {
  content?: unknown;
  [key: string]: unknown;
}

export const getPagination = (data: PaginationData): PaginationData => {
  delete data.content;
  return data;
};
