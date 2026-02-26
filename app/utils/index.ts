/**
 * Single entry point for all app utilities.
 * Use: import { ... } from '~/utils' or from '@/utils'
 */

// Common (route, pagination, helpers)
export {
  convertRoute,
  reportError,
  isNotEmpty,
  isActiveRoute,
  isFound,
  getPagination,
} from './common'

// Date (date-fns helpers)
export type { DateInput, FullDateInfo, WeekInfo } from './date'
export {
  getDate,
  getDateTime,
  cIsAfter,
  cAddMinutes,
  parseDate,
  parseDateTime,
  getFDateOfYear,
  getEDateOfYear,
  getFullDate,
  getYear,
  getMonth,
  getMonthNumber,
  getDay,
  getYearAndMonth,
  getNumDayOfMonth,
  getWeeksInMonth,
  getFirstDateOfMonth,
  getLastDateOfMonth,
} from './date'

// String
export {
  removeDoubleSlash,
  toCamelCase,
  toSnakeCase,
  randomString,
  stringSplitSpcChar,
  findStringInArray,
  toUpper,
} from './string'

// Objects (type guards, lodash-like)
export type { ObjectLiteral } from './objects'
export {
  isArray,
  hasOwnProperty,
  isFile,
  is,
  getValueByPath,
  isBool,
  isTrue,
} from './objects'

// Notify
export { notifySuccess, notifyError } from './notify'

// Array
export { getColumns } from './array'

// Promise
export { sleep } from './promise'

// Router helpers (use inside setup)
export {
  getCurrentRoute,
  getCurrentRouteName,
  getCurrentRoutePath,
  getCurrentRouteQuery,
  routerPush,
} from './router'

// FormData
export { objectToFormData, hasFilesDeep, hasFiles } from './formData'

// Color palette
export { themeColors, tradeColors } from './color'

// Currency
export { default as CurrencyTransformer } from './CurrencyTransformer'

// Validator
export { default as Validator } from './validator/main'
export { default as ValidatorErrors } from './validator/errors'
export type {
  ValidatorOptions,
  LangTypes,
  RuleType,
  VoidFunction,
  SimpleObject,
} from './validator/types'
export { Rule, Manager } from './validator/rule'

// Constants
export { dashboard, users, all } from './constants/menu'
export { HTTP_STATUS_CODE } from './constants/enum'

// HTTP/fetch client not re-exported here to avoid "already declared" with other libs.
// Static data: use app/data/*.json (import directly). BaseService: import from '@/utils/http/fetchClient' or '@/utils/core/BaseService'.
