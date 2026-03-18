import { get, has, omit } from "lodash";
import { is, toCamelCase, toSnakeCase } from "@/utils";

type ErrorBag = Record<string, string[]>;

/**
 * Form error bag: collect and query validation errors by field.
 * Used by BaseService for API/form errors. Not the rule-based validator (see utils/validator/main).
 */
class Validator {
  public successful: boolean;
  public processing: boolean;

  constructor(public errors: ErrorBag = {}) {
    this.processing = false;
    this.successful = false;
  }

  add(field: string, message: string, forceUpdate?: boolean) {
    if (this.missed(field)) this.errors[field] = [];
    if (!this.errors[field]!.includes(message))
      this.errors[field]!.unshift(message);
    if (forceUpdate) {
      this.errors[field] = [message];
    }
  }

  has(field: string | string[]): boolean {
    const fields = this.fields(field);
    return is(Object.keys(this.errors), fields);
  }

  first(
    field: string | string[],
  ): string | Record<string, string[]> | undefined {
    if (Array.isArray(field)) {
      const fields = this.fields(field);
      let fd = "";
      for (const f of fields) {
        if (has(this.errors, f)) {
          fd = f;
          break;
        }
      }
      return this.first(fd);
    } else {
      const value = this.get(field);
      if (Array.isArray(value)) return value[0];
      return value;
    }
  }

  firstBy(obj: Record<string, string[]>, field?: string): string | undefined {
    const value = field ? obj[field] : obj[Object.keys(obj)[0]!];
    if (!value) return undefined;
    return Array.isArray(value) ? value[0] : value;
  }

  missed(field: string | string[]): boolean {
    return !this.has(field);
  }

  nullState(field: string | string[]): boolean | null {
    return this.has(field) ? this.missed(field) : null;
  }

  any(field: string[] = [], returnObject?: boolean): boolean | ErrorBag {
    const fields = this.fields(field);
    if (returnObject) {
      const errors: ErrorBag = {};
      if (!fields.length) return {};
      for (const f of fields) {
        const val = this.get(f);
        if (!val.length) continue;
        errors[f] = val;
      }
      return errors;
    }
    if (!fields.length) return Object.keys(this.errors).length > 0;
    const errors: ErrorBag = {};
    fields.forEach((key) => (errors[key] = this.get(key)));
    return Object.keys(errors).length > 0;
  }

  get(field: string): string[] {
    return get(this.errors, field, []) as string[];
  }

  all(): ErrorBag {
    return this.errors;
  }

  count(): number {
    return Object.keys(this.errors).length;
  }

  fill(errors: ErrorBag) {
    this.errors = errors;
  }

  flush() {
    this.fill({});
  }

  clear(field?: string | string[]) {
    if (!field) return this.flush();
    const errors = omit(structuredClone(this.errors), this.fields(field));
    this.fill(errors as ErrorBag);
  }

  isValid(): boolean {
    return !this.any();
  }

  onKeydown(event: KeyboardEvent, prefix?: string) {
    const { name } = event.target as HTMLInputElement;
    if (!name) return;
    const names = prefix ? [name, `${prefix}.${name}`] : [name];
    this.clear(names);
  }

  fields(field: string | string[]): string[] {
    const fields: string[] = [];
    if (Array.isArray(field)) {
      for (const f of field) {
        fields.push(toCamelCase(f), toSnakeCase(f));
      }
    } else {
      fields.push(toCamelCase(field), toSnakeCase(field));
    }
    return [...new Set(fields)].filter(Boolean);
  }
}

export type { Validator as ValidatorType };

export default new Validator();
