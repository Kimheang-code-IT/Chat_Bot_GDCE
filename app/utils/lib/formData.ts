import { isFile } from "./objects";

type FormValue =
  | string
  | number
  | boolean
  | Date
  | File
  | Blob
  | object
  | null
  | undefined;

export function objectToFormData(
  obj: Record<string, unknown> | null | undefined,
  formData = new FormData(),
  parent = "",
): FormData {
  if (obj == null || (Array.isArray(obj) && obj.length === 0)) {
    formData.append(parent, "");
  } else {
    for (const [property, value] of Object.entries(obj)) {
      const key = parent ? `${parent}[${property}]` : property;
      appendToFormData(formData, key, value as FormValue);
    }
  }
  return formData;
}

function appendToFormData(
  formData: FormData,
  key: string,
  value: FormValue,
): void {
  if (value instanceof Date) {
    formData.append(key, value.toISOString());
  } else if (value instanceof File) {
    formData.append(key, value, value.name);
  } else if (typeof value === "boolean") {
    formData.append(key, value ? "1" : "0");
  } else if (value === null || value === undefined) {
    formData.append(key, "");
  } else if (typeof value !== "object") {
    formData.append(key, String(value));
  } else if (Array.isArray(value) && hasFilesDeep(value)) {
    for (let i = 0; i < value.length; i++) {
      const file = value[i] as File;
      formData.append(`${key}[${i}]`, file, file.name);
    }
  } else {
    objectToFormData(value as Record<string, unknown>, formData, key);
  }
}

export function hasFilesDeep(obj: unknown): boolean {
  if (!obj) return false;
  if (isFile(obj)) return true;
  if (Array.isArray(obj)) {
    const nonNull = obj.find((el) => el !== null);
    return nonNull ? hasFilesDeep(nonNull) : false;
  }
  if (typeof obj === "object") {
    return Object.values(obj as Record<string, unknown>).some(isFile);
  }
  return false;
}

export function hasFiles(form: unknown): boolean {
  if (!form || typeof form !== "object") return false;
  for (const prop in form as object) {
    if (
      Object.prototype.hasOwnProperty.call(form, prop) &&
      hasFilesDeep((form as Record<string, unknown>)[prop])
    ) {
      return true;
    }
  }
  return false;
}
