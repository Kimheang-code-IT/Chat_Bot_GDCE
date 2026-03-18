# App Utils

All utilities are re-exported from a **single entry point**. Use it from **any page, component, composable, store, or service** so the whole app shares one place for utils.

## Usage

Import from `~/utils` or `@/utils` (both resolve to `app/utils/index.ts`):

```ts
import {
  getDate,
  parseDate,
  toCamelCase,
  notifySuccess,
  sleep,
  themeColors,
  CurrencyTransformer,
  getPagination,
  getCurrentRouteName,
} from '~/utils'
```

## What’s in the barrel

| Category   | Exports |
|-----------|---------|
| **common** | `convertRoute`, `reportError`, `isNotEmpty`, `isActiveRoute`, `isFound`, `getPagination` |
| **date**   | `getDate`, `getDateTime`, `parseDate`, `parseDateTime`, `getFullDate`, `getWeeksInMonth`, etc. + types `DateInput`, `FullDateInfo`, `WeekInfo` |
| **string** | `removeDoubleSlash`, `toCamelCase`, `toSnakeCase`, `randomString`, `stringSplitSpcChar`, `findStringInArray`, `toUpper` |
| **objects** | `isArray`, `hasOwnProperty`, `isFile`, `is`, `getValueByPath`, `isBool`, `isTrue` + type `ObjectLiteral` |
| **notify**  | `notifySuccess`, `notifyError` |
| **array**  | `getColumns` |
| **promise**| `sleep` |
| **router** | `getCurrentRoute`, `getCurrentRouteName`, `getCurrentRoutePath`, `getCurrentRouteQuery`, `routerPush` |
| **formData** | `objectToFormData`, `hasFilesDeep`, `hasFiles` |
| **color**  | `themeColors`, `tradeColors` |
| **CurrencyTransformer** | default export as named `CurrencyTransformer` |

**Not in barrel:** HTTP client and BaseService — import from `@/utils/http/fetchClient` or `@/utils/core/BaseService`. Constants and the full rule-based validator — import from `~/utils/constants/*` or `~/utils/validator/*` if needed.

---

## Two Validators (when to use which)

| Location | Purpose | Use when |
|----------|---------|----------|
| **`utils/core/Validator.ts`** | **Form error bag**: collect and query validation errors by field. Used by `BaseService` for API/form errors. | You need a simple “errors by field” object (e.g. after an API 422). Import from `@/utils/core/Validator` or via BaseService’s `this.errors`. |
| **`utils/validator/main.ts`** | **Rule-based validator**: full validation library with rules, i18n, async. Not re-exported from the barrel. | You need rule-based validation (required, email, etc.) in forms. Import from `~/utils/validator/main` (and use `~/utils/validator/errors`, `~/utils/validator/rule`, etc. as needed). |

Do not confuse the two: **BaseService** uses the **core** Validator only.
