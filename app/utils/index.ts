/**
 * Single entry point for all app utilities.
 * Implementations live in utils/lib/ (not auto-imported) to avoid duplicate export warnings.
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
} from "./lib/common";

// Date (date-fns helpers)
export type { DateInput, FullDateInfo, WeekInfo } from "./lib/date";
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
} from "./lib/date";

// String
export {
  removeDoubleSlash,
  toCamelCase,
  toSnakeCase,
  randomString,
  stringSplitSpcChar,
  findStringInArray,
  toUpper,
} from "./lib/string";

// Objects (type guards, lodash-like)
export type { ObjectLiteral } from "./lib/objects";
export {
  isArray,
  hasOwnProperty,
  isFile,
  is,
  getValueByPath,
  isBool,
  isTrue,
} from "./lib/objects";

// Format (file size, etc.)
export { formatFileSize } from "./lib/format";

// Clipboard (client-only)
export { copyTextToClipboard } from "./lib/clipboard";

// Notify
export { notifySuccess, notifyError } from "./lib/notify";

// Array
export { getColumns } from "./lib/array";

// Promise
export { sleep } from "./lib/promise";

// Router helpers (use inside setup)
export {
  getCurrentRoute,
  getCurrentRouteName,
  getCurrentRoutePath,
  getCurrentRouteQuery,
  routerPush,
} from "./lib/router";

// FormData
export { objectToFormData, hasFilesDeep, hasFiles } from "./lib/formData";

// Color palette
export { themeColors, tradeColors } from "./lib/color";

// Currency
export { default as CurrencyTransformer } from "./lib/CurrencyTransformer";

// ─── OOP Classes ─────────────────────────────────────────────────────────────

// Chat input logic (module list, file helpers, textarea resize, payload builder)
export {
  ChatInputController,
  CHAT_MODULES,
  ATTACH_MENU_ITEMS,
  DEFAULT_MODULE,
} from "./lib/chat";
export type { ChatModule, AttachMenuItem, ChatSendPayload } from "./lib/chat";

// Sidebar logic (session filter, share URL, mobile breakpoint)
export { SidebarController } from "./lib/sidebar";
export type { SessionGroup } from "./lib/sidebar";

// User profile helpers (initials, display name, @handle)
export { UserProfileHelper } from "./lib/user";
export type { UserLike } from "./lib/user";

// Validator (full rule-based lib) and constants: import from ~/utils/validator/* or ~/utils/constants/* if needed.
// BaseService uses utils/core/Validator (form error bag), not validator/main.

// HTTP/fetch client not re-exported here to avoid "already declared" with other libs.
// Static data: use app/data/*.json (import directly). BaseService: import from '@/utils/http/fetchClient' or '@/utils/core/BaseService'.

// ─── Layout ──────────────────────────────────────────────────────────────────

// Layout types & helpers (max-width, dialog breakpoints)
export {
  maxWidthClass,
  MAX_WIDTH_DEFAULT,
  DIALOG_BREAKPOINT_PX,
} from "./lib/layout";
export type { MaxWidthKey } from "./lib/layout";

// Agent response rendering helpers (joinChunks, getPrimarySource, getCopyableText, etc.)
export { AgentResponseHelper } from "./lib/agent";
export type { PrimarySource } from "./lib/agent";

// ─── Per-Module Chat Architecture ─────────────────────────────────────────────

// ModuleRegistry + all handler classes (one folder per module under utils/modules/)
export { ModuleRegistry } from "./modules/index";
export type { ChatModuleHandler, SendPayload } from "./modules/index";
export { DefaultChatHandler } from "./modules/default/DefaultChatHandler";
export { RagChatHandler } from "./modules/rag/RagChatHandler";
export { OcrChatHandler } from "./modules/ocr/OcrChatHandler";
export { PredictionChatHandler } from "./modules/prediction/PredictionChatHandler";
export { WorkflowChatHandler } from "./modules/workflow/WorkflowChatHandler";
export { ReportChatHandler } from "./modules/report/ReportChatHandler";
