import type { SimpleObject } from './types'
import { cloneDeep, get, has, omit } from 'lodash'

export default class Errors {
  private errors: SimpleObject<string[]> = {}

  add(attribute: string, message: string) {
    if (!this.has(attribute)) {
      this.errors[attribute] = []
    }
    const list = this.errors[attribute]
    if (list && list.indexOf(message) === -1) {
      list.push(message)
    }
  }

  missed(field: string | string[]) {
    return !this.has(field)
  }

  get(field: string | string[]): string | string[] {
    return get(this.errors, field, [])
  }

  first(attribute: string): string | undefined {
    if (!this.has(attribute)) return undefined
    const val = this.get(attribute)
    return Array.isArray(val) ? val[0] : undefined
  }

  all() {
    return this.errors
  }

  has(field: string | string[]) {
    return has(this.errors, field)
  }

  fill(errors: Record<string, string[]>) {
    this.errors = errors
  }

  clear(attribute?: string | string[]) {
    if (!attribute) return this.flush()
    const errors = omit(cloneDeep(this.errors), attribute)
    this.fill(errors)
  }

  flush() {
    this.fill({})
  }
}
