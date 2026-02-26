# App Utils

All utilities are re-exported from a **single entry point**. Use it from **any page, component, composable, store, or service** so the whole app shares one place for utils.

## Usage

Import from `~/utils` or `@/utils` (both resolve to `app/utils/index.ts`):

```ts
// In any page (app/pages/*.vue), component (app/components/**/*.vue),
// composable, store, or service:
import {
  getDate,
  parseDate,
  toCamelCase,
  notifySuccess,
  sleep,
  themeColors,
  CurrencyTransformer,
  Validator,
  getPagination,
  getCurrentRouteName,
  HTTP_STATUS_CODE,
} from '~/utils'
```

## What’s included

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
| **validator** | `Validator`, `ValidatorErrors`, `Rule`, `Manager` + types `ValidatorOptions`, `LangTypes`, `RuleType`, `VoidFunction`, `SimpleObject` |
| **constants** | `dashboard`, `users`, `all` (menu), `HTTP_STATUS_CODE` (enum) |
| **http** | Not in barrel (avoids duplicate declaration). Static data lives in `app/data/` (e.g. import JSON). For BaseService, import `createFetchClient` from `@/utils/http/fetchClient`. |

**Where to use:** Pages (`app/pages/**`), components (`app/components/**`), composables, stores, services, and `app/utils/core/*` all import from `~/utils` or `@/utils`. You can still use direct paths (e.g. `~/utils/date`) if needed.
